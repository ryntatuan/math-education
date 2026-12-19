// Advanced Vietnamese Text-to-Speech Engine for Primary Education
// Features:
// 1. Guaranteed Vietnamese Female Teacher Voice:
//    - Primary: High-speed, high-clarity streaming via the /api/tts proxy (Google Neural Vietnamese Female)
//    - Direct Stream fallback: Google TTS with no-referrer policy
//    - Web Speech fallback ONLY if a verified Vietnamese female voice exists (e.g., Microsoft HoaiMy)
//    - STRICT PROTECTION: NEVER plays non-Vietnamese or English voices (like Microsoft David)
// 2. Specialized Vietnamese math terminology & grammar translator (converts numbers, colons, operations, units)
import { Capacitor } from '@capacitor/core'

/**
 * Máy chủ chạy proxy TTS.
 *
 * VÌ SAO CẦN: trong APK, WebView nạp app từ `https://localhost` nên đường dẫn
 * tương đối `/api/tts` trỏ vào chính máy — không có máy chủ nào phía sau, luôn
 * hỏng. Phải gọi tuyệt đối về bản deploy thật. Bản web để rỗng để vẫn dùng
 * proxy cùng origin (dev server, preview deploy).
 */
const TTS_PROXY_ORIGIN = Capacitor.isNativePlatform()
  ? 'https://toanvuive.vercel.app'
  : ''

export function buildTtsUrl(text, origin = TTS_PROXY_ORIGIN) {
  return `${origin}/api/tts?q=${encodeURIComponent(text)}`
}

class SpeechEngine {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null
    this.voices = []
    this.generationId = 0
    this.vietnameseVoice = null
    this.currentAudio = null
    this.isSpeaking = false
    this.enabled = true
    this.engineMode = 'auto' // 'auto' | 'google' | 'browser'

