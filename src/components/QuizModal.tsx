/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Sparkles, Smile, MessageCircle, ArrowLeft, ArrowRight, X } from "lucide-react";
import { Lesson, Question } from "../types";
import { sound } from "../utils/sound";

interface QuizModalProps {
  lesson: Lesson;
  lessonIndex: number;
  onClose: () => void;
  onFinishLesson: (lessonIndex: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  lesson,
  lessonIndex,
  onClose,
  onFinishLesson,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [revealedCorrect, setRevealedCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const currentQuestion: Question = lesson.questions[currentIdx];

  // Shuffle options whenever the question changes
  useEffect(() => {
    if (currentQuestion) {
      const options = [...currentQuestion.options];
      // Shuffle the options to make it replayable and interactive
      options.sort(() => Math.random() - 0.5);
      setShuffledOptions(options);
      setSelectedOpt(null);
      setRevealedCorrect(false);
      setShowHint(false);
    }
  }, [currentIdx, lessonIndex]);

  const handleOptionClick = (option: string) => {
    if (selectedOpt !== null || isAnimating) return; // Prevent multiple clicks
    setSelectedOpt(option);

    if (option === currentQuestion.a) {
      sound.playCorrect();
      setRevealedCorrect(true);
      setIsAnimating(true);
      // Wait and proceed to next question
      setTimeout(() => {
        setIsAnimating(false);
        if (currentIdx + 1 < lesson.questions.length) {
          setCurrentIdx(prev => prev + 1);
        } else {
          // Finished all questions in lesson! Celebrate!
          sound.playVictory();
          setIsFinished(true);
        }
      }, 1500);
    } else {
      sound.playWrong();
      setRevealedCorrect(true); // Highlight correct one so they see the result
      setShowHint(true); // Provide the cute bubble tip
    }
  };

  const handleRetryQuestion = () => {
    sound.playClick();
    setSelectedOpt(null);
    setRevealedCorrect(false);
    setShowHint(false);
  };

  const handleCompleteLessonBtn = () => {
    sound.playClick();
    onFinishLesson(lessonIndex);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="quiz-card"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-black/45 backdrop-blur-md rounded-[2.5rem] max-w-2xl w-full border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden relative text-center text-white"
          >
            {/* Top header strip */}
            <div className={`bg-gradient-to-r ${lesson.color} p-5 text-white flex items-center justify-between border-b border-white/10`}>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-white animate-pulse" />
                <span className="font-black text-lg md:text-xl font-display">{lesson.title}</span>
              </div>
              <button
                onClick={() => {
                  sound.playClick();
                  onClose();
                }}
                className="p-1.5 hover:bg-white/20 rounded-full transition-all cursor-pointer"
              >
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Inner Content */}
            <div className="p-6 md:p-8 space-y-6">
              
              {/* Row of interactive beads (Question progress bar for children) */}
              <div className="flex justify-center items-center gap-1.5 md:gap-2">
                {lesson.questions.map((_, qIdx) => {
                  const isDone = qIdx < currentIdx;
                  const isCurrent = qIdx === currentIdx;
                  return (
                    <div
                      key={qIdx}
                      className={`h-4 rounded-full transition-all duration-300 ${
                        isDone
                          ? "bg-green-500 w-8 md:w-10 shadow-sm"
                          : isCurrent
                          ? "bg-yellow-400 w-12 md:w-14 animate-pulse ring-4 ring-yellow-400/20"
                          : "bg-white/10 w-4"
                      }`}
                    />
                  );
                })}
              </div>

              {/* Progress counter text */}
              <p className="text-xs md:text-sm text-green-300 font-extrabold">
                السؤال {currentIdx + 1} من أصل {lesson.questions.length}
              </p>

              {/* Question Text Box with responsive animation */}
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/5 rounded-2xl p-4 md:p-6 border border-white/10"
              >
                <p className="text-lg md:text-2xl font-black text-white leading-relaxed font-display text-center">
                  {currentQuestion.q}
                </p>
              </motion.div>

              {/* Options grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {shuffledOptions.map((opt, oIdx) => {
                  const isSelected = selectedOpt === opt;
                  const isCorrect = opt === currentQuestion.a;
                  const hasAnswered = selectedOpt !== null;

                  let optClass = "border-white/10 bg-white/5 hover:bg-white/10 text-white";
                  if (hasAnswered) {
                    if (isCorrect) {
                      optClass = "bg-green-600 text-white border-green-400 shadow-[0_0_20px_rgba(34,197,94,0.5)] scale-[1.02]";
                    } else if (isSelected) {
                      optClass = "bg-red-650 text-white border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-shake";
                    } else {
                      optClass = "bg-white/5 text-slate-500 border-white/5 opacity-40 pointer-events-none";
                    }
                  }

                  return (
                    <motion.button
                      key={oIdx}
                      disabled={hasAnswered}
                      onClick={() => handleOptionClick(opt)}
                      whileHover={!hasAnswered ? { scale: 1.02 } : {}}
                      whileTap={!hasAnswered ? { scale: 0.98 } : {}}
                      className={`text-right px-4.5 py-4 rounded-2xl border-2 text-base md:text-lg font-bold shadow-sm transition-all focus:outline-none cursor-pointer flex items-center justify-between ${optClass}`}
                    >
                      <span>{opt}</span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Helper explanation bubble / mascot feedback */}
              <AnimatePresence>
                {showHint && selectedOpt !== currentQuestion.a && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="bg-yellow-500/10 border border-yellow-400/20 rounded-2xl p-4 flex gap-3 text-right"
                  >
                    <div className="text-3xl shrink-0 floating-element">💡</div>
                    <div className="space-y-2">
                      <p className="text-sm font-black text-yellow-400">تلميحة من المستشار نور:</p>
                      <p className="text-xs md:text-sm text-yellow-101/90 font-bold leading-normal">
                        {currentQuestion.hint || "ركز يا بطل! اقرأ السؤال بهدوء، وأعد القراءة من جديد لتكتشف الإجابة الراجحة."}
                      </p>
                      <button
                        onClick={handleRetryQuestion}
                        className="mt-2 px-4 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl text-xs font-black shadow-md cursor-pointer transition-all border-b-3 border-yellow-700"
                      >
                        أريد المحاولة مرة أخرى! 🔄
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          /* Level Complete Reward Card/Screen */
          <motion.div
            key="victory-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-black/45 backdrop-blur-md rounded-[2.5rem] max-w-md w-full border border-yellow-500/30 p-8 shadow-[0_0_40px_rgba(0,0,0,0.6)] text-center relative overflow-hidden text-white"
          >
            {/* Sparkle background elements */}
            <div className="absolute top-4 left-4 text-3xl animate-pulse">✨</div>
            <div className="absolute bottom-6 right-6 text-3xl animate-bounce">🎈</div>

            <motion.div
              initial={{ rotate: -15, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
              className="text-7xl mb-4 pulsing-star"
            >
              👑
            </motion.div>

            <h3 className="text-3xl font-extrabold text-yellow-400 mb-2 font-display">
              عمل من ربوع الإيمان! 🎉
            </h3>
            <p className="text-slate-200 font-bold text-lg mb-6">
              لقد تغلّبت على أسئلة محطة <span className="text-green-300 font-black">"{lesson.title}"</span> وحفظت معلوماتها القيّمة!
            </p>

            {/* Reward Badges info box */}
            <div className="bg-white/5 rounded-2xl p-5 border border-yellow-500/20 mb-6 space-y-2">
              <span className="text-sm font-black text-yellow-400 tracking-wide uppercase block">
                حصلت على جائزة الإنجاز:
              </span>
              <p className="text-xl md:text-2xl font-black text-yellow-200">
                {lesson.badgeName}
              </p>
              <div className="flex justify-center gap-1 text-2xl text-yellow-500 font-semibold mt-1">
                ⭐⭐⭐
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCompleteLessonBtn}
              className="w-full py-4 bg-gradient-to-t from-yellow-600 to-yellow-400 text-black font-black text-xl rounded-2xl shadow-[0_4px_15px_rgba(250,204,21,0.3)] hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2 border border-yellow-300/20"
            >
              <span>أضف النجمة لملتقى النجوم 🌟</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
