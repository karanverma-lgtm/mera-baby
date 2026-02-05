"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Stage1CelebrationProps {
  onContinue: () => void;
}

export default function Stage1Celebration({ onContinue }: Stage1CelebrationProps) {
  const [showButton, setShowButton] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowButton(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen gradient-valentine flex items-center justify-center px-4 relative overflow-hidden">
      {/* Confetti effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && [...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{
              x: Math.random() * window.innerWidth,
              y: -20,
              rotate: 0,
            }}
            animate={{
              y: window.innerHeight + 20,
              rotate: 360,
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "linear",
            }}
          >
            {i % 3 === 0 ? "💖" : i % 3 === 1 ? "✨" : "❤️"}
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1 }}
        className="text-center z-10 max-w-2xl"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 1 }}
          className="text-8xl mb-8"
        >
          🎉
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-dancing text-white mb-6 drop-shadow-2xl font-bold"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          I knew it, Shivangi 😌💘
        </motion.h1>

        <motion.p
          className="text-2xl md:text-3xl font-poppins text-white mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Best decision of the day ❤️
        </motion.p>

        <motion.p
          className="text-lg md:text-xl font-poppins text-white/90 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          But wait... there&apos;s more! 💌
        </motion.p>

        {showButton && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onContinue}
            className="bg-white text-valentine-rose font-bold text-xl px-10 py-5 rounded-full shadow-2xl hover:shadow-valentine-deepPink/50 transition-all font-poppins"
          >
            Continue 💌
          </motion.button>
        )}
      </motion.div>
    </div>
  );
}
