/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { lessons } from "./data";
import { UserProfile, SoundSettings } from "./types";
import { Onboarding } from "./components/Onboarding";
import { TreeBoard } from "./components/TreeBoard";
import { QuizModal } from "./components/QuizModal";
import { Certificate } from "./components/Certificate";
import { FloatingClouds } from "./components/FloatingClouds";
import { sound } from "./utils/sound";

const LOCAL_STORAGE_KEY = "faithTreeProfile_v1";
const SOUND_STORAGE_KEY = "faithTreeSound_v1";

export default function App() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [soundSettings, setSoundSettings] = useState<SoundSettings>({ muted: false });
  const [activeLessonIdx, setActiveLessonIdx] = useState<number | null>(null);
  const [showingCertificate, setShowingCertificate] = useState<boolean>(false);

  // 1. Load progress profile from localStorage in runtime first-render
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setProfile(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage lookup failed:", e);
    }

    try {
      const soundStored = localStorage.getItem(SOUND_STORAGE_KEY);
      if (soundStored) {
        const parsed = JSON.parse(soundStored);
        setSoundSettings(parsed);
        sound.setMute(parsed.muted);
      }
    } catch (e) {
      console.error("Sound storage lookup failed:", e);
    }
  }, []);

  // 2. Complete onboarding profile setup
  const handleOnboardingComplete = (name: string, avatar: string) => {
    const newProfile: UserProfile = {
      name,
      avatar,
      stars: 0,
      completedLessons: [],
      currentLessonIndex: null,
      currentQuestionIndex: 0,
      answersHistory: {},
    };
    
    setProfile(newProfile);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newProfile));
  };

  // 3. Complete lesson milestone challenges
  const handleFinishLesson = (completedIdx: number) => {
    if (!profile) return;

    let updatedCompleted = [...profile.completedLessons];
    if (!updatedCompleted.includes(completedIdx)) {
      updatedCompleted.push(completedIdx);
    }

    // Stars is represented by completed lessons × 5 stars or directly mapping achievements
    const newStars = updatedCompleted.length * 5;

    const updatedProfile: UserProfile = {
      ...profile,
      completedLessons: updatedCompleted,
      stars: newStars,
    };

    setProfile(updatedProfile);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedProfile));
    setActiveLessonIdx(null); // Close the active quiz card
    
    // Play celebratory slide sound
    sound.playVictory();
  };

  // 4. Toggle sound mute preferences
  const handleToggleMute = () => {
    const nextMute = !soundSettings.muted;
    const updated = { muted: nextMute };
    setSoundSettings(updated);
    sound.setMute(nextMute);
    localStorage.setItem(SOUND_STORAGE_KEY, JSON.stringify(updated));
    sound.playClick();
  };

  // 5. Reset progress of journey fully
  const handleResetProgress = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setProfile(null);
    setActiveLessonIdx(null);
    setShowingCertificate(false);
  };

  return (
    <div className="min-h-screen relative font-sans antialiased text-white pb-8 selection:bg-green-600/50 selection:text-white pt-6 overflow-hidden">
      <FloatingClouds />
      
      {/* Onboarding Flow: Prompt for Name and Avatar companion if none exists */}
      {!profile ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <>
          {/* Dashboard Tree of Knowledge stop map */}
          <TreeBoard
            lessons={lessons}
            profile={profile}
            soundSettings={soundSettings}
            onSelectLesson={(idx) => setActiveLessonIdx(idx)}
            onToggleMute={handleToggleMute}
            onReset={handleResetProgress}
            onShowCertificate={() => setShowingCertificate(true)}
          />

          {/* Gamified Quiz modal overlay popped on stage selection */}
          {activeLessonIdx !== null && (
            <QuizModal
              lesson={lessons[activeLessonIdx]}
              lessonIndex={activeLessonIdx}
              onClose={() => setActiveLessonIdx(null)}
              onFinishLesson={handleFinishLesson}
            />
          )}

          {/* Certificate Award Viewer overlay popped upon clicking Cert link */}
          {showingCertificate && (
            <Certificate
              profile={profile}
              lessons={lessons}
              onClose={() => setShowingCertificate(false)}
            />
          )}
        </>
      )}
    </div>
  );
}
