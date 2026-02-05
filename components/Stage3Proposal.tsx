"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Stage3Proposal() {
  const [accepted, setAccepted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleAccept = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen gradient-romantic flex items-center justify-center px-4 relative overflow-hidden">
        {/* Fireworks effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {mounted && [...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                scale: 0,
                opacity: 1,
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                scale: 2,
                opacity: 0,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeOut",
              }}
            >
              {i % 4 === 0 ? "💖" : i % 4 === 1 ? "✨" : i % 4 === 2 ? "❤️" : "💕"}
            </motion.div>
          ))}
        </div>

        {/* Success content */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 1 }}
          className="text-center z-10 max-w-3xl"
        >
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="text-9xl mb-8"
          >
            💍
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-dancing text-white mb-6 drop-shadow-2xl font-bold"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Level unlocked: Forever Valentine ❤️
          </motion.h1>

          <motion.p
            className="text-2xl md:text-3xl font-poppins text-white/90 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            This is just the beginning, Shivangi 💖
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-4"
          >
            <p className="text-xl font-poppins text-white/80">
              Thank you for saying yes... to everything 😌
            </p>
            <p className="text-lg font-poppins text-white/60 italic">
              Made with ❤️ just for Shivangi
            </p>
          </motion.div>

          {/* Floating hearts around */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={`heart-${i}`}
                className="absolute text-4xl"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.3, 1, 0.3],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              >
                ❤️
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-romantic flex items-center justify-center px-4 relative overflow-hidden">
      {/* Spotlight effect */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-radial from-white/20 to-transparent blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && [...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-30"
            animate={{
              y: [window.innerHeight, -100],
              x: Math.random() * window.innerWidth,
              rotate: 360,
            }}
            transition={{
              duration: 10 + Math.random() * 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          >
            💖
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 max-w-3xl"
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-8xl md:text-9xl mb-8"
        >
          💍
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-dancing text-white mb-8 drop-shadow-2xl font-bold"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.3 }}
        >
          Shivangi... ready to level up? 💍
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl font-poppins text-white/90 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          This is the final question... and you know there&apos;s only one answer 😉
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAccept}
          className="bg-gradient-to-r from-valentine-rose to-valentine-deepPink text-white font-bold text-2xl px-16 py-6 rounded-full shadow-2xl hover:shadow-valentine-deepPink/50 transition-all font-poppins"
        >
          YES, LET&apos;S DO THIS 💖
        </motion.button>

        <motion.p
          className="mt-8 text-white/50 text-sm font-poppins italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          (Notice there&apos;s no &quot;No&quot; button this time... 😌)
        </motion.p>
      </motion.div>
    </div>
  );
}
