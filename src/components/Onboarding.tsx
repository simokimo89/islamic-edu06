/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { sound } from "../utils/sound";

interface OnboardingProps {
  onComplete: (name: string, avatar: string) => void;
}

export const AVATARS = [
  { id: "bird", emoji: "🐦", label: "عصفور الإيمان", color: "bg-green-850/50 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.4)]" },
  { id: "lantern", emoji: "💡", label: "فانوس الهدى", color: "bg-green-850/50 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.4)]" },
  { id: "cloud", emoji: "☁️", label: "سحابة الرحمة", color: "bg-green-850/50 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.4)]" },
  { id: "seedling", emoji: "🌱", label: "غرسة التوحيد", color: "bg-green-850/50 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.4)]" },
];

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [name, setName] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("bird");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      sound.playClick();
      onComplete(name.trim(), selectedAvatar);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
        className="bg-black/35 backdrop-blur-md rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-white/10 text-center relative overflow-hidden"
      >
        {/* Background bubbles */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-green-900/10 rounded-full -translate-y-16 translate-x-16 -z-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-950/10 rounded-full translate-y-12 -translate-x-12 -z-10" />

        <div className="text-6xl mb-4 floating-element">🌳</div>
        
        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2 font-display">
          رحلة شجرة الإيمان
        </h2>
        <p className="text-emerald-300 text-lg mb-6 font-medium">
          مرحباً بك يا بطل! لنبدأ معاً رحلة شيقة وممتعة في التعلم وبناء شجرتك الخاصّة وجمع النجوم المضيئة.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 flex flex-col">
          <div>
            <label className="block text-right font-bold text-white text-lg mb-2">
              ما هو اسمك الجميل؟ ✨
            </label>
            <input
              type="text"
              required
              maxLength={20}
              placeholder="اكتب اسمك هنا..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full text-center px-4 py-3 rounded-2xl border border-white/10 focus:border-green-400 focus:ring-3 focus:ring-green-400/20 text-xl font-bold bg-white/5 text-white outline-none transition-all placeholder:text-slate-500"
            />
          </div>

          <div>
            <label className="block text-right font-bold text-white text-lg mb-4">
              اختر رفيقك الصغير في الرحلة: 🐾
            </label>
            <div className="grid grid-cols-2 gap-3">
              {AVATARS.map((av) => (
                <button
                  key={av.id}
                  type="button"
                  onClick={() => {
                    sound.playClick();
                    setSelectedAvatar(av.id);
                  }}
                  className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    selectedAvatar === av.id
                      ? `${av.color} scale-105 border-green-400 text-white`
                      : "bg-white/5 border-white/10 hover:bg-white/10 text-white"
                  }`}
                >
                  <span className="text-4xl mb-1">{av.emoji}</span>
                  <span className="text-sm font-bold">{av.label}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-4 bg-gradient-to-t from-[#1b5e20] to-[#4caf50] hover:scale-105 text-white font-extrabold text-xl rounded-2xl shadow-[0_4px_15px_rgba(76,175,80,0.3)] cursor-pointer transition-all border border-green-400/20"
          >
            <span>انطلق معنا الآن! 🚀</span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};
