import { create } from "zustand";
import { persist } from "zustand/middleware";
import useAuthStore from "./useAuthStore";
import useUserStore from "./useUserStore";
import { getReward } from "../services/rewardService";
import { supabase, isSupabaseConfigured } from "../services/supabaseClient";
import { createGuestAwareStorage } from "./sessionMode";
import { localDateKey, localDateInDays } from "../utils/localDate";

/**
 * Ánh xạ nhiệm vụ -> khoá cấu hình phần thưởng.
 * Tra theo `id` chứ KHÔNG lưu khoá trong object, để state cũ đã persist
 * trong localStorage vẫn hoạt động sau khi refactor.
 */
const QUEST_REWARD_KEYS = {
  quest_lesson: "quest.daily_lesson",
  quest_game: "quest.daily_game",
  quest_pet: "quest.daily_pet",
};

/**
 * Đồng bộ 1 câu sai lên bảng `child_mistakes` (bắn rồi quên).
 *
 * VÌ SAO CẦN: Sổ tay lỗi sai trước đây chỉ nằm trong localStorage của máy bé,
 * nên Admin không thấy được gì. Giai đoạn 2a cần dữ liệu này để hiện trong
 * hồ sơ bé.
 *
 * CÁCH GHI: lần đầu INSERT, sau đó lưu lại `dbId` để những lần sau UPDATE đúng
 * dòng đó — tránh sinh trùng mỗi khi bé sai lại cùng một câu.
 *
 * Giống sổ cái Xu/XP: đồng bộ lỗi KHÔNG được làm hỏng trải nghiệm học.
 * Guest không có `child_id` -> bỏ qua.
 */
const inFlightMistakeIds = new Set();
const pendingResyncMistakeIds = new Set();

function stableKey(value) {
  if (value === undefined || value === null) return "null";
  if (typeof value !== "object") return JSON.stringify(value);
  try {
    return JSON.stringify(value, (_, v) => {
      if (v && typeof v === "object" && !Array.isArray(v)) {
        return Object.keys(v)
          .sort()
          .reduce((acc, k) => {
            acc[k] = v[k];
            return acc;
          }, {});
      }
      return v;
    });
  } catch {
    return String(value);
  }
}

function packVisualDisplay(m) {
  if (m.type === "dotCards" && m.dots) {
    return JSON.stringify({ __kind: "dotCards", dots: m.dots });
  }
  if (m.visualDisplay === undefined || m.visualDisplay === null) return null;
  return typeof m.visualDisplay === "string"
    ? m.visualDisplay
    : JSON.stringify(m.visualDisplay);
}

function syncMistakeToCloud(mistakeId) {
  try {
    if (!isSupabaseConfigured() || !supabase) return;
    const childId = useAuthStore.getState().activeChild?.id;
    if (!childId || !mistakeId) return;

    const m = useProgressStore
      .getState()
      .mistakesQueue.find((x) => x.id === mistakeId);
    if (!m) return;

    // Chặn insert trùng khi bé bấm nhanh trước khi lần insert đầu trả về dbId;
    // đánh dấu resync để đẩy ngay failed_count mới nhất khi insert đầu hoàn tất.
    if (!m.dbId && inFlightMistakeIds.has(mistakeId)) {
      pendingResyncMistakeIds.add(mistakeId);
      return;
    }
    if (!m.dbId) inFlightMistakeIds.add(mistakeId);

    const row = {
      child_id: childId,
      question: m.question,
      options: m.options,
      // Cột `answer` là TEXT (xem migration 0004): đáp án so sánh là '>', '<', '='
      answer: m.answer == null ? "" : String(m.answer),
      hint: m.hint ?? null,
      explanation: m.explanation ?? null,
      visual_display: packVisualDisplay(m),
      grade: m.grade ?? 1,
      stage: m.stage ?? 1,
      failed_count: m.failedCount ?? 1,
      next_review_date: m.nextReviewDate ?? null,
      mastered: !!m.mastered,
    };

    const query = m.dbId
      ? supabase.from("child_mistakes").update(row).eq("id", m.dbId)
      : supabase.from("child_mistakes").insert(row).select("id").single();

    query.then(
      ({ data, error }) => {
        inFlightMistakeIds.delete(mistakeId);
        if (error) {
          pendingResyncMistakeIds.delete(mistakeId);
          console.warn("Không đồng bộ được câu sai:", error.message);
          return;
        }
        const dbId = data?.id;
        if (dbId) {
          useProgressStore.setState((s) => ({
            mistakesQueue: s.mistakesQueue.map((x) =>
              x.id === mistakeId ? { ...x, dbId } : x,
            ),
          }));
        }
        if (pendingResyncMistakeIds.has(mistakeId)) {
          pendingResyncMistakeIds.delete(mistakeId);
          syncMistakeToCloud(mistakeId);
        }
      },
      (err) => {
        inFlightMistakeIds.delete(mistakeId);
        pendingResyncMistakeIds.delete(mistakeId);
        console.warn("Lỗi đồng bộ câu sai:", err?.message);
      },
    );
  } catch (e) {
    inFlightMistakeIds.delete(mistakeId);
    pendingResyncMistakeIds.delete(mistakeId);
    console.warn("Lỗi đồng bộ câu sai:", e?.message);
  }
}

