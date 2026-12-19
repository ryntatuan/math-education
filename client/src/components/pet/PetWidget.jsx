import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Check,
  X,
  Utensils,
  Gamepad2,
  Gift,
  Pencil,
} from "lucide-react";
import Button from "../ui/Button";
import GoogleIcon from "../common/GoogleIcon";
import ProgressBar from "../ui/ProgressBar";
import usePetStore, {
  PET_TYPES,
  FOOD_TYPES,
  TOY_TYPES,
  PET_EVOLUTIONS,
  getActiveEvolution,
  getCareTier,
} from "../../store/usePetStore";
import useProgressStore from "../../store/useProgressStore";
import PetAvatar from "./PetAvatar";
import PetModalOverlay from "./PetModalOverlay";
import useAuthStore from "../../store/useAuthStore";
import useUserStore from "../../store/useUserStore";
import soundManager from "../../utils/soundManager";
import fireConfetti from "../../utils/confettiHelper";
import "./PetWidget.css";

export default function PetWidget({ compact = false }) {
  const { isGuest, setAuthModalOpen } = useAuthStore();

  // Lấy toàn bộ state để tính toán getHunger động theo thời gian
  const state = usePetStore();
  const {
    hasPet,
    petType,
    petName,
    level,
    exp,
    expForNextLevel,
    inventory,
    unopenedGiftBoxes,
    petEvolution,
    petSpeech,
    adoptPet,
    feedPet,
    playWithPet,
    openGiftBox,
    setPetEvolution,
    petPet,
    renamePet,
  } = state;

  const { _progressQuest } = useProgressStore();
  // Xu để nhận nuôi thú có giá (Cú con miễn phí, 3 con còn lại phải trả Xu)
  const { coins, spendCoins } = useUserStore();

  const [showAdoptModal, setShowAdoptModal] = useState(false);
  const [showGuestPetModal, setShowGuestPetModal] = useState(false);
  const [selectedPetType, setSelectedPetType] = useState("owl");
  const [customName, setCustomName] = useState("");
  const [showFoodMenu, setShowFoodMenu] = useState(false);
  const [showToyMenu, setShowToyMenu] = useState(false);
  // Modal xem/đổi ngoại hình thú cưng (mở khi bé bấm vào thú cưng)
  const [showEvolutionModal, setShowEvolutionModal] = useState(false);
  // Đổi tên thú cưng sau khi đã nhận nuôi (nằm trong modal ngoại hình)
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState("");

  // Thông báo lỗi/thành công cục bộ
  const [localMsg, setLocalMsg] = useState({ text: "", type: "" });
  // Báo lỗi ngay TRONG khung chọn thú cưng (VD: chưa đủ Xu)
  const [adoptError, setAdoptError] = useState("");
  // Modal chúc mừng khi mở hộp quà (hiện giữa màn hình)
  const [giftModal, setGiftModal] = useState(null);

  // Force re-render để cập nhật đồng hồ đói
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!hasPet) return;
    const timer = setInterval(() => setTick((t) => t + 1), 60000); // Cập nhật mỗi phút
    return () => clearInterval(timer);
  }, [hasPet]);

  // Làm TRÒN chứ không làm phẳng: độ no vừa được nạp 100% sẽ tụt ngay vài
  // phần nghìn do trừ dần theo giờ, `Math.floor` cho ra 99% khiến bé tưởng ăn không lên.
  const currentHunger = hasPet ? Math.round(state.getHunger(state)) : 0;
  // Độ vui cũng suy giảm 2%/giờ nên phải tính động, không đọc số thô
  const currentHappiness = hasPet ? Math.round(state.getHappiness(state)) : 0;
  const hungerTier = getCareTier(currentHunger);
  const happinessTier = getCareTier(currentHappiness);
  // NÉT MẶT = mức THẤP HƠN trong hai chỉ số: thú buồn nếu HOẶC đói HOẶC chán,
  // nên bé chỉ cần nhìn mặt là biết cần chăm. Hai viên chỉ số vẫn tô màu riêng
  // theo từng chỉ số, để biết cần cho ăn hay cho chơi.
  const moodTier = getCareTier(
    Math.min(hasPet ? currentHunger : 100, hasPet ? currentHappiness : 100),
  );

  const _currentPetInfo =
    PET_TYPES.find((p) => p.id === petType) || PET_TYPES[0];
  // Ngoại hình đang trưng: bé tự chọn được, mặc định theo cấp
  const evolution = getActiveEvolution(level, petEvolution);
  const tier = evolution.id;
  const tierName = evolution.name;
  const tierIcon = evolution.icon;

  // Hộp quà phát ở các mốc chia hết cho 5 -> cho bé biết còn mấy cấp nữa
  const nextGiftLevel = (Math.floor(level / 5) + 1) * 5;
  const levelsToGift = nextGiftLevel - level;

  const toastTimerRef = useRef(null);
  useEffect(() => () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, []);

  const showMessage = (text, type = "success") => {
    setLocalMsg({ text, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      toastTimerRef.current = null;
      setLocalMsg({ text: "", type: "" });
    }, 3500);
  };

  const cardRef = useRef(null);

  /**
   * BẮN PHÁO NGAY TẠI THẺ THÚ CƯNG — không bắn giữa màn hình.
   *
   * 🔴 LÝ DO (người dùng báo 2026-09-29): *“phần pháo hoa ở giữa màn hình trong khi box thú ở góc
   * nhìn rất kỳ, nó chỉ phù hợp với màn hình mobile, còn màn hình laptop thì bị lệch không đẹp”*.
   * Nguyên nhân: hàm dùng chung `fireConfetti` để `origin: { y: 0.6 }` = giữa–dưới KHUNG NHÌN; trên
   * laptop thẻ thú nằm ở CỘT PHẢI nên pháo nổ cách xa thẻ. Nay lấy TÂM THẺ theo tỉ lệ khung nhìn
   * (`canvas-confetti` nhận `origin` theo tỉ lệ 0..1) ⇒ pháo nổ đúng chỗ, cả mobile lẫn laptop.
   *
   * Toả độ được KẸP trong 0,02…0,98 để thẻ sát mép màn hình vẫn không bắn ra ngoài khung.
   */
  const fireFromPet = (options = {}) => {
    const el = cardRef.current;
    if (!el || typeof window === "undefined") return fireConfetti(options);
    const box = el.getBoundingClientRect();
    const clamp = (v) => Math.min(Math.max(v, 0.02), 0.98);
    return fireConfetti({
      ...options,
      origin: {
        x: clamp((box.left + box.width / 2) / window.innerWidth),
        y: clamp((box.top + box.height / 2) / window.innerHeight),
      },
      // Bắn tại chỗ nên bay chậm và hẹp hơn: pháo gọn trong thẻ thay vì phun khắp trang.
      startVelocity: 30,
      spread: Math.max(38, Math.round((options.spread ?? 60) * 0.75)),
    });
  };

  const handleFeed = (foodId) => {
    const res = feedPet(foodId);
    if (res.error) {
      soundManager.playWrong();
      showMessage(`❌ ${res.error}`, "error");
    } else {
      soundManager.playCoin();
      fireFromPet({ particleCount: 35, spread: 50 });
      const newLevel = usePetStore.getState().level;
      showMessage(
        res.levelUp
          ? `Lên cấp ${newLevel}! +${res.expGained} XP`
          : `Ngon quá! +${res.expGained} XP cho thú cưng`,
      );
    }
  };

  const handlePlay = (toyId) => {
    const res = playWithPet(toyId);
    if (res.error) {
      soundManager.playWrong();
      showMessage(`❌ ${res.error}`, "error");
    } else {
      soundManager.playFanfare();
      fireFromPet({ particleCount: 50, spread: 60 });
      const newLevel = usePetStore.getState().level;
      showMessage(
        res.levelUp
          ? `Lên cấp ${newLevel}! +${res.expGained} XP`
          : `Chơi vui quá! +${res.expGained} XP cho thú cưng`,
      );
    }
  };

  const handleOpenBox = () => {
    const res = openGiftBox();
    if (res.error) {
      soundManager.playWrong();
      showMessage(`❌ ${res.error}`, "error");
    } else {
      soundManager.playFanfare();
      fireFromPet({ particleCount: 100, spread: 80 });
      // Hiện MODAL giữa màn hình để bé thấy rõ vừa nhận được phần thưởng gì
      setGiftModal({ multiplier: res.multiplier, duration: res.duration });
    }
  };

  // Nhận nuôi: MỌI con đều nhận được, ràng buộc DUY NHẤT là đủ Xu.
  // (Trước đây con có giá bị coi là "khoá" — phải mua trong Cửa Hàng mới có.)
  const handleConfirmAdopt = () => {
    const petInfo =
      PET_TYPES.find((p) => p.id === selectedPetType) || PET_TYPES[0];
    const price = petInfo.price || 0;

    if (price > 0 && coins < price) {
      soundManager.playWrong();
      setAdoptError(
        `Thiếu ${price - coins} Xu để nhận nuôi ${petInfo.name}. Bé học thêm bài để kiếm Xu nhé!`,
      );
      return;
    }

    if (price > 0) spendCoins(price, "pet.adopt");
    // `adoptPet` tự thêm con này vào `unlockedPets` nên không cần gọi `unlockPet`.
    adoptPet(selectedPetType, customName.trim() || undefined);
    setShowAdoptModal(false);
    setAdoptError("");
    soundManager.playFanfare();
    fireFromPet({ particleCount: 80, spread: 70 });
  };

  const handleStartRename = () => {
    soundManager.playClick();
    setNameDraft(petName || "");
    setEditingName(true);
  };

  // Lưu tên mới. Tên rỗng thì KHÔNG lưu (nút Lưu đã bị khoá sẵn).
  // Không cần báo "đã đổi tên" ở thẻ phía sau: bong bóng trong modal đã đổi ngay
  // thành "Tớ là <tên mới>! …" và tiêu đề modal cũng đổi theo.
  const handleSaveName = () => {
    const tenMoi = nameDraft.trim();
    if (!tenMoi) return;
    renamePet(tenMoi);
    setEditingName(false);
    soundManager.playCorrect();
  };

  // Not adopted yet or guest account: Teaser / Locked card
  if (!hasPet || isGuest) {
    return (
      <div
        ref={cardRef}
        className={`pet-widget-card adopt-teaser ${compact ? "compact-teaser" : ""}`}
      >
        {/* Animated background stars */}
        <div className="teaser-sparkles-bg" aria-hidden="true">
          <span className="sparkle-item sp-1">✨</span>
          <span className="sparkle-item sp-2">⭐</span>
          <span className="sparkle-item sp-3">🌟</span>
          <span className="sparkle-item sp-4">🐾</span>
          <span className="sparkle-item sp-5">💖</span>
        </div>

        <div className={`teaser-main-content ${compact ? "compact" : ""}`}>
          <div className={`teaser-body-row ${compact ? "compact" : ""}`}>
            <div className={`teaser-egg-wrap ${compact ? "compact" : ""}`}>
              <span className="egg-aura-ring" />
              <motion.div
                className={`egg-display ${compact ? "compact" : ""}`}
                animate={{ rotate: [-6, 6, -6], y: [0, -5, 0] }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="egg-art">🥚</span>
                <span className="egg-shimmer">✨</span>
              </motion.div>
            </div>

            <div className={`teaser-info ${compact ? "compact" : ""}`}>
              <div className="teaser-badge">
                <Sparkles size={compact ? 12 : 14} />{" "}
                {isGuest
                  ? "🐾 Thú Cưng Học Toán"
                  : compact
                    ? "Ấp Trứng Kỳ Diệu"
                    : "Trứng Kỳ Diệu Đang Chờ Bé!"}
              </div>
              <h3>Thú Cưng Học Toán</h3>
              <p>
                {compact ? (
                  "Ấp nở Rồng Con 🐲, Corgi 🐶 cùng học toán!"
                ) : (
                  <>
                    Ấp nở{" "}
                    <strong>
                      Corgi 🐶, Mèo Con 🐱, Cú Mèo 🦉 hay Rồng Con 🐲
                    </strong>
                    ! Cùng bé giải toán tích xu, cho ăn và xem thú cưng lớn khôn
                    mỗi ngày!
                  </>
                )}
              </p>
            </div>
          </div>

          <div className={`teaser-action-area ${compact ? "compact" : ""}`}>
            <motion.button
              type="button"
              className={`btn-adopt-special ${compact ? "compact" : ""}`}
              onClick={() => {
                soundManager.playClick();
                if (isGuest) {
                  setShowGuestPetModal(true);
                } else {
                  setShowAdoptModal(true);
                }
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Sparkles size={compact ? 16 : 18} className="btn-sparkle-icon" />
              <span>Nhận Nuôi Ngay</span>
            </motion.button>
          </div>
        </div>

        {/* Adopt Modal */}
        <AnimatePresence>
          {showAdoptModal && (
            <PetModalOverlay onClick={() => setShowAdoptModal(false)}>
              <motion.div
                className="pet-adopt-modal"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <h2>🐾 Chọn Bạn Thú Cưng Của Bé</h2>
                <p>
                  Hãy chọn quả trứng mà bé thích nhất để cùng nhau học toán nhé!
                </p>

                <div className="pet-choice-grid">
                  {PET_TYPES.map((p) => {
                    // `canAfford` chỉ để HIỂN THỊ — bấm được cả con chưa đủ Xu để bé
                    // biết còn thiếu bao nhiêu; chốt chặn thật nằm ở nút Nhận Nuôi.
                    const canAfford = p.price === 0 || coins >= p.price;
                    return (
                      <div
                        key={p.id}
                        className={`pet-choice-card ${selectedPetType === p.id ? "active" : ""} ${canAfford ? "" : "locked"}`}
                        onClick={() => {
                          setSelectedPetType(p.id);
                          setAdoptError("");
                          soundManager.playClick();
                        }}
                      >
                        <span className="pet-choice-icon">
                          <PetAvatar
                            petId={p.id}
                            moodId="great"
                            className="pet-choice-avatar"
                          />
                        </span>
                        <h4>{p.name}</h4>
                        <p className="pet-choice-price">
                          {p.price === 0 ? (
                            "Miễn phí 🎁"
                          ) : (
                            <>
                              🪙 <span className="number">{p.price}</span> Xu
                            </>
                          )}
                        </p>
                        <p
                          className={`pet-choice-note ${canAfford ? "can-afford" : "cannot-afford"}`}
                        >
                          {canAfford
                            ? p.desc
                            : `Cần thêm ${p.price - coins} Xu`}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {adoptError && <p className="pet-adopt-error">{adoptError}</p>}

                <div className="pet-name-input-box">
                  <label>Đặt tên cho thú cưng (tùy chọn):</label>
                  <input
                    type="text"
                    placeholder="Ví dụ: Đậu Đậu, Miu Miu, Lửa Nhỏ..."
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    maxLength={16}
                  />
                </div>

                <div className="pet-adopt-btns">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleConfirmAdopt}
                  >
                    <Check size={18} /> Nhận Nuôi Bạn Này
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setShowAdoptModal(false)}
                  >
                    Để sau
                  </Button>
                </div>
              </motion.div>
            </PetModalOverlay>
          )}
        </AnimatePresence>

        {/* Guest Pet Locked / Intro Modal */}
        <AnimatePresence>
          {showGuestPetModal && (
            <PetModalOverlay onClick={() => setShowGuestPetModal(false)}>
              <motion.div
                className="pet-adopt-modal guest-pet-modal"
                onClick={(e) => e.stopPropagation()}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
              >
                <button
                  className="guest-pet-close-btn"
                  onClick={() => setShowGuestPetModal(false)}
                >
                  <X size={20} />
                </button>

                <div className="guest-pet-badge-icon">
                  <span className="guest-pet-egg">🥚</span>
                  <span className="guest-pet-lock-badge">🔒</span>
                </div>

                <h2>🐾 Thú Cưng Học Toán Dành Cho Thành Viên</h2>
                <p className="guest-pet-desc">
                  Để nuôi và chăm sóc thú cưng lớn khôn, bé cần tích lũy{" "}
                  <strong>Xu Vàng</strong> qua mỗi bài học để mua thức ăn (Táo
                  Trí Tuệ 🍎, Bánh Tri Thức 🥐) và đồ chơi cho bé thú.
                </p>

                <div className="guest-pet-perks-box">
                  <h4>Quyền lợi khi đăng ký tài khoản:</h4>
                  <ul>
                    <li>
                      🥚 <strong>Ấp nở thú cưng độc quyền:</strong> Corgi 🐶,
                      Mèo Con 🐱, Cú Mèo 🦉, Rồng Con 🐲
                    </li>
                    <li>
                      🪙 <strong>Tích lũy Xu Vàng</strong> để mua đồ ăn, giúp
                      thú cưng tiến hóa lên cấp Vương Miện 👑
                    </li>
                    <li>
                      💖 <strong>Tương tác vui nhộn:</strong> Vuốt ve, cho ăn và
                      lắng nghe thú cưng cổ vũ bé học tập
                    </li>
                    <li>
                      ☁️ <strong>Bảo lưu vĩnh viễn</strong> dữ liệu thú cưng
                      trên đám mây, không lo mất khi đổi máy
                    </li>
                  </ul>
                </div>

                <div className="guest-pet-actions">
                  <Button
                    variant="primary"
                    size="lg"
                    className="btn-guest-pet-login"
                    onClick={() => {
                      soundManager.playClick();
                      setShowGuestPetModal(false);
                      setAuthModalOpen(true);
                    }}
                  >
                    <GoogleIcon size={20} />
                    <span>Đăng nhập Google để nhận thú cưng</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => setShowGuestPetModal(false)}
                  >
                    Để sau
                  </Button>
                </div>
              </motion.div>
            </PetModalOverlay>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Pet already adopted: Interactive Companion Widget
  return (
    <div
      ref={cardRef}
      className={`pet-widget-card active-pet ${compact ? "compact-pet" : ""}`}
    >
      {localMsg.text && (
        <motion.div
          className={`pet-local-msg ${localMsg.type}`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
        >
          {localMsg.text}
        </motion.div>
      )}

      <div
        className="pet-visual-area"
        onClick={() => {
          soundManager.playClick();
          setShowEvolutionModal(true);
        }}
        title="Bấm để xem và đổi ngoại hình thú cưng"
      >
        <motion.div
          className={`pet-avatar-wrapper pet-${petType} mood-${moodTier.id}`}
          whileHover={{ scale: 1.12, rotate: [0, -6, 6, 0] }}
          whileTap={{ scale: 0.9 }}
        >
          <PetAvatar petId={petType} moodId={moodTier.id} />
          {tier === "wings" && <span className="pet-crown">🪽</span>}
          {tier === "wand" && <span className="pet-crown">🪄</span>}
          {tier === "aura" && <span className="pet-crown">✨</span>}
          {tier === "crown" && <span className="pet-crown">👑</span>}
        </motion.div>

        <div className="pet-speech-bubble">
          <span>{petSpeech}</span>
        </div>
      </div>

      <div className="pet-details-area">
        <div className="pet-name-row">
          <div className="pet-title-tag">
            <h4>{petName}</h4>
            <span className="pet-level-badge number">Lv. {level}</span>
          </div>

          <div className="pet-action-buttons">
            <button
              type="button"
              className={`food-menu-toggle-btn ${showFoodMenu ? "active" : ""}`}
              onClick={() => {
                setShowFoodMenu(!showFoodMenu);
                setShowToyMenu(false);
                soundManager.playClick();
              }}
            >
              <Utensils size={15} />
              <span>Ăn</span>
            </button>
            <button
              type="button"
              className={`food-menu-toggle-btn toy-btn ${showToyMenu ? "active" : ""}`}
              onClick={() => {
                setShowToyMenu(!showToyMenu);
                setShowFoodMenu(false);
                soundManager.playClick();
              }}
            >
              <Gamepad2 size={15} />
              <span>Chơi</span>
            </button>
          </div>
        </div>

        {/* Level XP Bar */}
        <div className="pet-stat-bar-group">
          <div className="pet-stat-labels">
            <span>Ngoại hình: {tierName}</span>
            <span className="number">
              {exp} / {expForNextLevel} XP
            </span>
          </div>
          <ProgressBar
            value={exp}
            max={expForNextLevel}
            variant="warning"
            size="sm"
          />
          <div className="pet-gift-hint">
            <Gift size={13} />
            <span>
              {compact
                ? `Còn ${levelsToGift} cấp nữa có hộp quà`
                : `Hộp quà tiếp theo ở cấp ${nextGiftLevel} — còn ${levelsToGift} cấp nữa!`}
            </span>
          </div>
        </div>

        {/* Hunger & Happiness stats */}
        <div className="pet-vitals-row">
          <div
            className={`vital-item tier-${hungerTier.id}`}
            title={`Độ no: ${hungerTier.label}`}
          >
            <span className="vital-label">🍗 Độ no:</span>
            <span className="vital-val number">{currentHunger}%</span>
          </div>
          <div
            className={`vital-item tier-${happinessTier.id}`}
            title={`Độ vui: ${happinessTier.label}`}
          >
            <span className="vital-label">❤️ Độ vui:</span>
            <span className="vital-val number">{currentHappiness}%</span>
          </div>
        </div>

        {/* Hộp Quà */}
        {unopenedGiftBoxes > 0 && (
          <div className="pet-gift-box-alert">
            <Gift size={16} className="gift-pulse" />
            <span>
              {compact
                ? `Hộp quà: ${unopenedGiftBoxes} cái`
                : `Bé có ${unopenedGiftBoxes} hộp quà nhân XP!`}
            </span>
            <Button variant="primary" size="sm" onClick={handleOpenBox}>
              {compact ? "Mở" : "Mở ngay"}
            </Button>
          </div>
        )}

        {/* Food Menu Dropdown */}
        <AnimatePresence>
          {showFoodMenu && (
            <motion.div
              className="pet-food-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <span className="food-menu-title">Túi thức ăn của bé:</span>
              <div className="food-items-row">
                {FOOD_TYPES.map((f) => {
                  const qty = inventory[f.id] || 0;
                  return (
                    <button
                      key={f.id}
                      className="food-choice-btn"
                      disabled={qty <= 0}
                      onClick={() => handleFeed(f.id)}
                    >
                      <span className="food-emoji">{f.icon}</span>
                      <span className="food-name">{f.name}</span>
                      <span className="food-effect">
                        +{f.hungerGain} no · +{f.expGain} XP
                      </span>
                      <span className="food-qty number">x{qty}</span>
                    </button>
                  );
                })}
              </div>
              <span className="food-hint">
                💡 Mua thức ăn trong Cửa Hàng để thú cưng không bị đói!
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toy Menu Dropdown */}
        <AnimatePresence>
          {showToyMenu && (
            <motion.div
              className="pet-food-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <span className="food-menu-title">Đồ chơi của bé:</span>
              <div className="food-items-row">
                {TOY_TYPES.map((t) => {
                  const qty = inventory[t.id] || 0;
                  return (
                    <button
                      key={t.id}
                      className="food-choice-btn"
                      disabled={qty <= 0}
                      onClick={() => handlePlay(t.id)}
                    >
                      <span className="food-emoji">{t.icon}</span>
                      <span className="food-name">{t.name}</span>
                      <span className="food-effect">
                        +{t.expGain} XP · +{t.happinessGain} vui
                      </span>
                      <span className="food-qty number">x{qty}</span>
                    </button>
                  );
                })}
              </div>
              <span className="food-hint">
                💡 Đồ chơi giúp thú cưng mau lớn, nhớ cho ăn no {">"} 50% trước
                nhé!
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MODAL CHÚC MỪNG KHI MỞ HỘP QUÀ — hiện giữa màn hình */}
      <AnimatePresence>
        {giftModal && (
          <PetModalOverlay onClick={() => setGiftModal(null)}>
            <motion.div
              className="pet-gift-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <span className="pet-gift-modal-icon">🎁</span>
              <h2>Chúc mừng bé!</h2>
              <div className="pet-gift-modal-badge">
                Nhân <strong>{giftModal.multiplier}</strong> XP
              </div>
              <p className="pet-gift-modal-desc">
                Trong <strong>{giftModal.duration} phút</strong> tới, mọi XP bé
                nhận được sẽ được nhân{" "}
                <strong>{giftModal.multiplier} lần</strong> — kể cả điểm Đấu
                Trường!
              </p>
              <Button
                variant="primary"
                size="lg"
                onClick={() => setGiftModal(null)}
              >
                Tuyệt vời! Học luôn 🚀
              </Button>
            </motion.div>
          </PetModalOverlay>
        )}
      </AnimatePresence>

      {/* MODAL NGOẠI HÌNH — mở khi bé bấm vào thú cưng */}
      <AnimatePresence>
        {showEvolutionModal && (
          <PetModalOverlay onClick={() => setShowEvolutionModal(false)}>
            <motion.div
              className="pet-evo-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div className="pet-evo-title-row">
                <h2>Ngoại hình của {petName}</h2>
                <button
                  type="button"
                  className="pet-rename-btn"
                  onClick={handleStartRename}
                  title="Đổi tên thú cưng"
                >
                  <Pencil size={13} /> Đổi tên
                </button>
              </div>
              <p className="pet-evo-sub">
                Thú cưng lên cấp sẽ mở thêm ngoại hình. Cái nào đã mở là bé chọn
                được nhé!
              </p>

              {editingName && (
                <div className="pet-rename-box">
                  <input
                    className="pet-rename-input"
                    value={nameDraft}
                    maxLength={16}
                    autoFocus
                    placeholder="Tên mới cho thú cưng (tối đa 16 ký tự)"
                    onChange={(e) => setNameDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSaveName();
                      if (e.key === "Escape") setEditingName(false);
                    }}
                  />
                  <button
                    type="button"
                    className="pet-rename-save"
                    disabled={!nameDraft.trim()}
                    onClick={handleSaveName}
                  >
                    Lưu
                  </button>
                </div>
              )}

              <button
                type="button"
                className="pet-evo-preview"
                onClick={petPet}
                title="Chạm để vuốt ve thú cưng"
              >
                <span className="pet-evo-preview-pet">
                  <PetAvatar
                    petId={petType}
                    moodId={moodTier.id}
                    className="pet-evo-preview-avatar"
                  />
                  {tier !== "plain" && (
                    <span className="pet-evo-preview-icon">{tierIcon}</span>
                  )}
                </span>
                <span className="pet-evo-preview-text">{petSpeech}</span>
              </button>

              <div className="pet-evo-grid">
                {PET_EVOLUTIONS.map((e) => {
                  const unlocked = level >= e.level;
                  const isActive = e.id === tier;
                  return (
                    <button
                      key={e.id}
                      type="button"
                      className={`pet-evo-card ${isActive ? "active" : ""} ${
                        unlocked ? "" : "locked"
                      }`}
                      disabled={!unlocked}
                      onClick={() => {
                        setPetEvolution(e.id);
                        soundManager.playClick();
                      }}
                    >
                      <span className="pet-evo-card-icon">{e.icon}</span>
                      <span className="pet-evo-card-name">{e.name}</span>
                      {isActive ? (
                        <span className="pet-evo-card-tag">Đang dùng</span>
                      ) : unlocked ? (
                        <span className="pet-evo-card-tag mo">Đã mở</span>
                      ) : (
                        <span className="pet-evo-card-tag khoa">
                          Mở ở cấp {e.level}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {level < 40 && (
                <p className="pet-evo-tip">
                  🎮 Chơi đồ chơi với thú cưng để lên cấp và mở ngoại hình mới!
                </p>
              )}

              <Button
                variant="primary"
                size="lg"
                onClick={() => setShowEvolutionModal(false)}
              >
                Xong
              </Button>
            </motion.div>
          </PetModalOverlay>
        )}
      </AnimatePresence>
    </div>
  );
}
