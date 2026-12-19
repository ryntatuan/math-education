import { supabase, isSupabaseConfigured } from "./supabaseClient";
import useUserStore from "../store/useUserStore";
import useProgressStore from "../store/useProgressStore";
import usePetStore from "../store/usePetStore";
import useLeagueStore from "../store/useLeagueStore";
import { localDateKey } from "../utils/localDate";
// 🔴 Đọc phiên bản nội dung đang dùng để BÁO LÊN DB — xem PHẦN A của
// `0013_content_report_and_create_lesson.sql`. Không tạo vòng import: `contentSource`
// chỉ phụ thuộc `supabaseClient` + dữ liệu tĩnh, không phụ thuộc store nào.
import { layPhienBan, layNguon } from "../data/contentSource";

/**
 * Nội dung máy bé này đang thấy — gửi kèm mọi lần đồng bộ tiến độ.
 *
 * `content_version = null` + `content_source = 'static'` KHÔNG phải lỗi: đó là lúc máy
 * bé đang chạy bản nội dung nằm trong bundle (bản lúc build app). Đây chính là ca mà
 * Admin cần nhìn thấy khi có khiếu nại "bài vẫn sai".
 */
function contentReport() {
  return {
    content_version: layPhienBan(),
    content_source: layNguon(),
    content_seen_at: new Date().toISOString(),
  };
}

// Helper đọc an toàn từ localStorage
function getLocalStoreData(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.state || parsed;
  } catch {
    return null;
  }
}

let syncDebounceTimer = null;
let activeChildIdGetter = null;
// Nhịp đồng bộ RIÊNG cho thú cưng — xem `setupAutoSync`.
let petSyncDebounceTimer = null;
// Nhịp đồng bộ RIÊNG cho cúp Vô Địch — xem `setupAutoSync`.
let cupSyncDebounceTimer = null;
// Promise của lần "nhập dữ liệu khách lên tài khoản" đang chạy — xem `autoMigrateGuestDataToCloud`.
let migrateInFlight = null;
// Chặn auto-sync ghi đè dữ liệu rỗng lên Cloud nếu lần tải hồ sơ bé trước đó bị lỗi mạng
const failedLoadChildIds = new Set();

export function setActiveChildIdGetter(fn) {
  activeChildIdGetter = fn;
}

/**
 * Ghi dòng thú cưng lên `child_pets`.
 *
 * Cột `last_happy_time` chỉ có sau migration `0019_pet_happiness_decay.sql`. Nếu DB chưa
 * chạy SQL đó mà mình vẫn gửi kèm trường này, PostgREST trả `PGRST204` và **hỏng cả lượt
 * lưu** — mọi thay đổi về thú (cho ăn, lên cấp…) đều mất mà chỉ hiện trong console. Nên
 * gặp đúng lỗi đó thì gửi lại lần hai, bỏ cột mới đi.
 */
async function upsertPetRow(payload) {
  const { error } = await supabase.from("child_pets").upsert(payload);
  if (!error) return null;

  const missingColumn = /last_happy_time|PGRST204|does not exist/i.test(
    `${error.code || ""} ${error.message || ""}`,
  );
  if (!missingColumn) {
    console.error("Lỗi lưu thú cưng lên Cloud:", error);
    return error;
  }

  const { last_happy_time: _skipped, ...safePayload } = payload;
  const { error: retryError } = await supabase
    .from("child_pets")
    .upsert(safePayload);
  if (retryError) {
    console.error(
      "Lỗi lưu thú cưng lên Cloud (bản không cột mới):",
      retryError,
    );
  }
  return retryError || null;
}

/**
 * Lên lịch lưu THÚ CƯNG lên đám mây. Tách khỏi `scheduleCloudSync` vì thú cưng nằm ở bảng
 * `child_pets`, còn nhịp kia chỉ ghi `child_profiles` + `child_progress` + `leaderboard`.
 */
function schedulePetSync() {
  if (petSyncDebounceTimer) clearTimeout(petSyncDebounceTimer);
  petSyncDebounceTimer = setTimeout(async () => {
    try {
      const childId = activeChildIdGetter ? activeChildIdGetter() : null;
      if (childId) {
        await syncService.saveCurrentPetToCloud(childId);
      }
    } catch (err) {
      console.warn("Lỗi auto sync thú cưng:", err);
    }
  }, 500);
}

