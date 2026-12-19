import { describe, it, expect, beforeEach } from "vitest";
import speechHelper from "../utils/speechHelper.js";
import useProgressStore from "../store/useProgressStore.js";

describe("speechHelper.prepareMathText — đơn vị Unicode ²/³, toán tử và số lớn", () => {
  it("đọc đúng đơn vị diện tích và thể tích dùng ký tự Unicode ² / ³ (không bị nhân đôi 'métét')", () => {
    expect(speechHelper.prepareMathText("5 cm²")).toBe("5 xăng-ti-mét vuông");
    expect(speechHelper.prepareMathText("5 dm²")).toBe("5 đề-xi-mét vuông");
    expect(speechHelper.prepareMathText("2 km²")).toBe("2 ki-lô-mét vuông");
    expect(speechHelper.prepareMathText("5 m²")).toBe("5 mét vuông");
    expect(speechHelper.prepareMathText("5 m³")).toBe("5 mét khối");
    expect(speechHelper.prepareMathText("1 hm²")).toBe("1 héc-tô-mét vuông");
    expect(speechHelper.prepareMathText("10 dam²")).toBe("10 đề-ca-mét vuông");
  });

  it("giữ nguyên khả năng đọc bản ASCII m2/dm2/dm3", () => {
    expect(speechHelper.prepareMathText("5 dm2")).toBe("5 đề-xi-mét vuông");
    expect(speechHelper.prepareMathText("3 dm3")).toBe("3 đề-xi-mét khối");
  });

  it("không làm hỏng từ tiếng Việt bắt đầu bằng m/l/g sau số", () => {
    expect(speechHelper.prepareMathText("5 mét khối")).toBe("5 mét khối");
    expect(speechHelper.prepareMathText("3 lít nước")).toBe("3 lít nước");
  });

  it("đọc đúng dấu trừ Unicode −, phép tính liên tiếp, ≈, ≤, và số 12.500", () => {
    expect(speechHelper.prepareMathText("10 − 6 = 4")).toBe(
      "10 trừ 6 bằng 4",
    );
    expect(speechHelper.prepareMathText("24 : 4 : 2")).toBe("24 chia 4 chia 2");
    expect(speechHelper.prepareMathText("a ≈ 3,14")).toBe("a xấp xỉ 3,14");
    expect(speechHelper.prepareMathText("x ≤ 5")).toBe("x bé hơn hoặc bằng 5");
    expect(speechHelper.splitSentences("Có 12.500 học sinh. Rất đông!")).toEqual(
      ["Có 12.500 học sinh.", "Rất đông!"],
    );
  });
});

describe("useProgressStore — dedup recordMistake & rương thử thách ngày", () => {
  beforeEach(() => {
    useProgressStore.getState().resetProgress();
  });

  it("KHÔNG gộp 2 câu khác nhau dùng chung ref template tmpl:*", () => {
    const ghiLoi = useProgressStore.getState().recordMistake;
    ghiLoi({
      ref: "tmpl:g1_add_10",
      question: "2 + 3 = ?",
      options: [4, 5, 6, 7],
      answer: 5,
      grade: 1,
    });
    ghiLoi({
      ref: "tmpl:g1_add_10",
      question: "4 + 5 = ?",
      options: [8, 9, 10, 11],
      answer: 9,
      grade: 1,
    });

    const queue = useProgressStore.getState().mistakesQueue;
    expect(queue).toHaveLength(2);
    expect(queue.map((m) => m.question).sort()).toEqual([
      "2 + 3 = ?",
      "4 + 5 = ?",
    ]);
  });

  it("gộp câu trùng có visualDisplay là object (không so theo tham chiếu)", () => {
    const ghiLoi = useProgressStore.getState().recordMistake;
    ghiLoi({
      ref: "tmpl:g1_dot_cards",
      question: "Đếm số chấm:",
      options: [">", "<", "="],
      answer: ">",
      visualDisplay: { left: 5, right: 3 },
      dots: { left: 5, right: 3 },
      type: "dotCards",
      grade: 1,
    });
    ghiLoi({
      ref: "tmpl:g1_dot_cards",
      question: "Đếm số chấm:",
      options: [">", "<", "="],
      answer: ">",
      visualDisplay: { right: 3, left: 5 },
      dots: { right: 3, left: 5 },
      type: "dotCards",
      grade: 1,
    });

    const queue = useProgressStore.getState().mistakesQueue;
    expect(queue).toHaveLength(1);
    expect(queue[0].failedCount).toBe(2);
  });

  it("gộp câu sai trùng slide bài học cố định (ref lesson:*)", () => {
    const ghiLoi = useProgressStore.getState().recordMistake;
    ghiLoi({
      ref: "lesson:g1-c1-l1:3",
      question: "Số nào lớn hơn?",
      options: [2, 5],
      answer: 5,
      grade: 1,
    });
    ghiLoi({
      ref: "lesson:g1-c1-l1:3",
      question: "Số nào lớn hơn?",
      options: [2, 5],
      answer: 5,
      grade: 1,
    });

    const queue = useProgressStore.getState().mistakesQueue;
    expect(queue).toHaveLength(1);
    expect(queue[0].failedCount).toBe(2);
  });

  it("completeDailyChallenge KHÔNG tự đánh dấu đã mở rương", () => {
    useProgressStore.getState().completeDailyChallenge();
    expect(useProgressStore.getState().isDailyChallengeCompleted()).toBe(true);
    expect(useProgressStore.getState().isDailyChallengeChestOpened()).toBe(
      false,
    );
    expect(useProgressStore.getState().getDailyChallengeChestReward()).toBe(0);

    useProgressStore.getState().markDailyChallengeChestOpened(45);
    expect(useProgressStore.getState().isDailyChallengeChestOpened()).toBe(
      true,
    );
    expect(useProgressStore.getState().getDailyChallengeChestReward()).toBe(45);
  });
});
