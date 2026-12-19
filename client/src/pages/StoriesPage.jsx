import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Volume2, CheckCircle2, XCircle, RotateCcw, Coins, Star } from "lucide-react";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import MATH_STORIES from "../data/storyData";
import useUserStore from "../store/useUserStore";
import useProgressStore from "../store/useProgressStore";
import useAuthStore from "../store/useAuthStore";
import GuestFeatureLock from "../components/auth/GuestFeatureLock";
import soundManager from "../utils/soundManager";
import speechHelper from "../utils/speechHelper";
import fireConfetti from "../utils/confettiHelper";
import { getReward } from "../services/rewardService";
import "./StoriesPage.css";

export default function StoriesPage() {
  const { isGuest } = useAuthStore();
  const { grantReward } = useUserStore();
  const { updateStreak, progressQuest } = useProgressStore();

  const [activeStory, setActiveStory] = useState(null);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [filterGrade, setFilterGrade] = useState("all");

  useEffect(() => {
    return () => {
      speechHelper.stop();
    };
  }, []);

  if (isGuest) {
    return (
      <GuestFeatureLock
        icon="📖"
        badgeText="TRUYỆN TOÁN TƯƠNG TÁC"
        title="Truyện Toán Tương Tác Dành Riêng Cho Thành Viên"
        subtitle="Đăng nhập tài khoản để cùng bé bước vào những chuyến phiêu lưu toán học kỳ thú, đọc truyện tương tác có giọng đọc AI và giải đố nhận quà!"
        benefits={[
          {
            icon: "📚",
            title: "Kho Truyện Tranh Toán Kỳ Thú",
            desc: "Cốt truyện phiêu lưu lôi cuốn, hình ảnh minh họa sinh động đầy sắc màu.",
          },
          {
            icon: "🎙️",
            title: "Giọng Đọc Trợ Lý AI Truyền Cảm",
            desc: "Tự động phát âm từng đoạn truyện giúp bé luyện nghe và theo dõi mạch truyện dễ dàng.",
          },
          {
            icon: "🧩",
            title: "Câu Đố Tương Tác Giữa Giờ",
            desc: "Vừa đọc vừa giải đố thông minh để giải cứu các nhân vật bạn đồng hành.",
          },
          {
            icon: "🏅",
            title: "Huy Hiệu Thám Hiểm Tri Thức",
            desc: "Tích lũy kinh nghiệm, mở khóa các bộ sưu tập huy hiệu thám hiểm độc quyền.",
          },
        ]}
      />
    );
  }

  // Start reading story
  const handleSelectStory = (story) => {
    speechHelper.stop();
    setIsSpeaking(false);
    setActiveStory(story);
    setSceneIndex(0);
    setWrongAnswers([]);
    setIsAnswered(false);
    setIsCorrect(false);
    setIsFinished(false);
    soundManager.playClick();
  };

  // Handle question answer
  const handleAnswer = (option, currentScene) => {
    if (document.activeElement?.blur) document.activeElement.blur();
    if (isCorrect || wrongAnswers.includes(option)) return;
    setIsAnswered(true);

    const correct = option === currentScene.question.answer;
    setIsCorrect(correct);

    if (correct) {
      soundManager.playCorrect();
      fireConfetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      setWrongAnswers((prev) =>
        prev.includes(option) ? prev : [...prev, option],
      );
      soundManager.playWrong();
    }
  };

  // Next scene
  const handleNextScene = () => {
    if (isFinished) return;
    if (document.activeElement?.blur) document.activeElement.blur();
    soundManager.playClick();
    speechHelper.stop();
    setIsSpeaking(false);

    if (sceneIndex + 1 >= activeStory.scenes.length) {
      // Completed story
      setIsFinished(true);
      grantReward(`story.${activeStory.id}`);
      updateStreak();
      progressQuest("quest_lesson", 1);
      soundManager.playFanfare();
      fireConfetti({ particleCount: 120, spread: 90, origin: { y: 0.6 } });
    } else {
      setSceneIndex((prev) => prev + 1);
      setWrongAnswers([]);
      setIsAnswered(false);
      setIsCorrect(false);
    }
  };

  // Read dialogue aloud
  const handleSpeakDialogue = (text) => {
    if (isSpeaking) {
      speechHelper.stop();
      setIsSpeaking(false);
      return;
    }
    speechHelper.speak(
      text,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
    );
  };

  // Active Story Player
  if (activeStory) {
    const scenes = activeStory.scenes;
    const currentScene = scenes[sceneIndex];
    const hasQuestion = Boolean(currentScene?.question);
    const canProceed = !hasQuestion || (isAnswered && isCorrect);

    if (isFinished) {
      return (
        <div className="story-player-page">
          <motion.div
            className="story-completion-card"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <span className="story-finish-icon">🏆</span>
            <h1>Chúc Mừng Bé Đã Hoàn Thành!</h1>
            <p className="story-finish-subtitle">
              Bé đã cùng các bạn muông thú hoàn thành xuất sắc câu chuyện{" "}
              <strong>"{activeStory.title}"</strong>!
            </p>

            <div className="story-reward-badge-box">
              <div className="reward-pill">
                <Coins size={20} className="reward-icon-gold" />
                <span className="number">
                  +{getReward(`story.${activeStory.id}`).coins} Xu
                </span>
              </div>
              <div className="reward-pill">
                <Star size={20} className="reward-icon-blue" />
                <span className="number">
                  +{getReward(`story.${activeStory.id}`).xp} XP
                </span>
              </div>
            </div>

            <div className="finish-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleSelectStory(activeStory)}
              >
                <RotateCcw size={18} /> Đọc lại câu chuyện
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => {
                  setActiveStory(null);
                  soundManager.playClick();
                }}
              >
                ← Chọn truyện khác
              </Button>
            </div>
          </motion.div>
        </div>
      );
    }

    return (
      <div className="story-player-page">
        {/* Navigation Bar */}
        <div className="story-nav-header">
          <button
            className="story-back-btn"
            onClick={() => {
              speechHelper.stop();
              setActiveStory(null);
              soundManager.playClick();
            }}
          >
            <ArrowLeft size={18} />
            <span>Thoát truyện</span>
          </button>

          <div className="story-progress-wrap">
            <span className="scene-counter number">
              Trang {sceneIndex + 1} / {scenes.length}
            </span>
            <ProgressBar
              value={sceneIndex + 1}
              max={scenes.length}
              variant="gradient"
              size="sm"
            />
          </div>
        </div>

        {/* Scene Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={sceneIndex}
            className="scene-main-card"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {/* Character & Background Atmosphere */}
            <div className="scene-visual-stage">
              <span className="scene-bg-emoji">{currentScene.background}</span>
              <motion.div
                className="scene-char-avatar"
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="char-emoji">{currentScene.character}</span>
                <span className="char-name-tag">
                  {currentScene.characterName}
                </span>
              </motion.div>
            </div>

            {/* Dialogue Bubble */}
            <div className="scene-dialogue-box">
              <p className="scene-dialogue-text">{currentScene.dialogue}</p>

              <button
                className={`scene-speak-btn ${isSpeaking ? "is-speaking" : ""}`}
                onClick={() => handleSpeakDialogue(currentScene.dialogue)}
                title="Nghe kể chuyện bằng giọng nói"
              >
                <Volume2 size={20} />
                <span>{isSpeaking ? "Đang đọc..." : "Nghe đọc"}</span>
              </button>
            </div>

            {/* Math Puzzle (if present) */}
            {hasQuestion && (
              <div className="scene-question-box">
                <h3 className="scene-question-prompt">
                  🤔 {currentScene.question.prompt}
                </h3>

                <div className="scene-options-grid">
                  {currentScene.question.options.map((option, idx) => {
                    const isPickedWrong = wrongAnswers.includes(option);
                    let optCls = "scene-opt-btn";
                    if (isCorrect && option === currentScene.question.answer) {
                      optCls += " is-correct";
                    } else if (isPickedWrong) {
                      optCls += " is-wrong";
                    }

                    return (
                      <button
                        key={idx}
                        className={optCls}
                        onClick={() => handleAnswer(option, currentScene)}
                        disabled={isCorrect || isPickedWrong}
                      >
                        <span className="number">{option}</span>
                        {isCorrect &&
                          option === currentScene.question.answer && (
                            <CheckCircle2
                              size={22}
                              className="feedback-badge green"
                            />
                          )}
                        {isPickedWrong && (
                          <XCircle size={22} className="feedback-badge red" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Puzzle Feedback */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      className={`puzzle-feedback-banner ${isCorrect ? "correct" : "wrong"}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {isCorrect ? (
                        <span>{currentScene.question.successMessage}</span>
                      ) : (
                        <span>
                          💡 Gợi ý: {currentScene.question.hint} (Hãy bấm lại
                          đáp án đúng nhé!)
                        </span>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="scene-footer-actions">
              {sceneIndex > 0 ? (
                <Button
                  variant="outline"
                  size="lg"
                  icon={<ArrowLeft size={20} strokeWidth={2.5} />}
                  onClick={() => {
                    speechHelper.stop();
                    setIsSpeaking(false);
                    setSceneIndex((prev) => prev - 1);
                    setWrongAnswers([]);
                    setIsAnswered(false);
                    setIsCorrect(false);
                  }}
                >
                  Trang trước
                </Button>
              ) : (
                <div />
              )}

              <Button
                variant={canProceed ? "primary" : "disabled"}
                size="lg"
                iconRight={
                  sceneIndex + 1 < scenes.length ? (
                    <ArrowRight size={20} strokeWidth={2.5} />
                  ) : undefined
                }
                onClick={handleNextScene}
                disabled={!canProceed}
                glow={canProceed}
              >
                {sceneIndex + 1 === scenes.length
                  ? "🎉 Kết Thúc Truyện"
                  : "Tiếp theo"}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  const filteredStories = MATH_STORIES.filter((s) => {
    if (filterGrade === "all") return true;
    if (s.gradeLevel === Number(filterGrade)) return true;
    if (s.ageRange && s.ageRange.includes(`Lớp ${filterGrade}`)) return true;
    return false;
  });

  // Storybook Catalog Screen
  return (
    <div className="stories-catalog-page">
      <div className="stories-header">
        <div className="stories-title-wrap">
          <h1>📖 Xứ Sở Truyện Tranh Toán Học</h1>
          <p>
            Khám phá 8 chuyến phiêu lưu kỳ thú từ Lớp 1 đến Lớp 5, giải đố tương
            tác và nhận vô vàn xu vàng cùng các bạn thú đáng yêu!
          </p>
        </div>

        {/* Grade Filter Tabs */}
        <div className="story-grade-filter-tabs">
          {[
            { id: "all", label: "Tất cả" },
            { id: 1, label: "Lớp 1" },
            { id: 2, label: "Lớp 2" },
            { id: 3, label: "Lớp 3" },
            { id: 4, label: "Lớp 4" },
            { id: 5, label: "Lớp 5" },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`story-grade-tab-btn ${filterGrade === tab.id ? "active" : ""}`}
              onClick={() => {
                soundManager.playClick();
                setFilterGrade(tab.id);
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stories Grid */}
      <div className="stories-grid">
        {filteredStories.map((story) => (
          <motion.div
            key={story.id}
            className="story-card"
            style={{ "--story-cover": story.coverGradient }}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.08)" }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectStory(story)}
          >
            <div className="story-cover-banner">
              <span className="story-hero-emoji">{story.icon}</span>
              <span className="story-grade-tag">{story.ageRange}</span>
            </div>

            <div className="story-body">
              <span className="story-topic-pill">{story.topic}</span>
              <h2 className="story-title">{story.title}</h2>
              <p className="story-description">{story.description}</p>

              <div className="story-meta-row">
                {(() => {
                  const rw = getReward(`story.${story.id}`);
                  return (
                    <div className="story-reward-wrap">
                      <span className="reward-tag number">
                        🪙 +{rw.coins} Xu
                      </span>
                      <span className="reward-tag number">
                        ⭐ +{rw.xp} XP
                      </span>
                    </div>
                  );
                })()}

                <Button variant="primary" size="sm">
                  Đọc Truyện →
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