/**
 * Lên lịch lưu CÚP VÔ ĐỊCH lên đám mây — cùng khuôn với `schedulePetSync`.
 *
 * VÌ SAO KHÔNG GHI NGAY LÚC TRAO CÚP (trong `checkWeekReset`): cúp được trao đúng lúc app
 * vừa mở sang tuần mới, mà lúc đó `activeChild` có thể CHƯA có (initAuth đang chạy) ⇒ ghi
 * ngay là rơi mất cúp. Ở đây `childId` được hỏi lại **lúc thật sự ghi** (sau 500 ms), nên
 * đua lúc mở app không còn là vấn đề.
 */
function scheduleCupSync() {
  if (cupSyncDebounceTimer) clearTimeout(cupSyncDebounceTimer);
  cupSyncDebounceTimer = setTimeout(async () => {
    try {
      const childId = activeChildIdGetter ? activeChildIdGetter() : null;
      if (childId) {
        await syncService.saveCupsToCloud(childId);
      }
    } catch (err) {
      console.warn("Lỗi auto sync cúp Vô Địch:", err);
    }
  }, 500);
}

export const syncService = {
  /**
   * Lên lịch tự động lưu lên đám mây sau khi có thay đổi (chống spam request)
   */
  scheduleCloudSync() {
    if (syncDebounceTimer) clearTimeout(syncDebounceTimer);
    syncDebounceTimer = setTimeout(async () => {
      try {
        const childId = activeChildIdGetter ? activeChildIdGetter() : null;
        if (childId) {
          await this.saveCurrentProgressToCloud(childId);
        }
      } catch (err) {
        console.warn("Lỗi auto sync:", err);
      }
    }, 500);
  },

  /**
   * Tự động di chuyển dữ liệu từ localStorage (Guest mode) lên Supabase khi đăng nhập lần đầu
   *
   * 🔴 LƯU GIỮ PROMISE ĐANG BAY để hai lần gọi chồng nhau không cùng tạo hồ sơ bé. Hàm này
   * được gọi từ nhiều đường khi mở app (`initAuth` sau `getSession`, `onAuthStateChange` bắn
   * `SIGNED_IN`, deep link, và lần đăng nhập từ trong app). Hai lần chạy chồng nhau thì cả
   * hai đều đọc ra "chưa có hồ sơ bé" và mỗi lần chèn một dòng ⇒ tài khoản có **2 bé**,
   * và code chỉ dùng `existingChildren[0]` nên bé thứ hai thành dữ liệu mồ côi.
   * Đã đo trên DB thật (2026-09-21): **2 tài khoản** đang ở trạng thái đó.
   */
  async autoMigrateGuestDataToCloud(parentUser) {
    if (!migrateInFlight) {
      migrateInFlight = this.migrateGuestDataOnce(parentUser).finally(() => {
        migrateInFlight = null;
      });
    }
    return migrateInFlight;
  },

  /**
   * Thân của `autoMigrateGuestDataToCloud` — đừng gọi trực tiếp (không có chốt chống chồng).
   */
  async migrateGuestDataOnce(parentUser) {
    if (!isSupabaseConfigured() || !supabase || !parentUser) return null;

    try {
      // Bóc tách tên hiển thị mặc định từ tài khoản Google
      const googleDisplayName =
        parentUser.user_metadata?.full_name ||
        parentUser.user_metadata?.name ||
        parentUser.user_metadata?.given_name ||
        (parentUser.email ? parentUser.email.split("@")[0] : "");

      // 1. Kiểm tra xem tài khoản đã có hồ sơ bé học chưa (Mỗi account chỉ có 1 bé duy nhất)
      const { data: existingChildren, error: fetchErr } = await supabase
        .from("child_profiles")
        .select("*")
        .eq("parent_id", parentUser.id)
        .order("created_at", { ascending: true });

      if (fetchErr) {
        // 🔴 DỪNG HẲN ở đây, KHÔNG đi tiếp xuống nhánh "chưa có hồ sơ bé".
        //
        // Đọc lỗi nghĩa là ta KHÔNG BIẾT tài khoản đã có bé hay chưa. Bản cũ chỉ ghi log
        // rồi đi tiếp: `existingChildren` là `null` nên điều kiện dưới đây sai ⇒ rơi vào
        // nhánh TẠO MỚI ⇒ tài khoản có **2 bé**, và code chỉ dùng bé CŨ NHẤT nên bé vừa tạo
        // (cùng dữ liệu vừa nhập từ máy) thành mồ côi.
        //
        // Đo trên DB thật (2026-09-21): 2 tài khoản có 2 bé — một cặp lệch **1,4 giây**
        // (hai lần gọi chồng nhau, đã chặn bằng `migrateInFlight`) và một cặp lệch **50 phút**
        // (đúng kiểu lỗi đọc thoáng qua rồi tự tạo thêm bé — chốt này chặn được).
        console.error("Lỗi kiểm tra hồ sơ bé trên Supabase:", fetchErr);
        return null;
      }

      // Nếu đã có hồ sơ bé trên đám mây: Nạp dữ liệu bé duy nhất của tài khoản
      if (existingChildren && existingChildren.length > 0) {
        let activeChild = existingChildren[0];

        // Nếu hồ sơ bé vẫn đang mang tên mặc định 'Bé Yêu' nhưng tài khoản Google có tên hiển thị,
        // tự động cập nhật tên bé theo tên Google để tránh bị kẹt tên mặc định
        if (
          (!activeChild.nickname || activeChild.nickname === "Bé Yêu") &&
          googleDisplayName
        ) {
          try {
            const { data: updatedChild, error: updateErr } = await supabase
              .from("child_profiles")
              .update({ nickname: googleDisplayName })
              .eq("id", activeChild.id)
              .select()
              .single();

            if (!updateErr && updatedChild) {
              activeChild = updatedChild;
              try {
                await supabase
                  .from("leaderboard")
                  .update({ name: googleDisplayName })
                  .eq("id", activeChild.id);
              } catch {}
            }
          } catch (e) {
            console.warn("Không thể auto-update tên Google vào hồ sơ bé:", e);
          }
        }

        await this.loadChildDataToLocalStores(activeChild.id);
        return { activeChild };
      }

      // 2. Nếu CHƯA có hồ sơ: Di chuyển toàn bộ tiến độ local/in-memory của bé lên Cloud
      // (Trên Native ở guest mode, localStorage bị chặn bởi createGuestAwareStorage nên phải ưu tiên Zustand .getState())
      const memUser = useUserStore.getState();
      const memProgress = useProgressStore.getState();
      const memPet = usePetStore.getState();
      const lsUser = getLocalStoreData("toan-vui-user") || {};
      const lsProgress = getLocalStoreData("toan-vui-progress") || {};
      const lsPet = getLocalStoreData("toan-vui-pet") || {};

      const localUserData = {
        ...lsUser,
        nickname:
          memUser.nickname && memUser.nickname !== "Bé Yêu"
            ? memUser.nickname
            : lsUser.nickname || memUser.nickname,
        grade: memUser.grade || lsUser.grade || 1,
        avatar: memUser.avatar || lsUser.avatar || "👦",
        unlockedAvatars:
          memUser.unlockedAvatars?.length > 2
            ? memUser.unlockedAvatars
            : lsUser.unlockedAvatars || memUser.unlockedAvatars,
        level: Math.max(Number(memUser.level) || 1, Number(lsUser.level) || 1),
        xp: Math.max(Number(memUser.xp) || 0, Number(lsUser.xp) || 0),
        totalXpForNextLevel:
          memUser.totalXpForNextLevel || lsUser.totalXpForNextLevel || 100,
        coins: Math.max(Number(memUser.coins) || 0, Number(lsUser.coins) || 0),
      };
      const localProgressData = {
        ...lsProgress,
        completedLessons:
          Object.keys(memProgress.completedLessons || {}).length >=
          Object.keys(lsProgress.completedLessons || {}).length
            ? memProgress.completedLessons
            : lsProgress.completedLessons,
        exerciseResults:
          Object.keys(memProgress.exerciseResults || {}).length >=
          Object.keys(lsProgress.exerciseResults || {}).length
            ? memProgress.exerciseResults
            : lsProgress.exerciseResults,
        currentStreak: Math.max(
          Number(memProgress.currentStreak) || 0,
          Number(lsProgress.currentStreak) || 0,
        ),
        longestStreak: Math.max(
          Number(memProgress.longestStreak) || 0,
          Number(lsProgress.longestStreak) || 0,
        ),
        lastActiveDate:
          memProgress.lastActiveDate || lsProgress.lastActiveDate || null,
        mathRaceWins: Math.max(
          Number(memProgress.mathRaceWins) || 0,
          Number(lsProgress.mathRaceWins) || 0,
        ),
        totalGamesPlayed: Math.max(
          Number(memProgress.totalGamesPlayed) || 0,
          Number(lsProgress.totalGamesPlayed) || 0,
        ),
      };
      const localPetData = memPet.hasPet ? memPet : lsPet;

      // Nếu là tên mặc định guest ('Bé Yêu' / 'Bé Học Giỏi'), ưu tiên lấy tên Google;
      // nếu người dùng đã tự đặt tên riêng từ trước thì giữ nguyên tên đó
      const isDefaultGuestName =
        !localUserData.nickname ||
        localUserData.nickname === "Bé Yêu" ||
        localUserData.nickname === "Bé Học Giỏi";

      const nickname = isDefaultGuestName
        ? googleDisplayName || "Bé Yêu"
        : localUserData.nickname;

      const grade = localUserData.grade || 1;
      const avatar = localUserData.avatar || "👦";
      const unlocked_avatars = localUserData.unlockedAvatars?.length
        ? localUserData.unlockedAvatars
        : ["👦", "👧"];
      const level = localUserData.level || 1;
      const xp = localUserData.xp || 0;
      const coins = localUserData.coins || 0;
      const totalXp = localUserData.totalXpForNextLevel || 100;

      // Tạo hồ sơ bé duy nhất của tài khoản
      const { data: newChild, error: createChildErr } = await supabase
        .from("child_profiles")
        .insert({
          parent_id: parentUser.id,
          nickname,
          grade,
          avatar,
          unlocked_avatars,
          level,
          xp,
          total_xp_for_next_level: totalXp,
          coins,
          is_active: true,
        })
        .select()
        .single();

      if (createChildErr || !newChild) {
        console.error("Lỗi tạo hồ sơ bé:", createChildErr);
        return null;
      }

      // Cập nhật ngay useUserStore với nickname và thông tin đã chuẩn hóa
      useUserStore.setState({
        nickname,
        grade,
        avatar,
        unlockedAvatars: unlocked_avatars,
        level,
        xp,
        totalXpForNextLevel: totalXp,
        coins,
      });

      // Đồng bộ tiến độ bài học & chuỗi ngày học
      await supabase.from("child_progress").upsert({
        child_id: newChild.id,
        current_streak: localProgressData.currentStreak || 0,
        longest_streak: localProgressData.longestStreak || 0,
        last_active_date: localProgressData.lastActiveDate || null,
        completed_lessons: localProgressData.completedLessons || {},
        exercise_results: localProgressData.exerciseResults || {},
        math_race_wins: localProgressData.mathRaceWins || 0,
        total_games_played: localProgressData.totalGamesPlayed || 0,
        ...contentReport(),
      });

      // Đồng bộ thú cưng
      if (localPetData.hasPet) {
        await upsertPetRow({
          child_id: newChild.id,
          has_pet: true,
          pet_type: localPetData.petType || "owl",
          pet_name: localPetData.petName || "Bạn Cú Nhỏ",
          unlocked_pets: localPetData.unlockedPets || ["owl"],
          hunger: localPetData.hunger || 80,
          happiness: localPetData.happiness || 90,
          level: localPetData.level || 1,
          exp: localPetData.exp || 0,
          inventory: localPetData.inventory || {},
          unopened_gift_boxes: localPetData.unopenedGiftBoxes || 0,
          // Tái dùng cột `stage` có sẵn để lưu ngoại hình bé chọn
          // ("auto" = theo cấp). Không cần migration mới.
          stage: localPetData.petEvolution || "auto",
          last_fed_time: new Date(
            localPetData.lastFedTime || Date.now(),
          ).toISOString(),
          last_happy_time: new Date(
            localPetData.lastHappinessTime || Date.now(),
          ).toISOString(),
        });
      }

      console.log(
        "✅ Đã di chuyển thành công dữ liệu học tập lên Supabase Database!",
      );
      return {
        activeChild: newChild,
      };
    } catch (err) {
      console.error("Lỗi trong quá trình auto-migration:", err);
      return null;
    }
  },

  /**
   * Tải toàn bộ dữ liệu của 1 bé từ Supabase vào local stores
   */
  async loadChildDataToLocalStores(childId) {
    if (!isSupabaseConfigured() || !supabase || !childId) return;

    try {
      // 1. Tải hồ sơ bé từ Cloud
      const { data: childProfile, error: profileErr } = await supabase
        .from("child_profiles")
        .select("*")
        .eq("id", childId)
        .single();

      if (profileErr && profileErr.code !== "PGRST116") {
        console.warn("Lỗi đọc child_profiles từ Supabase:", profileErr);
        failedLoadChildIds.add(childId);
        return false;
      }

      // 2. Tải tiến độ bài học & streak từ Cloud
      const { data: progress, error: progressErr } = await supabase
        .from("child_progress")
        .select("*")
        .eq("child_id", childId)
        .single();

      if (progressErr && progressErr.code !== "PGRST116") {
        console.warn("Lỗi đọc child_progress từ Supabase:", progressErr);
        failedLoadChildIds.add(childId);
        return false;
      }

      // Bảo vệ chống ghi đè trắng khi không có row hợp lệ ở cả 2 bảng lỗi mạng
      if (!childProfile) {
        console.warn("Không tìm thấy hồ sơ child_profiles cho:", childId);
        failedLoadChildIds.add(childId);
        return false;
      }
      failedLoadChildIds.delete(childId);

      const unlocked =
        childProfile?.unlocked_avatars &&
        childProfile.unlocked_avatars.length > 0
          ? childProfile.unlocked_avatars
          : ["👦", "👧"];

      // Cập nhật lại vào Zustand Stores với dữ liệu chuẩn từ đám mây của bé này
      useUserStore.setState({
        nickname: childProfile?.nickname || "Bé Yêu",
        grade: childProfile?.grade || 1,
        avatar: childProfile?.avatar || "👦",
        unlockedAvatars: unlocked,
        level: Number(childProfile?.level) || 1,
        xp: Number(childProfile?.xp) || 0,
        totalXpForNextLevel:
          Number(childProfile?.total_xp_for_next_level) || 100,
        coins: Number(childProfile?.coins) || 0,
      });

      // Đồng bộ trạng thái thử thách hàng ngày từ exercise_results.__daily_challenge
      const exerciseResults = progress?.exercise_results || {};
      const dailyChallengeMeta = exerciseResults?.__daily_challenge;
      const today = localDateKey();
      const isDailyDoneToday =
        dailyChallengeMeta?.date === today && !!dailyChallengeMeta?.completed;
      const isChestOpenedToday =
        isDailyDoneToday && !!dailyChallengeMeta?.chestOpened;
      const chestRewardToday = isChestOpenedToday
        ? Number(dailyChallengeMeta?.chestReward) || 0
        : 0;

      // Đồng bộ điểm giải đấu tuần từ exercise_results.__league
      const leagueMeta = exerciseResults?.__league;
      const cloudLeagueXp =
        typeof leagueMeta?.userWeeklyXp === "number"
          ? leagueMeta.userWeeklyXp
          : 0;

      // Khôi phục tier giải đấu hiện tại từ bảng leaderboard (tránh reset về bronze khi đổi máy)
      let cloudTier = null;
      try {
        const { data: lbRow } = await supabase
          .from("leaderboard")
          .select("tier")
          .eq("id", childId)
          .single();
        if (lbRow?.tier) cloudTier = lbRow.tier;
      } catch {}

      // Kho cúp Vô Địch: Supabase là NGUỒN THẬT (migration 0022).
      // Chưa chạy migration ⇒ `childProfile.tournament_cups` là `undefined` ⇒ 0-0-0, không lỗi.
      const cloudCups = childProfile?.tournament_cups || {};

      useLeagueStore.setState({
        userWeeklyXp: cloudLeagueXp,
        ...(cloudTier ? { currentTier: cloudTier } : {}),
        cups: {
          gold: Number(cloudCups.gold) || 0,
          silver: Number(cloudCups.silver) || 0,
          bronze: Number(cloudCups.bronze) || 0,
        },
      });

      useProgressStore.setState({
        completedLessons: progress?.completed_lessons || {},
        exerciseResults,
        currentStreak: Number(progress?.current_streak) || 0,
        longestStreak: Number(progress?.longest_streak) || 0,
        lastActiveDate: progress?.last_active_date || null,
        dailyChallengeCompleted: isDailyDoneToday,
        dailyChallengeDate: isDailyDoneToday ? today : null,
        dailyChallengeChestOpened: isChestOpenedToday,
        dailyChallengeChestReward: chestRewardToday,
        mathRaceWins: Number(progress?.math_race_wins) || 0,
        totalGamesPlayed: Number(progress?.total_games_played) || 0,
      });

      // 2b. Tải Sổ tay lỗi sai chưa thuộc từ `child_mistakes` (tránh mất khi đổi thiết bị)
      try {
        const { data: cloudMistakes, error: mistakesErr } = await supabase
          .from("child_mistakes")
          .select("*")
          .eq("child_id", childId)
          .eq("mastered", false)
          .order("next_review_date", { ascending: true });
        if (!mistakesErr && Array.isArray(cloudMistakes)) {
          const unpackVisualDisplay = (raw) => {
            if (!raw) return { visualDisplay: null, dots: null, type: null };
            let parsed = raw;
            if (typeof raw === "string") {
              const trimmed = raw.trim();
              if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
                try {
                  parsed = JSON.parse(trimmed);
                } catch {
                  return { visualDisplay: raw, dots: null, type: null };
                }
              } else {
                return { visualDisplay: raw, dots: null, type: null };
              }
            }
            if (
              parsed &&
              typeof parsed === "object" &&
              parsed.__kind === "dotCards" &&
              parsed.dots
            ) {
              return {
                visualDisplay: null,
                dots: parsed.dots,
                type: "dotCards",
              };
            }
            return { visualDisplay: parsed, dots: null, type: null };
          };

          const mappedMistakes = cloudMistakes.map((row) => {
            const unpacked = unpackVisualDisplay(row.visual_display);
            return {
              id:
                row.id || `mst_cloud_${Math.random().toString(36).slice(2, 8)}`,
              dbId: row.id,
              question: row.question,
              options: row.options || [],
              answer: row.answer,
              hint: row.hint || "Hãy suy nghĩ cẩn thận từng bước nhé!",
              explanation: row.explanation || `Đáp án đúng là: ${row.answer}`,
              visualDisplay: unpacked.visualDisplay,
              dots: unpacked.dots,
              type: unpacked.type,
              grade: row.grade || 1,
              stage: row.stage || 1,
              failedCount: row.failed_count || 1,
              nextReviewDate: row.next_review_date || localDateKey(),
              mastered: !!row.mastered,
            };
          });
          if (mappedMistakes.length > 0) {
            const currentQueue = useProgressStore.getState().mistakesQueue || [];
            // Merge giữ các thuộc tính local (`dots`, `type`, `ref`) nếu trùng dbId
            const localByDbId = new Map(
              currentQueue.filter((m) => m.dbId).map((m) => [m.dbId, m]),
            );
            const cloudDbIds = new Set(mappedMistakes.map((cm) => cm.dbId));
            const mergedActive = mappedMistakes.map((cm) => {
              const local = localByDbId.get(cm.dbId);
              return local
                ? {
                    ...cm,
                    dots: cm.dots ?? local.dots ?? null,
                    type: cm.type ?? local.type ?? null,
                    ref: local.ref ?? null,
                    topic: local.topic ?? null,
                  }
                : cm;
            });
            // Giữ lại các mục đã thuộc (`mastered: true`) đang có ở local thay vì ghi đè xoá mất
            const localMastered = currentQueue.filter(
              (m) => m.mastered && (!m.dbId || !cloudDbIds.has(m.dbId)),
            );
            useProgressStore.setState({
              mistakesQueue: [...mergedActive, ...localMastered],
            });
          }
        }
      } catch (e) {
        console.warn("Lỗi tải child_mistakes:", e?.message);
      }

      // 3. Tải thú cưng
      const { data: pet, error: petErr } = await supabase
        .from("child_pets")
        .select("*")
        .eq("child_id", childId)
        .single();

      if (petErr && petErr.code !== "PGRST116") {
        console.warn("Lỗi đọc child_pets từ Supabase:", petErr);
      } else if (pet && pet.has_pet) {
        const fedTime =
          typeof pet.last_fed_time === "string"
            ? Date.parse(pet.last_fed_time)
            : Number(pet.last_fed_time) || Date.now();
        // Mốc suy giảm độ vui. Cột mới từ migration 0019 -> DB cũ thì lấy "bây giờ".
        const happyTime =
          typeof pet.last_happy_time === "string"
            ? Date.parse(pet.last_happy_time)
            : Number(pet.last_happy_time) || Date.now();

        usePetStore.setState({
          hasPet: true,
          petType: pet.pet_type,
          petName: pet.pet_name,
          unlockedPets: pet.unlocked_pets || ["owl"],
          hunger: pet.hunger,
          happiness: pet.happiness,
          level: pet.level,
          exp: pet.exp,
          expForNextLevel: usePetStore
            .getState()
            .getExpForNextLevel(pet.level || 1),
          inventory: pet.inventory || {},
          unopenedGiftBoxes: pet.unopened_gift_boxes || 0,
          // `stage` cũ (app phiên bản trước ghi "baby"/"teen"/"master") sẽ
          // không khớp id nào ⇒ `getActiveEvolution` tự rơi về theo cấp.
          petEvolution: pet.stage || "auto",
          lastFedTime: fedTime,
          lastHappinessTime: happyTime,
        });

        // Tặng 1 quả táo miễn phí mỗi ngày (reset lúc 0h giờ máy của bé)
        const todayKey = localDateKey();
        if (pet.last_free_food_date !== todayKey) {
          usePetStore.getState().addFood("apple", 1);
          try {
            const { error: updateErr } = await supabase
              .from("child_pets")
              .update({
                last_free_food_date: todayKey,
              })
              .eq("child_id", childId);
            if (updateErr) console.warn("Lỗi lưu táo miễn phí", updateErr);
          } catch (err) {
            console.warn("Lỗi lưu táo miễn phí", err);
          }
        }
      } else {
        usePetStore.setState({
          hasPet: false,
        });
      }

      // 4. Đồng bộ danh sách bảng xếp hạng Đấu Trường từ đám mây (người thật + bot)
      await useLeagueStore.getState().fetchCloudLeaderboard();
    } catch (e) {
      console.error("Lỗi nạp dữ liệu bé từ đám mây:", e);
    }
  },

  /**
   * Lưu ngay lập tức tiến độ học của bé hiện tại lên Supabase
   */
  async saveCurrentProgressToCloud(childId) {
    if (!isSupabaseConfigured() || !supabase || !childId) return;

    if (!isSupabaseConfigured() || !supabase || !childId) return;
    if (failedLoadChildIds.has(childId)) {
      console.warn(
        "Bỏ qua đồng bộ lên Cloud vì lần tải hồ sơ trước bị lỗi:",
        childId,
      );
      return;
    }

    const userState = useUserStore.getState();
    const progressState = useProgressStore.getState();

    try {
      await Promise.all([
        supabase
          .from("child_profiles")
          .update({
            nickname: userState.nickname,
            grade: userState.grade,
            avatar: userState.avatar,
            unlocked_avatars: userState.unlockedAvatars || ["👦", "👧"],
            level: userState.level,
            xp: userState.xp,
            total_xp_for_next_level: userState.totalXpForNextLevel,
            coins: userState.coins,
            updated_at: new Date().toISOString(),
          })
          .eq("id", childId),

        supabase.from("child_progress").upsert({
          child_id: childId,
          current_streak: progressState.currentStreak,
          longest_streak: progressState.longestStreak,
          last_active_date: progressState.lastActiveDate,
          completed_lessons: progressState.completedLessons,
          exercise_results: progressState.exerciseResults,
          math_race_wins: progressState.mathRaceWins,
          total_games_played: progressState.totalGamesPlayed,
          // Báo luôn "máy bé này đang thấy nội dung bản nào, từ nguồn nào".
          // Không thêm request nào: đi nhờ đúng nhịp đồng bộ đang có.
          ...contentReport(),
          updated_at: new Date().toISOString(),
        }),

        // Đồng bộ điểm giải đấu tuần của bé vào bảng leaderboard
        supabase.from("leaderboard").upsert({
          id: childId,
          name: userState.nickname || "Bé Yêu",
          avatar: userState.avatar || "👦",
          grade: userState.grade || 1,
          weekly_xp: useLeagueStore.getState().userWeeklyXp || 0,
          is_bot: false,
          tier: useLeagueStore.getState().currentTier || "bronze",
          updated_at: new Date().toISOString(),
        }),
      ]);
    } catch (e) {
      console.error("Lỗi lưu tiến độ lên Cloud:", e);
    }
  },

  /**
   * Lưu trạng thái thú cưng lên Supabase
   */
  async saveCurrentPetToCloud(childId) {
    if (!isSupabaseConfigured() || !supabase || !childId) return;

    const petState = usePetStore.getState();
    if (!petState.hasPet) return;

    try {
      await upsertPetRow({
        child_id: childId,
        has_pet: true,
        pet_type: petState.petType,
        pet_name: petState.petName,
        unlocked_pets: petState.unlockedPets || ["owl"],
        hunger: petState.hunger,
        happiness: petState.happiness,
        level: petState.level,
        exp: petState.exp,
        inventory: petState.inventory,
        unopened_gift_boxes: petState.unopenedGiftBoxes || 0,
        stage: petState.petEvolution || "auto",
        last_fed_time: new Date(
          petState.lastFedTime || Date.now(),
        ).toISOString(),
        last_happy_time: new Date(
          petState.lastHappinessTime || Date.now(),
        ).toISOString(),
        updated_at: new Date().toISOString(),
      });
    } catch (e) {
      console.error("Lỗi lưu thú cưng lên Cloud:", e);
    }
  },

  /**
   * Lưu kho cúp Vô Địch lên `child_profiles.tournament_cups` (migration `0022`).
   *
   * Chưa chạy migration 0022 thì cột không tồn tại ⇒ Supabase trả lỗi; ở đây chỉ ghi log,
   * cúp vẫn còn trong bộ nhớ của app nên không hỏng gì khác.
   */
  async saveCupsToCloud(childId) {
    if (!isSupabaseConfigured() || !supabase || !childId) return;

    const cups = useLeagueStore.getState().cups || {
      gold: 0,
      silver: 0,
      bronze: 0,
    };

    try {
      const { error } = await supabase
        .from("child_profiles")
        .update({
          tournament_cups: {
            gold: Number(cups.gold) || 0,
            silver: Number(cups.silver) || 0,
            bronze: Number(cups.bronze) || 0,
          },
        })
        .eq("id", childId);

      if (error) {
        console.warn("Lỗi lưu cúp Vô Địch lên Cloud:", error.message);
      }
    } catch (e) {
      console.error("Lỗi lưu cúp Vô Địch lên Cloud:", e);
    }
  },
};

