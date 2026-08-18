"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function BirthdayCard() {
  const router = useRouter();
  const [showCelebration, setShowCelebration] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; duration: number; size: number }[]>(
    []
  );
  const [balloons, setBalloons] = useState<
    { id: number; x: number; color: string; duration: number }[]
  >([]);
  const [fireworks, setFireworks] = useState<
    { id: number; x: number; y: number; color: string; duration: number }[]
  >([]);

  // New colors from the reference
  const evergreenShadow = "#043222";
  const almondCream = "#F6E9D9";

  // Festive colors for balloons, hearts, and fireworks
  const festiveColors = [
    "#FF1744", // Bright Red
    "#FF4081", // Pink
    "#F50057", // Deep Pink
    "#FF6B6B", // Light Red
    "#FF8A80", // Coral
    "#FF5252", // Red
    "#E91E63", // Hot Pink
    "#FF69B4", // Pink
  ];

  const handleClick = () => {
    setShowCelebration(true);

    // Create hearts with random values
    const newHearts = [];
    for (let i = 0; i < 30; i++) {
      newHearts.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 2 + Math.random() * 2,
        size: 16 + Math.random() * 24,
      });
    }
    setHearts(newHearts);

    // Create balloons with random values - using festive colors
    const newBalloons = [];
    for (let i = 0; i < 12; i++) {
      newBalloons.push({
        id: Date.now() + i,
        x: Math.random() * 90 + 5,
        color: festiveColors[Math.floor(Math.random() * festiveColors.length)],
        duration: 3 + Math.random() * 2,
      });
    }
    setBalloons(newBalloons);

    // Create fireworks with random values - using festive colors
    const newFireworks = [];
    for (let i = 0; i < 20; i++) {
      newFireworks.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: festiveColors[Math.floor(Math.random() * festiveColors.length)],
        duration: 1 + Math.random(),
      });
    }
    setFireworks(newFireworks);

    // Navigate to celebration page after 2 seconds
    setTimeout(() => {
      router.push("/birthday");
    }, 2000);
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${evergreenShadow} 0%, ${almondCream} 100%)`
      }}
    >
      {/* Brand watermark */}
      <div className="absolute top-4 right-4 text-white/20 text-xs font-mono tracking-wider z-0">
        @temlis_design
      </div>
      <div className="absolute bottom-4 left-4 text-white/20 text-xs font-mono tracking-wider z-0">
        temlis.com
      </div>

      {/* Balloons - pink and red */}
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute animate-float-up"
          style={{
            left: `${balloon.x}%`,
            bottom: "-20%",
            animationDuration: `${balloon.duration}s`,
          }}
        >
          <div
            className="w-12 h-14 rounded-full rounded-b-[60%] relative shadow-lg"
            style={{ backgroundColor: balloon.color }}
          >
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-10 border-l-transparent border-r-transparent border-t-inherit"></div>
            <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-px h-6 bg-white/50"></div>
          </div>
        </div>
      ))}

      {/* Fireworks - pink and red */}
      {fireworks.map((firework) => (
        <div
          key={firework.id}
          className="absolute animate-firework"
          style={{
            left: `${firework.x}%`,
            top: `${firework.y}%`,
            animationDuration: `${firework.duration}s`,
          }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: firework.color }}
          >
            <div
              className="w-8 h-8 rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30"
              style={{ backgroundColor: firework.color }}
            ></div>
          </div>
        </div>
      ))}

      {/* Floating Hearts - red and pink */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-heart"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          ❤️
        </div>
      ))}

      {/* Main Card */}
      <div
        className="relative w-full max-w-sm rounded-3xl p-6 text-center shadow-2xl backdrop-blur-sm z-10"
        style={{
          background: `rgba(246, 233, 217, 0.15)`,
          border: `2px solid ${almondCream}`,
          boxShadow: `0 20px 60px rgba(4, 50, 34, 0.4)`
        }}
      >
        {/* "HAPPY" */}
        <h1
          className="font-serif text-5xl font-bold uppercase tracking-widest"
          style={{ color: almondCream }}
        >
          Hello
        </h1>

        {/* "Birthday" */}
        <h2
          className="font-serif text-4xl font-bold uppercase tracking-wider"
          style={{ color: almondCream }}
        >
       My Darling
        </h2>

        {/* "Dominik" */}
        <p
          className="mt-2 font-sans text-3xl font-semibold"
          style={{ color: almondCream }}
        >
          Dominik
        </p>

        {/* "click here" button */}
        <button
          onClick={handleClick}
          disabled={showCelebration}
          className="mt-4 w-full rounded-full px-4 py-3 font-sans text-lg font-bold uppercase tracking-wider text-white shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            background: `linear-gradient(135deg, ${evergreenShadow}, ${almondCream})`,
            border: `2px solid ${almondCream}`
          }}
        >
          {showCelebration ? "🎉 Celebrating! 🎉" : "click here"}
        </button>

        {/* Celebration message */}
        {showCelebration && (
          <div
            className="mt-4 animate-bounce rounded-2xl p-4 shadow-inner"
            style={{
              background: `rgba(246, 233, 217, 0.2)`,
              color: almondCream,
              border: `1px solid ${almondCream}`
            }}
          >
            🎂 Happy Birthday, Dominik! 🎂
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-110vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes firework {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: scale(4) rotate(180deg);
            opacity: 0;
          }
        }

        @keyframes float-heart {
          0% {
            transform: translateY(0) scale(1) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-80vh) scale(1.5) rotate(360deg);
            opacity: 0;
          }
        }

        .animate-float-up {
          animation: float-up linear forwards;
        }

        .animate-firework {
          animation: firework ease-out forwards;
        }

        .animate-float-heart {
          animation: float-heart ease-out forwards;
        }
      `}</style>
    </div>
  );
}