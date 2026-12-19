import { describe, expect, it } from "vitest";
import { grade1Data } from "../data/grade1Data.js";

describe("g1-c1-l4: Tranh cảnh và câu đố trực quan", () => {
  const g1c1 = grade1Data.chapters.find((c) => c.id === "g1-c1");
  const lesson = g1c1.lessons.find((l) => l.id === "g1-c1-l4");

  it("bài học g1-c1-l4 tồn tại và đủ 18 slides theo lộ trình sư phạm gọn gàng, không dư thừa", () => {
    expect(lesson).toBeDefined();
    expect(lesson.slides.length).toBe(18);
  });

  it("các slide 2 đến 6 là từng slide riêng biệt to rõ cho từng số 6, 7, 8, 9, 10 (tenFrameNumber)", () => {
    const expected = [
      { idx: 1, n: 6, word: "sáu" },
      { idx: 2, n: 7, word: "bảy" },
      { idx: 3, n: 8, word: "tám" },
      { idx: 4, n: 9, word: "chín" },
      { idx: 5, n: 10, word: "mười" },
    ];

    expected.forEach(({ idx, n, word }) => {
      const slide = lesson.slides[idx];
      expect(slide.type).toBe("visual");
      expect(slide.content.numberScene.mode).toBe("tenFrameNumber");
      expect(slide.content.numberScene.n).toBe(n);
      expect(slide.content.numberScene.word).toBe(word);
    });
  });

  it("slide 7 hiển thị bậc thang số 1 đến 10 (numberStairs)", () => {
    const slide7 = lesson.slides[6];
    expect(slide7.type).toBe("visual");
    expect(slide7.content.numberScene.mode).toBe("numberStairs");
  });

  it("slide 8 có thử tài đếm tiếp bàn tay (countingBridge)", () => {
    const slide8 = lesson.slides[7];
    expect(slide8.type).toBe("quiz");
    expect(slide8.content.question).toContain("giơ thêm 2 ngón");
    expect(slide8.content.numberScene.mode).toBe("countingBridge");
    expect(slide8.content.answer).toBe(7);
  });

  it("slide 9 (tranh nông trại) có đầy đủ legend, answers và options để điền số", () => {
    const slide9 = lesson.slides[8];
    expect(slide9.type).toBe("visual");
    expect(slide9.content.text).toBe("Đếm trong tranh nông trại");

    const ns = slide9.content.numberScene;
    expect(ns.mode).toBe("sceneCount");
    expect(ns.kind).toBe("farm");
    expect(ns.legend).toHaveLength(6);
    expect(ns.legend.map((l) => l.emoji)).toEqual(["🐄", "🐔", "🌻", "☁️", "☀️", "🐟"]);
    expect(ns.answers).toEqual([2, 4, 5, 3, 1, 6]);
    expect(ns.options).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("slide 11 (câu hỏi về bò) có hình tranh nông trại để bé đếm trực tiếp", () => {
    const slide11 = lesson.slides[10];
    expect(slide11.type).toBe("quiz");
    expect(slide11.content.question).toContain("mấy con bò");
    expect(slide11.content.numberScene).toBeDefined();
    expect(slide11.content.numberScene.mode).toBe("sceneCount");
    expect(slide11.content.numberScene.kind).toBe("farm");
    expect(slide11.content.answer).toBe(2);
  });

  it("slide 12 (câu hỏi về hoa hướng dương) có hình tranh nông trại để bé đếm trực tiếp", () => {
    const slide12 = lesson.slides[11];
    expect(slide12.type).toBe("quiz");
    expect(slide12.content.question).toContain("mấy bông hoa hướng dương");
    expect(slide12.content.numberScene).toBeDefined();
    expect(slide12.content.numberScene.mode).toBe("sceneCount");
    expect(slide12.content.numberScene.kind).toBe("farm");
    expect(slide12.content.answer).toBe(5);
  });

  it("slide 13 (câu hỏi về chân côn trùng) có hình các con vật trực quan và không bị lặp slide dư", () => {
    const slide13 = lesson.slides[12];
    expect(slide13.type).toBe("quiz");
    expect(slide13.content.question).toContain("mấy con vật có 6 chân");
    expect(slide13.content.numberScene).toBeDefined();
    expect(slide13.content.numberScene.mode).toBe("countFiltered");
    expect(slide13.content.numberScene.kind).toBe("legs");
    expect(slide13.content.answer).toBe(4);
  });

  it("slide 16 (ao) có legend và answers, slide 17 (câu hỏi vịt) có hình ao", () => {
    const slide16 = lesson.slides[15];
    expect(slide16.type).toBe("visual");
    expect(slide16.content.numberScene.answers).toEqual([4, 3, 5, 2, 6]);

    const slide17 = lesson.slides[16];
    expect(slide17.type).toBe("quiz");
    expect(slide17.content.question).toContain("mấy con vịt");
    expect(slide17.content.numberScene.kind).toBe("pond");
    expect(slide17.content.answer).toBe(5);
  });
});