// Khởi tạo tự động lắng nghe thay đổi của các store để đồng bộ thời gian thực lên Cloud
let isListenersAttached = false;
export function setupAutoSync() {
  if (isListenersAttached) return;
  isListenersAttached = true;

  // Khi có thay đổi xu, cấp độ, kinh nghiệm -> Tự động lưu lên Cloud
  useUserStore.subscribe((state, prevState) => {
    if (
      state.coins !== prevState.coins ||
      state.xp !== prevState.xp ||
      state.level !== prevState.level ||
      state.avatar !== prevState.avatar ||
      state.grade !== prevState.grade ||
      state.nickname !== prevState.nickname ||
      state.unlockedAvatars !== prevState.unlockedAvatars
    ) {
      syncService.scheduleCloudSync();
    }
  });

  // Khi có thay đổi bài học hoàn thành, chuỗi ngày streak -> Tự động lưu lên Cloud
  useProgressStore.subscribe((state, prevState) => {
    if (
      state.completedLessons !== prevState.completedLessons ||
      state.currentStreak !== prevState.currentStreak ||
      state.exerciseResults !== prevState.exerciseResults ||
      state.mathRaceWins !== prevState.mathRaceWins ||
      state.totalGamesPlayed !== prevState.totalGamesPlayed
    ) {
      syncService.scheduleCloudSync();
    }
  });

  // Khi có điểm giải đấu tuần thay đổi -> Tự động lưu lên Cloud.
  //
  // Cúp Vô Địch đi CHUNG nhịp này (cùng bảng `child_profiles`) nhưng dùng `scheduleCupSync`
  // để hỏi lại `childId` lúc ghi — cúp được trao đúng lúc app vừa sang tuần mới, khi
  // `activeChild` có thể chưa sẵn sàng.
  useLeagueStore.subscribe((state, prevState) => {
    if (state.userWeeklyXp !== prevState.userWeeklyXp) {
      syncService.scheduleCloudSync();
    }
    if (state.cups !== prevState.cups) {
      scheduleCupSync();
    }
  });

  // Khi thú cưng thay đổi (cho ăn, vuốt ve, lên cấp) -> Tự động lưu lên Cloud.
  //
  // 🔴 Thiếu subscriber này từ đầu: `saveCurrentPetToCloud` đã có sẵn nhưng **không chỗ nào
  // gọi**, nên bé cho thú cưng ăn thì thay đổi chỉ nằm trong máy — đăng nhập ở máy khác là
  // thú cưng cũ.
  //
  // 💡 Dùng nhịp riêng chứ KHÔNG đi nhờ `scheduleCloudSync`: trạng thái thú cưng nằm ở bảng
  // `child_pets`, không nằm trong `child_profiles`/`child_progress` mà nhịp kia ghi — đi nhờ
  // chỉ tốn thêm request mỗi lần cho ăn mà vẫn không lưu được thú cưng.
  usePetStore.subscribe((state, prevState) => {
    if (
      state.hasPet !== prevState.hasPet ||
      state.hunger !== prevState.hunger ||
      state.happiness !== prevState.happiness ||
      state.level !== prevState.level ||
      state.exp !== prevState.exp ||
      state.petName !== prevState.petName ||
      state.petType !== prevState.petType ||
      state.unlockedPets !== prevState.unlockedPets ||
      state.unopenedGiftBoxes !== prevState.unopenedGiftBoxes ||
      state.petEvolution !== prevState.petEvolution ||
      state.lastFedTime !== prevState.lastFedTime ||
      state.lastHappinessTime !== prevState.lastHappinessTime ||
      state.inventory !== prevState.inventory
    ) {
      schedulePetSync();
    }
  });
}

export default syncService;
