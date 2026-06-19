/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { BookOpen, Moon, Sparkles, Heart, Users, Compass, Lock, CheckCircle2, Volume2, VolumeX, RefreshCw, Award } from "lucide-react";
import { Lesson, UserProfile, SoundSettings } from "../types";
import { sound } from "../utils/sound";

interface TreeBoardProps {
  lessons: Lesson[];
  profile: UserProfile;
  soundSettings: SoundSettings;
  onSelectLesson: (index: number) => void;
  onToggleMute: () => void;
  onReset: () => void;
  onShowCertificate: () => void;
}

const iconMap = {
  quran: BookOpen,
  moon: Moon,
  belief: Sparkles,
  prophet: Heart,
  rights: Users,
  story: Compass,
};

// Coordinates of 8 nodes on stylized tree for high-fidelity visual alignment
// percentage based values for beautiful responsiveness
const treePositions = [
  { left: "15%", top: "75%" }, // 0. سورة الملك
  { left: "55%", top: "68%" }, // 1. القرآن وسور أخرى
  { left: "20%", top: "52%" }, // 2. العقيدة والغيب
  { left: "60%", top: "45%" }, // 3. القضاء والدين
  { left: "15%", top: "30%" }, // 4. الاقتداء والسيرة
  { left: "58%", top: "25%" }, // 5. قصص الأنبياء
  { left: "22%", top: "10%" }, // 6. الاستجابة والصيام
  { left: "52%", top: "5%" },  // 7. القرآن والحقوق
];