const DEFAULT_DAILY_QUESTS = [
  {
    id: "quest_lesson",
    title: "Hoàn thành 2 bài học",
    target: 2,
    current: 0,
    reward: 15,
    done: false,
    icon: "📖",
  },
  {
    id: "quest_game",
    title: "Chơi 1 ván mini game",
    target: 1,
    current: 0,
    reward: 10,
    done: false,
    icon: "🏎️",
  },
  {
    id: "quest_pet",
    title: "Cho thú cưng ăn hoặc chơi",
    target: 1,
    current: 0,
    reward: 10,
    done: false,
    icon: "🐾",
  },
];

const useProgressStore = create(
  persist(
    (set, get) => ({
      // Completed lessons: { 'grade1-c1-l1': { stars: 3, completedAt: '...' } }
      completedLessons: {},

      // Exercise results: { 'grade1-c1': [{ date, score, total, ... }] }
      exerciseResults: {},

      // Daily streak
      currentStreak: 0,
      lastActiveDate: null,
      longestStreak: 0,

      // Daily challenge
      dailyChallengeCompleted: false,
      dailyChallengeDate: null,

      // Daily quests
      dailyQuestsDate: null,
      dailyQuests: DEFAULT_DAILY_QUESTS,
      dailyQuestsClaimed: false,

      // Mini games stats
      mathRaceWins: 0,
      totalGamesPlayed: 0,

      // Spaced Repetition Mistakes Queue
      mistakesQueue: [],

      // Actions
      recordRaceWin: () => {
        set((state) => ({ mathRaceWins: (state.mathRaceWins || 0) + 1 }));
        get().recordGamePlayed();
      },

      recordGamePlayed: () => {
        try {
          if (useAuthStore.getState().isGuest) return;
        } catch {}
        set((state) => ({
          totalGamesPlayed: (state.totalGamesPlayed || 0) + 1,
        }));
        get().updateStreak();
        get().progressQuest("quest_game", 1);
      },

      completeLesson: (lessonId, stars) => {
        set((state) => ({
          completedLessons: {
            ...state.completedLessons,
            [lessonId]: {
              stars: Math.max(
                stars,
                state.completedLessons[lessonId]?.stars || 0,
              ),
              completedAt: new Date().toISOString(),
            },
          },
        }));
        get().updateStreak();
        get().progressQuest("quest_lesson", 1);
      },

      addExerciseResult: (chapterId, result) => {
        set((state) => ({
          exerciseResults: {
            ...state.exerciseResults,
            [chapterId]: [
              ...(state.exerciseResults[chapterId] || []),
              { ...result, date: new Date().toISOString() },
            ],
          },
        }));
        get().updateStreak();
      },

      // Flexible Streak: Called on any lesson OR any game played
      updateStreak: () => {
        try {
          if (useAuthStore.getState().isGuest) return;
        } catch {}
        const today = localDateKey();
        const { lastActiveDate, currentStreak, longestStreak } = get();

        if (lastActiveDate === today) return; // Already counted today

        const yesterdayStr = localDateInDays(-1);

        let newStreak;
        if (lastActiveDate === yesterdayStr) {
          newStreak = currentStreak + 1;
        } else {
          newStreak = 1;
        }

        set({
          currentStreak: newStreak,
          lastActiveDate: today,
          longestStreak: Math.max(newStreak, longestStreak),
        });
      },

      // Daily Quests Management
      initOrResetDailyQuests: () => {
        const today = localDateKey();
        const { dailyQuestsDate, dailyQuests } = get();
        if (dailyQuestsDate !== today) {
          set({
            dailyQuestsDate: today,
            // `reward` chỉ dùng để HIỂN THỊ trong DailyQuestsCard.
            // Giá trị thật luôn được tra lại từ reward_configs lúc trao thưởng.
            dailyQuests: DEFAULT_DAILY_QUESTS.map((q) => ({
              ...q,
              reward: getReward(QUEST_REWARD_KEYS[q.id]).coins,
              current: 0,
              done: false,
            })),
            dailyQuestsClaimed: false,
          });
          return;
        }

        // Cùng ngày: đồng bộ lại phần CHỮ của nhiệm vụ (tên/icon) để khi app
        // đổi nội dung thì bé thấy ngay, mà không mất tiến độ đã làm.
        if (dailyQuests?.length) {
          const synced = dailyQuests.map((q) => {
            const fresh = DEFAULT_DAILY_QUESTS.find((d) => d.id === q.id);
            return fresh && (fresh.title !== q.title || fresh.icon !== q.icon)
              ? { ...q, title: fresh.title, icon: fresh.icon }
              : q;
          });
          if (synced.some((q, i) => q !== dailyQuests[i])) {
            set({ dailyQuests: synced });
          }
        }
      },

      progressQuest: (questId, amount = 1) => {
        get().initOrResetDailyQuests();
        const state = get();
        let coinsToGive = 0;
        let xpToGive = 0;

        const quests = (state.dailyQuests || DEFAULT_DAILY_QUESTS).map((q) => {
          if (q.id === questId && !q.done) {
            const nextCur = Math.min(q.target, q.current + amount);
            const isDoneNow = nextCur >= q.target;
            if (isDoneNow) {
              const r = getReward(QUEST_REWARD_KEYS[q.id]);
              coinsToGive += r.coins;
              xpToGive += r.xp;
            }
            return {
              ...q,
              current: nextCur,
              done: isDoneNow,
            };
          }
          return q;
        });
        set({ dailyQuests: quests });

        if (coinsToGive > 0 || xpToGive > 0) {
          try {
            if (!useAuthStore.getState().isGuest) {
              // Giá trị đã tra từ config ở trên; truyền reason để sổ cái
              // ghi được nguồn gốc.
              useUserStore
                .getState()
                .addCoins(coinsToGive, "quest.daily", questId);
              useUserStore.getState().addXp(xpToGive, "quest.daily");
            }
          } catch (e) {
            console.error("Failed to give quest rewards:", e);
          }
        }
      },

      claimDailyQuestsReward: () => {
        get().initOrResetDailyQuests();
        const state = get();
        if (state.dailyQuestsClaimed) return;
        const quests = state.dailyQuests || [];
        if (quests.length === 0 || !quests.every((q) => q.done)) return;
        set({ dailyQuestsClaimed: true });
        useUserStore.getState().grantReward("quest.daily_claim");
      },

      // Mistakes / Spaced Repetition Actions
      recordMistake: (questionObj) => {
        const state = get();
        const queue = state.mistakesQueue || [];

        const newVisualKey = stableKey(questionObj.visualDisplay);
        const newDotsKey = stableKey(questionObj.dots);
        const isFixedLessonRef =
          typeof questionObj.ref === "string" &&
          questionObj.ref.startsWith("lesson:");
        const existingIdx = queue.findIndex((m) => {
          if (m.mastered) return false;
          // Chỉ dedup theo `ref` đơn lẻ cho slide bài học cố định (`lesson:<id>:<idx>`).
          // Câu sinh tự động dùng chung `tmpl:<topic>` nên phải so khớp cả đề/đáp án/hình/dots.
          if (isFixedLessonRef && m.ref === questionObj.ref) {
            return true;
          }
          return (
            (m.ref || null) === (questionObj.ref || null) &&
            m.question === questionObj.question &&
            String(m.answer) === String(questionObj.answer) &&
            stableKey(m.visualDisplay) === newVisualKey &&
            stableKey(m.dots) === newDotsKey
          );
        });

        let targetId;

        if (existingIdx >= 0) {
          const updated = [...queue];
          updated[existingIdx] = {
            ...updated[existingIdx],
            failedCount: (updated[existingIdx].failedCount || 1) + 1,
            stage: 1,
            nextReviewDate: localDateInDays(1),
            lastFailedAt: new Date().toISOString(),
            // Câu cũ (ghi trước GĐ 2b) chưa có `ref` — điền bù nếu có
            ref: updated[existingIdx].ref || questionObj.ref || null,
            dots: updated[existingIdx].dots || questionObj.dots || null,
            type: updated[existingIdx].type || questionObj.type || null,
          };
          targetId = updated[existingIdx].id;
          set({ mistakesQueue: updated });
        } else {
          const newMistake = {
            id:
              "mst_" +
              Date.now() +
              "_" +
              Math.random().toString(36).substring(2, 6),
            question: questionObj.question,
            options: questionObj.options,
            answer: questionObj.answer,
            hint: questionObj.hint || "Hãy suy nghĩ cẩn thận từng bước nhé!",
            explanation:
              questionObj.explanation ||
              `Đáp án đúng là: ${questionObj.answer}`,
            visualDisplay: questionObj.visualDisplay || null,
            dots: questionObj.dots || null,
            type: questionObj.type || null,
            grade: questionObj.grade || 1,
            topic: questionObj.topic || null,
            // Giữ `ref` để lúc ÔN LẠI vẫn biết đang ôn câu/khuôn nào —
            // GĐ 2b ghi lượt trả lời theo `ref`. Xem `attemptService.js`.
            ref: questionObj.ref || null,
            failedCount: 1,
            stage: 1, // 1: 1 day, 2: 3 days, 3: 7 days, 4: mastered
            nextReviewDate: localDateInDays(1),
            createdAt: new Date().toISOString(),
            mastered: false,
          };
          targetId = newMistake.id;
          set({ mistakesQueue: [newMistake, ...queue] });
        }

        syncMistakeToCloud(targetId);
      },

      resolveMistake: (id, isCorrect) => {
        const state = get();
        const queue = state.mistakesQueue || [];
        const today = localDateKey();

        const updated = queue.map((m) => {
          if (m.id !== id) return m;

          if (isCorrect) {
            const nextStage = (m.stage || 1) + 1;
            if (nextStage >= 4) {
              return { ...m, stage: 4, mastered: true, masteredAt: today };
            }
            const nextDays = nextStage === 2 ? 3 : 7;
            return {
              ...m,
              stage: nextStage,
              nextReviewDate: localDateInDays(nextDays),
              lastReviewedAt: today,
            };
          } else {
            // Wrong again: reset to stage 1
            return {
              ...m,
              stage: 1,
              failedCount: (m.failedCount || 1) + 1,
              nextReviewDate: localDateInDays(1),
              lastReviewedAt: today,
            };
          }
        });

        set({ mistakesQueue: updated });
        syncMistakeToCloud(id);
      },

      getDueMistakes: () => {
        const today = localDateKey();
        const queue = get().mistakesQueue || [];
        return queue.filter(
          (m) =>
            !m.mastered && (m.nextReviewDate <= today || !m.nextReviewDate),
        );
      },

      isLessonCompleted: (lessonId) => {
        return !!get().completedLessons[lessonId];
      },

      getLessonStars: (lessonId) => {
        return get().completedLessons[lessonId]?.stars || 0;
      },

      /**
       * Tiến độ của MỘT chương.
       *
       * @param lessonIds (tuỳ chọn) mã các bài **còn tồn tại** trong chương.
       *
       * 🔴 VÌ SAO CẦN THAM SỐ THỨ BA. `completedLessons` trong máy bé là sổ
       * CHỈ-THÊM — bài bị rút/xoá khỏi DB **không** bị gạch khỏi sổ. Đó là chủ ý:
       * bé không được mất sao vì một thao tác của người lớn. Nhưng khi ĐẾM thì phải
       * đối chiếu với cây hiện tại, nếu không: chương còn 12 bài mà bé đã học 13
       * (một bài vừa bị xoá trong DB) ⇒ màn hình hiện "13/12" và `percent` vượt
       * 100 ⇒ `isCompleted` (=== 100) thành **false**, tức chương đang HOÀN THÀNH
       * tự nhiên MẤT dấu ✅. Không truyền `lessonIds` thì giữ nguyên hành vi cũ.
       */
      getChapterProgress: (chapterId, totalLessons, lessonIds) => {
        const completedLessons = get().completedLessons || {};
        const conTonTai = Array.isArray(lessonIds) ? new Set(lessonIds) : null;
        let completed = 0;
        let earnedStars = 0;

        Object.entries(completedLessons).forEach(([id, data]) => {
          if (id !== chapterId && !id.startsWith(`${chapterId}-`)) return;
          // Bài đã bị xoá khỏi DB: còn trong sổ của bé, nhưng không còn trong chương
          // trình ⇒ không tính vào tử số lẫn mẫu số.
          if (conTonTai && !conTonTai.has(id)) return;
          completed++;
          earnedStars += data?.stars || 0;
        });

        const total = totalLessons || 0;
        // Chặn trên cho an toàn: kể cả khi không truyền `lessonIds` (dữ liệu cũ), con
        // số hiện ra không bao giờ vượt quá tổng số bài.
        const maxStars = total * 3;
        const percent =
          total > 0 ? Math.min(100, Math.round((completed / total) * 100)) : 0;

        return {
          completed: Math.min(completed, total),
          total,
          percent,
          earnedStars,
          maxStars,
        };
      },

      setLeagueXp: (xp) =>
        set((state) => ({
          exerciseResults: {
            ...(state.exerciseResults || {}),
            __league: { userWeeklyXp: xp },
          },
        })),

      resetProgress: () =>
        set({
          completedLessons: {},
          exerciseResults: {},
          currentStreak: 0,
          lastActiveDate: null,
          longestStreak: 0,
          dailyChallengeCompleted: false,
          dailyChallengeDate: null,
          dailyChallengeChestOpened: false,
          dailyChallengeChestReward: 0,
          dailyQuestsDate: null,
          dailyQuests: DEFAULT_DAILY_QUESTS.map((q) => ({
            ...q,
            current: 0,
            done: false,
          })),
          dailyQuestsClaimed: false,
          mathRaceWins: 0,
          totalGamesPlayed: 0,
          mistakesQueue: [],
        }),

      completeDailyChallenge: () => {
        const today = localDateKey();
        set((state) => {
          const prevMeta = state.exerciseResults?.__daily_challenge;
          const alreadyOpenedToday =
            prevMeta?.date === today && !!prevMeta?.chestOpened;
          const prevReward =
            prevMeta?.date === today ? Number(prevMeta?.chestReward) || 0 : 0;
          return {
            dailyChallengeCompleted: true,
            dailyChallengeDate: today,
            dailyChallengeChestOpened: alreadyOpenedToday,
            dailyChallengeChestReward: prevReward,
            exerciseResults: {
              ...(state.exerciseResults || {}),
              __daily_challenge: {
                date: today,
                completed: true,
                chestOpened: alreadyOpenedToday,
                chestReward: prevReward,
              },
            },
          };
        });
      },

      markDailyChallengeChestOpened: (coins) => {
        const today = localDateKey();
        const rewardCoins = Number(coins) || 0;
        set((state) => ({
          dailyChallengeCompleted: true,
          dailyChallengeDate: today,
          dailyChallengeChestOpened: true,
          dailyChallengeChestReward: rewardCoins,
          exerciseResults: {
            ...(state.exerciseResults || {}),
            __daily_challenge: {
              date: today,
              completed: true,
              chestOpened: true,
              chestReward: rewardCoins,
            },
          },
        }));
      },

      isDailyChallengeCompleted: () => {
        const today = localDateKey();
        const { dailyChallengeDate, dailyChallengeCompleted, exerciseResults } =
          get();
        const meta = exerciseResults?.__daily_challenge;
        if (meta && meta.date === today && meta.completed) {
          return true;
        }
        return dailyChallengeDate === today && !!dailyChallengeCompleted;
      },

      isDailyChallengeChestOpened: () => {
        const today = localDateKey();
        const {
          dailyChallengeDate,
          dailyChallengeChestOpened,
          exerciseResults,
        } = get();
        const meta = exerciseResults?.__daily_challenge;
        if (meta && meta.date === today) {
          return !!meta.chestOpened;
        }
        return dailyChallengeDate === today && !!dailyChallengeChestOpened;
      },

      getDailyChallengeChestReward: () => {
        const today = localDateKey();
        const {
          dailyChallengeDate,
          dailyChallengeChestReward,
          exerciseResults,
        } = get();
        const meta = exerciseResults?.__daily_challenge;
        if (meta && meta.date === today) {
          return Number(meta.chestReward) || 0;
        }
        return dailyChallengeDate === today
          ? Number(dailyChallengeChestReward) || 0
          : 0;
      },
    }),
    {
      name: "toan-vui-progress",
      // Chế độ Khách thì không ghi gì xuống máy — xem `sessionMode.js`.
      storage: createGuestAwareStorage(),
    },
  ),
);

export default useProgressStore;