    if (this.synth) {
      this.initVoices()
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.initVoices()
      }
    }
  }

  initVoices() {
    if (!this.synth) return
    this.voices = this.synth.getVoices() || []

    const viVoices = this.voices.filter((v) => {
      const lang = (v.lang || '').toLowerCase()
      const name = (v.name || '').toLowerCase()
      return (
        lang === 'vi-vn' ||
        lang === 'vi_vn' ||
        lang.startsWith('vi') ||
        name.includes('vietnam') ||
        name.includes('tiếng việt')
      )
    })

    // Filter strictly for female voices
    const femaleViVoices = viVoices.filter((v) => this.isFemaleVoice(v))

    femaleViVoices.sort((a, b) => {
      const score = (v) => {
        const name = (v.name || '').toLowerCase()
        let s = 0
        if (name.includes('hoaimy') || name.includes('hoài my')) s += 150
        if (name.includes('google')) s += 100
        if (name.includes('natural') || name.includes('online')) s += 40
        return s
      }
      return score(b) - score(a)
    })

    this.vietnameseVoice = femaleViVoices[0] || null
  }

  // Check if voice is genuinely a Vietnamese female voice
  isFemaleVoice(v) {
    if (!v) return false
    const name = (v.name || '').toLowerCase()
    const lang = (v.lang || '').toLowerCase()

    // Explicitly reject known male voices
    if (
      name.includes('namminh') ||
      name.includes('an ') ||
      name.includes(' an') ||
      name.includes('nam') ||
      name.includes('male') ||
      name.includes('david') ||
      name.includes('mark') ||
      name.includes('george')
    ) {
      return false
    }

    // Must have Vietnamese language or Vietnamese indicator in name
    const isVi =
      lang === 'vi-vn' ||
      lang === 'vi_vn' ||
      lang.startsWith('vi') ||
      name.includes('vietnam') ||
      name.includes('tiếng việt')

    if (!isVi) return false

    // Known female voices in Windows/Edge/Chrome
    if (name.includes('hoaimy') || name.includes('hoài my')) return true
    if (name.includes('google') && (lang === 'vi-vn' || lang === 'vi_vn')) return true
    if (name.includes('female') || name.includes('nữ') || name.includes('linh') || name.includes('mai')) return true

    return false
  }

  // Pre-process text to sound completely natural and grammatically correct in Vietnamese
  prepareMathText(text) {
    if (text === null || text === undefined) return ''

    let t = String(text)

    // Handle single digit cases (e.g. quiz options: 1, 2, 3)
    const trimmed = t.trim()
    const singleDigitMap = {
      '0': 'Số không',
      '1': 'Số một',
      '2': 'Số hai',
      '3': 'Số ba',
      '4': 'Số bốn',
      '5': 'Số năm',
      '6': 'Số sáu',
      '7': 'Số bảy',
      '8': 'Số tám',
      '9': 'Số chín',
      '10': 'Số mười',
    }
    if (singleDigitMap[trimmed]) {
      return singleDigitMap[trimmed]
    }

    // 1. Remove emojis, pictographs, and visual decor icons
    try {
      t = t.replace(/\p{Extended_Pictographic}/gu, '')
    } catch {
      t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}]/gu, '')
    }

    // 2. Natural question endings: "= ?" or "=?" -> "bằng bao nhiêu?"
    t = t.replace(/=\s*\?/g, 'bằng bao nhiêu?')
    t = t.replace(/\.{2,}\s*\?/g, 'điền số nào?')
    t = t.replace(/\.{2,}|…/g, ', ')

    // 3. Math operations between numbers FIRST (before any colon replacement),
    // dùng lookahead để hỗ trợ phép tính liên tiếp ("24 : 4 : 2", "10 − 3 − 2"):
    t = t.replace(/(\d+)\s*[:÷]\s*(?=\d)/g, '$1 chia ')
    t = t.replace(/(\d+)\s*[×*]\s*(?=\d)/g, '$1 nhân ')
    t = t.replace(/(\d+)\s*\+\s*(?=\d)/g, '$1 cộng ')
    t = t.replace(/(\d+)\s*[-−]\s*(?=\d)/g, '$1 trừ ')

    // 4. Colon after letters or digits (e.g. "Số 1:", "Số 2:", "Số 3:", "Tính:", "Ví dụ:", "Hỏi:", "là:") -> replace with comma for a natural pause (NOT "chia"!)
    t = t.replace(/([a-zA-Zà-ỹÀ-Ỹ0-9])\s*:\s*/g, '$1, ')

    // 5. Currency and thousand separators:
    t = t.replace(/(\d+)\.000\s*(?:đ|đồng|vnd)/gi, '$1 nghìn đồng')
    t = t.replace(/(\d+)\.000/g, '$1 nghìn')
    t = t.replace(/\b(\d+)\s*(?:đ|vnd)\b/gi, '$1 đồng')

    // 6. Units with exponents (dài -> ngắn; dùng negative lookahead thay vì \b cuối vì ²/³ là non-word):
    t = t.replace(/\bkm(?:³|3)(?![a-zA-Z0-9])/gi, 'ki-lô-mét khối')
    t = t.replace(/\bdm(?:³|3)(?![a-zA-Z0-9])/gi, 'đề-xi-mét khối')
    t = t.replace(/\bcm(?:³|3)(?![a-zA-Z0-9])/gi, 'xăng-ti-mét khối')
    t = t.replace(/\bmm(?:³|3)(?![a-zA-Z0-9])/gi, 'mi-li-mét khối')
    t = t.replace(/\bm(?:³|3)(?![a-zA-Z0-9])/gi, 'mét khối')
    t = t.replace(/\bkm(?:²|2)(?![a-zA-Z0-9])/gi, 'ki-lô-mét vuông')
    t = t.replace(/\bhm(?:²|2)(?![a-zA-Z0-9])/gi, 'héc-tô-mét vuông')
    t = t.replace(/\bdam(?:²|2)(?![a-zA-Z0-9])/gi, 'đề-ca-mét vuông')
    t = t.replace(/\bdm(?:²|2)(?![a-zA-Z0-9])/gi, 'đề-xi-mét vuông')
    t = t.replace(/\bcm(?:²|2)(?![a-zA-Z0-9])/gi, 'xăng-ti-mét vuông')
    t = t.replace(/\bmm(?:²|2)(?![a-zA-Z0-9])/gi, 'mi-li-mét vuông')
    t = t.replace(/\bm(?:²|2)(?![a-zA-Z0-9])/gi, 'mét vuông')

    // 7. Unit rates: "/cái", "/quyển", "/hộp", "/kg"
    t = t.replace(/\/(?:cái|chiếc)/gi, ' một cái')
    t = t.replace(/\/quyển/gi, ' một quyển')
    t = t.replace(/\/hộp/gi, ' một hộp')
    t = t.replace(/\/kg/gi, ' một ki-lô-gam')

    // 8. Measurement units attached to numbers — dùng (?![\p{L}\p{N}]) để KHÔNG khớp
    // nhầm chữ cái có dấu tiếng Việt phía sau (VD: "5 m" trong "5 mét khối" ở bước 6!).
    t = t.replace(/(\d+)\s*km(?![\p{L}\p{N}])/giu, '$1 ki-lô-mét')
    t = t.replace(/(\d+)\s*kg(?![\p{L}\p{N}])/giu, '$1 ki-lô-gam')
    t = t.replace(/(\d+)\s*dm(?![\p{L}\p{N}])/giu, '$1 đề-xi-mét')
    t = t.replace(/(\d+)\s*cm(?![\p{L}\p{N}])/giu, '$1 xăng-ti-mét')
    t = t.replace(/(\d+)\s*mm(?![\p{L}\p{N}])/giu, '$1 mi-li-mét')
    t = t.replace(/(\d+)\s*ml(?![\p{L}\p{N}])/giu, '$1 mi-li-lít')
    t = t.replace(/(\d+)\s*l(?![\p{L}\p{N}])/giu, '$1 lít')
    t = t.replace(/(\d+)\s*m(?![\p{L}\p{N}])/giu, '$1 mét')
    t = t.replace(/(\d+)\s*g(?![\p{L}\p{N}])/giu, '$1 gam')

    // 9. Common elementary fractions:
    t = t.replace(/\b1\/2\b/g, ' một phần hai ')
    t = t.replace(/\b1\/3\b/g, ' một phần ba ')
    t = t.replace(/\b1\/4\b/g, ' một phần tư ')
    t = t.replace(/\b1\/5\b/g, ' một phần năm ')
    t = t.replace(/\b3\/4\b/g, ' ba phần tư ')
    t = t.replace(/\b2\/3\b/g, ' hai phần ba ')
    t = t.replace(/\b(\d+)\/(\d+)\b/g, '$1 phần $2')

    // 10. Isolated math symbols:
    t = t.replace(/\s*[+]\s*/g, ' cộng ')
    t = t.replace(/\s*−\s*/g, ' trừ ')
    t = t.replace(/\s*[×]\s*/g, ' nhân ')
    t = t.replace(/\s*[÷]\s*/g, ' chia ')
    t = t.replace(/\s*[≈]\s*/g, ' xấp xỉ ')
    t = t.replace(/\s*[≤]\s*/g, ' bé hơn hoặc bằng ')
    t = t.replace(/\s*[≥]\s*/g, ' lớn hơn hoặc bằng ')
    t = t.replace(/\s*[≠]\s*/g, ' khác ')
    t = t.replace(/\s*[=]\s*/g, ' bằng ')
    t = t.replace(/\s*[>]\s*/g, ' lớn hơn ')
    t = t.replace(/\s*[<]\s*/g, ' bé hơn ')
    t = t.replace(/\s*[%]\s*/g, ' phần trăm ')

    // 11. Em-dash or en-dash: " — " -> ", "
    t = t.replace(/\s*[—–]\s*/g, ', ')

    // 12. Arrows in text: "->" or "→" -> ", tức là " (natural pause and explanation)
    t = t.replace(/\s*(?:->|→|-->)\s*/g, ', tức là ')

    // Clean up extra whitespaces
    t = t.replace(/\s+/g, ' ').trim()

    return t
  }

  // Cắt cứng theo khoảng trắng để KHÔNG chunk nào vượt 150 ký tự: proxy
  // /api/tts từ chối câu > 200 ký tự và Google TTS cũng chỉ nhận ~200. Một câu
  // dài không có dấu phẩy mà thiếu bước này sẽ làm hỏng cả đoạn đọc.
  hardSplit(s, max = 150) {
    const out = []
    let rest = s
    while (rest.length > max) {
      let cut = rest.lastIndexOf(' ', max)
      if (cut <= 0) cut = max
      out.push(rest.slice(0, cut).trim())
      rest = rest.slice(cut).trim()
    }
    if (rest) out.push(rest)
    return out
  }

  // Split long texts into sentences (< 150 chars) for smooth streaming
  // Không tách ngang số có dấu chấm phân cách nghìn/thập phân ("12.500") hoặc dấu ba chấm ("...")
  splitSentences(text) {
    const protectedText = String(text ?? '')
      .replace(/\.{3,}|…/g, '\uE000')
      .replace(/(\d)\.(\d)/g, '$1\uE001$2')
    const rawSentences = (protectedText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [protectedText]).map((s) =>
      s.replace(/\uE000/g, ', ').replace(/\uE001/g, '.')
    )
    const chunks = []

    for (let s of rawSentences) {
      s = s.trim()
      if (!s) continue
      if (s.length <= 150) {
        chunks.push(s)
      } else {
        const subParts = s.split(/,\s*/)
        let current = ''
        for (const part of subParts) {
          if ((current + ', ' + part).length <= 150) {
            current = current ? current + ', ' + part : part
          } else {
            if (current) chunks.push(current)
            current = part
          }
        }
        if (current) chunks.push(current)
      }
    }
    const finalChunks = (chunks.length > 0 ? chunks : [text]).flatMap((c) =>
      this.hardSplit(c),
    )
    return finalChunks.filter((c) => c.trim().length > 0)
  }

  speak(text, onStart, onEnd) {
    if (!this.enabled || !text) return

    // Stop any currently playing speech
    this.stop()

    const prepared = this.prepareMathText(text)
    if (!prepared) return

    // Re-verify voices if not loaded yet
    if (!this.vietnameseVoice && this.synth) {
      this.initVoices()
    }

    // Only use browser SpeechSynthesis if a verified high-quality FEMALE voice is available
    const hasVerifiedFemaleVoice = this.isFemaleVoice(this.vietnameseVoice)

    if (hasVerifiedFemaleVoice && this.engineMode === 'browser') {
      this.speakBrowser(prepared, onStart, onEnd)
    } else {
      // By default in 'auto' and 'google' mode, stream Google's authentic Vietnamese female voice
      this.speakFemaleStream(prepared, onStart, onEnd)
    }
  }

  // Stream authentic Vietnamese female voice via /api/tts proxy or direct stream with no-referrer
  speakFemaleStream(text, onStart, onEnd) {
    const chunks = this.splitSentences(text)
    const myGen = ++this.generationId
    let index = 0
    this.isSpeaking = true

    if (onStart) onStart()

    const playNext = () => {
      if (myGen !== this.generationId || !this.isSpeaking || index >= chunks.length) {
        if (myGen === this.generationId) {
          this.isSpeaking = false
          if (onEnd) onEnd()
        }
        return
      }

      const chunk = chunks[index++]
      // 1. Primary: proxy server (same origin trên web, tuyệt đối trong APK)
      const proxyUrl = buildTtsUrl(chunk)
      // 2. Direct Google TTS URL
      const directUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=vi&q=${encodeURIComponent(chunk)}`

      const audio = document.createElement('audio')
      audio.referrerPolicy = 'no-referrer'
      audio.src = proxyUrl
      audio.playbackRate = 1.05
      this.currentAudio = audio

      let triedDirect = false
      let fallbackDone = false

      const handleFailure = (err) => {
        if (myGen !== this.generationId || fallbackDone) return
        if (!triedDirect && audio.src.includes('/api/tts')) {
          triedDirect = true
          audio.src = directUrl
          audio.play().catch((e2) => handleFailure(e2))
          return
        }
        fallbackDone = true
        if (err) console.warn('[SpeechEngine] Audio playback error:', err)
        this.fallbackToBrowserOrStop(chunk, playNext, () => {
          if (myGen === this.generationId && onEnd) onEnd()
        })
      }

      audio.onended = () => {
        if (myGen !== this.generationId) return
        playNext()
      }

      audio.onerror = () => handleFailure(null)

      audio.play().catch((err) => handleFailure(err))
    }

    playNext()
  }

  /**
   * Cả proxy lẫn Google TTS đều hỏng → chỉ còn giọng trình duyệt, và chỉ dùng
   * khi máy có giọng nữ tiếng Việt. Không có thì báo rõ nguyên nhân thay vì im
   * lặng (trước đây bé chỉ thấy nút loa "không có gì xảy ra").
   */
  fallbackToBrowserOrStop(chunk, playNext, onEnd) {
    if (this.isFemaleVoice(this.vietnameseVoice)) {
      this.speakBrowser(chunk, null, () => playNext())
      return
    }

    console.warn(
      '[SpeechEngine] Không phát được giọng đọc: proxy /api/tts lỗi, Google TTS lỗi ' +
        'và máy không có giọng nữ tiếng Việt. Kiểm tra kết nối mạng hoặc cài giọng ' +
        'tiếng Việt trong Cài đặt của máy.',
    )
    this.isSpeaking = false
    if (onEnd) onEnd()
  }

  speakBrowser(text, onStart, onEnd) {
    if (!this.synth) {
      this.isSpeaking = false
      if (onEnd) onEnd()
      return
    }

    // Double check voice selection
    if (!this.vietnameseVoice) {
      this.initVoices()
    }

    // STRICT CHECK: Never speak with an English or non-female voice!
    if (!this.vietnameseVoice || !this.isFemaleVoice(this.vietnameseVoice)) {
      console.warn('[SpeechEngine] Refusing speakBrowser: No verified Vietnamese female voice installed.')
      this.isSpeaking = false
      if (onEnd) onEnd()
      return
    }

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.voice = this.vietnameseVoice
    utterance.lang = this.vietnameseVoice.lang || 'vi-VN'

    // Natural, clear female pacing at 1.05x
    utterance.rate = 1.05
    utterance.pitch = 1.05

    utterance.onstart = () => {
      this.isSpeaking = true
      if (onStart) onStart()
    }

    utterance.onend = () => {
      this.isSpeaking = false
      if (onEnd) onEnd()
    }

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e)
      this.isSpeaking = false
      if (onEnd) onEnd()
    }

    this.synth.speak(utterance)
  }

  stop() {
    this.generationId += 1
    this.isSpeaking = false

    // Stop HTML5 Audio stream
    if (this.currentAudio) {
      try {
        this.currentAudio.onended = null
        this.currentAudio.onerror = null
        this.currentAudio.pause()
        this.currentAudio.currentTime = 0
      } catch {}
      this.currentAudio = null
    }

    // Stop Web Speech Synthesis
    if (this.synth && (this.synth.speaking || this.synth.pending)) {
      this.synth.cancel()
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled
    if (!enabled) this.stop()
  }
}

export const speechHelper = new SpeechEngine()
export default speechHelper
