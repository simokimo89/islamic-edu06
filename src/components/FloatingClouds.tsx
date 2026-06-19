/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";

interface Cloud {
  id: number;
  initialX: number; // Percentage offset or random starting point
  y: number; // Vertical percentage position
  scale: number;
  opacity: number;
  duration: number; // Animation speed
  delay: number;
}

export const FloatingClouds: React.FC = () => {
  // Generate 5 scattered clouds with varying speeds, opacities, and sizes
  const clouds: Cloud[] = [
    { id: 1, initialX: -20, y: 15, scale: 1.2, opacity: 0.12, duration: 45, delay: 0 },
    { id: 2, initialX: -30, y: 35, scale: 0.8, opacity: 0.08, duration: 60, delay: 5 },
    { id: 3, initialX: -15, y: 60, scale: 1.5, opacity: 0.06, duration: 75, delay: 15 },
    { id: 4, initialX: -25, y: 75, scale: 0.9, opacity: 0.1, duration: 55, delay: 2 },
    { id: 5, initialX: -40, y: 8, scale: 1.1, opacity: 0.07, duration: 50, delay: 10 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden -z-20">
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          style={{
            position: "absolute",
            top: `${cloud.y}%`,
            left: `${cloud.initialX}%`,
            scale: cloud.scale,
            opacity: cloud.opacity,
          }}
          animate={{
            x: ["0vw", "140vw"],
          }}
          transition={{
            duration: cloud.duration,
            repeat: Infinity,
            ease: "linear",
            delay: cloud.delay,
          }}
          className="text-white select-none filter blur-[1px]"
        >
          {/* A soft, stylized cloud using natural curves */}
          <svg
            width="120"
            height="80"
            viewBox="0 0 120 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M30 40C30 31.7157 36.7157 25 45 25C46.8521 25 48.6146 25.3364 50.2452 25.949C52.1983 16.7327 60.2929 10 70 10C80.8906 10 89.8735 18.2323 90.932 28.8475C92.234 28.2974 93.6811 28 95 28C103.284 28 110 34.7157 110 43C110 51.2843 103.284 58 95 58H30C21.7157 58 15 51.2843 15 43C15 34.7157 21.7157 28 30 28C30 28 30 40 30 40Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