export const TreeBoard: React.FC<TreeBoardProps> = ({
  lessons,
  profile,
  soundSettings,
  onSelectLesson,
  onToggleMute,
  onReset,
  onShowCertificate,
}) => {
  const currentLevel = profile.completedLessons.length;
  const isFinishedAll = profile.completedLessons.length === lessons.length;

  const handleNodeClick = (index: number, isLocked: boolean) => {
    if (isLocked) {
      sound.playWrong();
      return;
    }
    sound.playClick();
    onSelectLesson(index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-12 select-none">
      
      {/* Header Panel with Character Mascot & Score info */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-black/30 backdrop-blur-md rounded-3xl p-5 border border-white/10 shadow-[0_4px_25px_rgba(0,0,0,0.4)] flex flex-col md:flex-row items-center justify-between gap-4 mb-8 mt-4 relative overflow-hidden"
      >
        <div className="flex items-center gap-4 text-right">
          <div className="w-20 h-20 bg-gradient-to-tr from-[#2e7d32] to-[#4caf50] rounded-full flex items-center justify-center border-4 border-green-300/40 shadow-[0_0_15px_rgba(46,125,50,0.6)] text-4xl floating-element shrink-0">
            {profile.avatar === "bird" ? "🐦" : profile.avatar === "lantern" ? "💡" : profile.avatar === "cloud" ? "☁️" : "🌱"}
          </div>
          <div>
            <h1 className="text-2xl font-black text-white font-display">
              بطلنا الصاعد: {profile.name} 👋
            </h1>
            <p className="text-green-400 font-bold text-sm md:text-base mt-1">
              {isFinishedAll 
                ? "🏆 ماشاء الله! لقد أكملت كل المحطات بنجاح تام!" 
                : `المرحلة الحالية: ${currentLevel + 1} من ${lessons.length} • غامر من أجل صعود الشجرة!`}
            </p>
          </div>
        </div>

        {/* Action and Metrics and Mappings */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          
          {/* Stars Counter */}
          <div className="bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl flex items-center gap-3">
            <span className="text-yellow-400 text-2xl pulsing-star">⭐</span>
            <div className="flex flex-col text-right">
              <span className="text-lg font-extrabold text-white leading-none">{profile.stars}</span>
              <span className="text-[10px] text-green-400 opacity-80 uppercase font-black">النجوم</span>
            </div>
          </div>

          {/* Certificate Generation button */}
          {profile.completedLessons.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                sound.playClick();
                onShowCertificate();
              }}
              className="flex items-center gap-2 bg-gradient-to-t from-[#1b5e20] to-[#4caf50] hover:scale-105 text-white font-extrabold text-sm px-4 py-2.5 rounded-2xl shadow-[0_4px_15px_rgba(76,175,80,0.3)] cursor-pointer transition-all border border-green-400/20"
            >
              <Award className="w-5 h-5" />
              <span>شهادتك 📜</span>
            </motion.button>
          )}

          {/* Mute toggle */}
          <button
            onClick={onToggleMute}
            className="p-3 bg-white/5 hover:bg-white/10 text-green-400 rounded-2xl border border-white/10 shadow-sm transition-all cursor-pointer"
            title={soundSettings.muted ? "تشغيل الصوت" : "كتم الصوت"}
          >
            {soundSettings.muted ? <VolumeX className="w-6 h-6 animate-pulse" /> : <Volume2 className="w-6 h-6" />}
          </button>
        </div>
      </motion.div>

      {/* Main Interactive Tree Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Companion Mascot Box (Nour) on side */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="lg:col-span-1 bg-black/45 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-lg text-center relative flex flex-col items-center text-white"
        >
          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-3xl shadow-inner mb-3">
            🧠
          </div>
          <h3 className="text-lg font-black text-green-300 mb-1">المستشار نور 🌱</h3>
          
          <div className="bg-white/5 text-slate-200 rounded-xl p-3 text-sm font-bold leading-relaxed mb-4 text-right border border-white/5">
            {isFinishedAll 
              ? "مبارك يا بطل! لقد تعلمت وقرأت وعملت بالخيرات! حمّل شهادتك الآن وافتخر بنجاحك!" 
              : `أهلاً بك يا ${profile.name}! لتتسلق بنجاح، اضغط على التفاحة المضيئة، وأجب عن جميع أسئلتها بشكل صحيح لكسب النجمة وتثبيت الفائدة!`}
          </div>

          <div className="w-full h-px bg-white/10 my-2" />

          {/* Progress Indicators */}
          <div className="w-full text-right space-y-2 mt-2">
            <h4 className="text-xs font-black text-green-400 uppercase tracking-widest">
              مجموع الدروس المنجزة:
            </h4>
            <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden border border-white/10 p-0.5">
              <motion.div 
                className="bg-gradient-to-r from-green-500 to-green-300 h-full rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                animate={{ width: `${(profile.completedLessons.length / lessons.length) * 100}%` }}
              />
            </div>
            <p className="text-xs text-center font-bold text-green-300">
              {profile.completedLessons.length} من أصل {lessons.length} محطات ({Math.round((profile.completedLessons.length / lessons.length) * 100)}%)
            </p>
          </div>
        </motion.div>

        {/* Tree Interactive Stage Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3 bg-[radial-gradient(circle_at_50%_50%,#144026_0%,#0b2414_75%)] rounded-[2.5rem] p-6 border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.6)] relative min-h-[700px] overflow-hidden"
        >
          {/* Styled Forest Silhouette Landscape background inside SVG */}
          <div className="absolute inset-0 -z-10 pointer-events-none opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Ground hills */}
              <path d="M-100,700 Q150,600 400,680 T900,650 L900,800 L-100,800 Z" fill="#2e7d32" />
              {/* Sun/Moon */}
              <circle cx="10%" cy="10%" r="50" fill="#fff9c4" />
            </svg>
          </div>

          {/* Connection branch lines */}
          <div className="absolute inset-0 pointer-events-none">
            <svg width="100%" height="105%" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full opacity-40">
              {/* High-quality trunk curve */}
              <path 
                d="M48,95 Q42,60 48,35 T46,5" 
                stroke="#d7ccc8" 
                strokeWidth="7" 
                fill="none" 
                strokeLinecap="round"
              />
              {/* Stylized thinner branch lines branching off to each of the 8 stages */}
              <path d="M47,80 Q30,78 15,75" stroke="#bcaaa4" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M47,75 Q52,70 55,68" stroke="#bcaaa4" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M46,58 Q34,55 20,52" stroke="#bcaaa4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M47,52 Q53,48 60,45" stroke="#bcaaa4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M46,38 Q30,34 15,30" stroke="#bcaaa4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M46,32 Q51,28 58,25" stroke="#bcaaa4" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M46,18 Q34,14 22,10" stroke="#bcaaa4" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M46,12 Q48,8 52,5" stroke="#bcaaa4" strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          {/* Render the fruits on the tree coordinates */}
          {lessons.map((lesson, index) => {
            const isCompleted = profile.completedLessons.includes(index);
            // Lock logic: unlocked if completed, or if it is the immediate next active level (index === current count of completed)
            const isLocked = !isCompleted && index > profile.completedLessons.length;
            const isActive = index === profile.completedLessons.length;

            const IconComp = iconMap[lesson.iconName] || BookOpen;
            const pos = treePositions[index];

            return (
              <motion.div
                key={index}
                style={{ left: pos.left, top: pos.top }}
                className="absolute shrink-0 z-10"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: index * 0.05, duration: 0.5 }}
              >
                {/* Visual apple/fruit button aligned with requested design */}
                <button
                  onClick={() => handleNodeClick(index, isLocked)}
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center relative cursor-pointer outline-none select-none transition-all duration-300 ${
                    isCompleted
                      ? "bg-[#2e7d32] border-4 border-green-300 rounded-full shadow-[0_0_25px_rgba(46,125,50,0.5)] text-white"
                      : isLocked
                      ? "bg-white/5 border-4 border-white/10 text-slate-500 shadow-inner opacity-40 cursor-not-allowed grayscale"
                      : "bg-white/10 border-4 border-yellow-400 text-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.5)] ring-4 ring-yellow-400/20"
                  } ${isActive ? "scale-105" : "hover:scale-105"}`}
                >
                  {/* Stem for the apple/fruit */}
                  <div className="absolute top-[-8px] left-[50%] translate-x-[-50%] w-2 h-3.5 bg-amber-800 rounded-full origin-bottom" />
                  
                  {/* Floating green leaf next to stem */}
                  <div className="absolute top-[-10px] left-[58%] w-3.5 h-2.5 bg-green-500 rounded-tr-[8px] rounded-bl-[8px] border border-green-650 rotate-[20deg]" />

                  {/* Badge Star for completion */}
                  {isCompleted && (
                    <motion.div 
                      className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center text-black text-xs font-bold border border-white/50 shadow-md pulsing-star"
                    >
                      ✓
                    </motion.div>
                  )}

                  {/* Content of Node */}
                  {isLocked ? (
                    <Lock className="w-5 h-5 md:w-6 md:h-6 stroke-[2.5]" />
                  ) : isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-white stroke-[2.5]" />
                  ) : (
                    <IconComp className="w-5 h-5 md:w-6 md:h-6 text-yellow-300 stroke-[2.5] animate-bounce" />
                  )}

                  <span className={`text-[10px] md:text-xs font-black select-none text-center px-2 mt-1 py-0.5 rounded-full ${
                    isCompleted ? "bg-[#1b5e20] text-green-100" : isLocked ? "bg-black/20 text-slate-400" : "bg-black/50 text-yellow-300"
                  }`}>
                    {lesson.title}
                  </span>
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Danger Zone: Reset Progress Action */}
      <div className="mt-12 text-center">
        <button
          onClick={() => {
            sound.playWrong();
            if (confirm("هل أنت متأكد من رغبتك في مسح كل نقاطك والنجوم المكتسبة والرحلة كاملة والبدء من جديد؟ 🔄")) {
              onReset();
            }
          }}
          className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-red-400 font-extrabold text-sm rounded-2xl border border-red-950/40 shadow-sm transition-all cursor-pointer flex items-center gap-2 mx-auto justify-center"
        >
          <RefreshCw className="w-4 h-4" />
          <span>إعادة ضبط رحلتك من الصفر 🔄</span>
        </button>
      </div>
    </div>
  );
};
