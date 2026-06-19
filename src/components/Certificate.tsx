/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion } from "motion/react";
import { Award, Printer, Calendar, User, Star, X } from "lucide-react";
import { Lesson, UserProfile } from "../types";
import { sound } from "../utils/sound";

interface CertificateProps {
  profile: UserProfile;
  lessons: Lesson[];
  onClose: () => void;
}

export const Certificate: React.FC<CertificateProps> = ({ profile, lessons, onClose }) => {
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    sound.playClick();
    const printContent = printRef.current?.innerHTML;
    const originalContent = document.body.innerHTML;
    
    if (printContent) {
      // Simple and elegant printing technique
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <html lang="ar" dir="rtl">
            <head>
              <title>شهادة جدارة - رحلة شجرة الإيمان</title>
              <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;900&display=swap">
              <style>
                body {
                  font-family: 'Cairo', sans-serif;
                  background-color: #ffffff;
                  margin: 0;
                  padding: 20px;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  height: 100vh;
                  direction: rtl;
                }
                .cert-container {
                  width: 800px;
                  padding: 40px;
                  border: 15px double #2e7d32;
                  background: #f1f8e9;
                  text-align: center;
                  position: relative;
                }
                h1 { color: #1b5e20; font-size: 32px; margin-bottom: 5px; }
                p.subtitle { color: #558b2f; font-size: 18px; margin-top: 0; }
                .hero-name { color: #f57f17; font-size: 36px; font-weight: 900; margin: 25px 0; }
                .text-body { color: #37474f; font-size: 18px; line-height: 1.8; margin: 0 40px; }
                .badge-sec { font-size: 20px; color: #1b5e20; font-weight: bold; margin-top: 20px; }
                .stamp { font-size: 60px; margin-top: 20px; }
                .date-sec { font-size: 14px; color: #78909c; margin-top: 30px; }
              </style>
            </head>
            <body>
              ${printContent}
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 500);
      }
    }
  };

  const currentDate = new Date().toLocaleDateString("ar-SA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-black/45 backdrop-blur-md rounded-3xl max-w-2xl w-full border border-white/10 shadow-2xl overflow-hidden relative text-center pb-8 text-white"
      >
        {/* Top actions/navigation */}
        <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2 text-green-300 font-extrabold text-lg">
            <Award className="w-6 h-6 text-green-400" />
            <span>عرض شهادة الإنجاز المشرّفة</span>
          </div>
          <button
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            className="p-1 px-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all font-bold text-green-400 flex items-center gap-1 cursor-pointer"
          >
            <span>إغلاق</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* PRINT TARGET CONTAINER (Beautifully designed document diploma) */}
        <div className="p-6 md:p-8">
          <div 
            ref={printRef}
            className="border-[12px] border-double border-yellow-600 bg-[#0d341d] rounded-3xl p-6 md:p-10 relative overflow-hidden text-white shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            {/* Elegant Background Visual Accents */}
            <div className="absolute top-[-20px] right-[-20px] text-5xl opacity-15">⭐</div>
            <div className="absolute top-[10px] left-[10px] text-3xl opacity-15">🌙</div>
            <div className="absolute bottom-[-10px] left-[-10px] text-5xl opacity-15">📜</div>

            {/* Title Header */}
            <div className="space-y-1 mb-6">
              <span className="text-3xl font-extrabold text-yellow-400 uppercase tracking-widest font-display block">
                شهادة تميز وتمكين 🎓
              </span>
              <p className="text-sm font-bold text-yellow-250">
                ممنوحة من تطبيق رحلة شجرة الإيمان لتكريم حفظة العلوم الدينية
              </p>
            </div>

            {/* Recipient Frame */}
            <div className="my-6">
              <p className="text-sm md:text-base font-bold text-slate-300">
                بكل فضل وسرور وبطاقة فخرية وبفؤاد ممتن، نشهد بأن البطل المجتهد:
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-amber-400 mt-2 font-display select-text">
                {profile.name} ✨
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-yellow-500 mx-auto mt-2 rounded-full" />
            </div>

            {/* Narrative text */}
            <p className="text-sm md:text-lg font-bold text-slate-200 leading-relaxed max-w-lg mx-auto">
              قد أكمل بنجاح متميز تسلّق <span className="text-green-300 font-extrabold">"شجرة الإيمان"</span>، وتخطّى كافة الاختبارات الفكرية في العقيدة، السيرة النبوية، الصيام، ومباحث سورة الملك والقرآن الكريم بإرادة صلبة، حاصداً في رحلته الإيمانية المباركة:
            </p>

            {/* Stars count representation in certificate */}
            <div className="flex justify-center items-center gap-1.5 text-2xl text-amber-400 my-4 select-none">
              <Star className="w-6 h-6 fill-amber-405 text-amber-400 pulsing-star" />
              <span className="font-extrabold text-amber-400 text-2xl">{profile.stars} نجوم إيمانية ذهبية</span>
              <Star className="w-6 h-6 fill-amber-405 text-amber-400 pulsing-star" />
            </div>

            {/* Badges Earned stickers visualizer for child pride */}
            <div className="my-6 space-y-1">
              <span className="text-xs font-black text-yellow-400 uppercase tracking-wider block">الأوسمة التي حاز عليها البطل:</span>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {profile.completedLessons.map((lIdx) => {
                  const lesson = lessons[lIdx];
                  return (
                    <span 
                      key={lIdx} 
                      className="px-3 py-1.5 bg-white/5 text-green-300 text-xs font-black rounded-lg border border-white/10"
                    >
                      {lesson.badgeName}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Seal Stamps & Date stamp */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-right">
              <div className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-4 h-4 text-green-400" />
                <span className="text-xs font-bold font-display">تحريراً في: {currentDate}</span>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Visual Seal Stamp */}
                <div className="w-16 h-16 rounded-full border-4 border-dashed border-yellow-500 rotate-[12deg] flex items-center justify-center font-extrabold text-yellow-400 text-[10px] select-none shadow-sm font-display shrink-0 bg-white/5">
                  <span className="text-center font-black">مراجعة<br/>سليم مئة٪</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-black text-slate-400 block">مرشد الرحلة:</span>
                  <span className="text-sm font-black text-yellow-400 font-display font-black font-display">المستشار نور 🌱</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Printable/Save offline Button */}
        <div className="px-8 mt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrint}
            className="px-6 py-3.5 bg-gradient-to-t from-yellow-600 to-yellow-400 text-black font-extrabold rounded-2xl shadow-[0_4px_15px_rgba(250,204,21,0.3)] hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer grow border border-yellow-300/20"
          >
            <Printer className="w-5 h-5" />
            <span>طباعة الشهادة كـ PDF / ورق 📥</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};
