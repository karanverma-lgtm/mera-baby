"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Stage1Celebration from "@/components/Stage1Celebration";
import Stage2LoveLetter from "@/components/Stage2LoveLetter";
import Stage3Proposal from "@/components/Stage3Proposal";

export default function Home() {
  const [stage, setStage] = useState<"initial" | "celebration" | "letter" | "proposal">("initial");
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const moveNoButton = () => {
    if (typeof window === "undefined") return;
    
    const button = noButtonRef.current;
    if (!button) return;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Use fixed dimensions or get from button
    const buttonWidth = 200; // approximate width with padding
    const buttonHeight = 80; // approximate height with padding
    const padding = 20;

    // Calculate safe boundaries
    const minX = padding;
    const minY = padding;
    const maxX = viewportWidth - buttonWidth - padding;
    const maxY = viewportHeight - buttonHeight - padding;

    // Generate random position within safe boundaries
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleNoHover = () => {
    moveNoButton();
  };

  const handleNoTouch = (e: React.TouchEvent) => {
    e.preventDefault();
    moveNoButton();
  };

  const handleYesClick = () => {
    setStage("celebration");
  };

  if (stage === "celebration") {
    return <Stage1Celebration onContinue={() => setStage("letter")} />;
  }

  if (stage === "letter") {
    return <Stage2LoveLetter onContinue={() => setStage("proposal")} />;
  }

  if (stage === "proposal") {
    return <Stage3Proposal />;
  }

  return (
    <div className="min-h-screen gradient-valentine flex items-center justify-center px-4 relative overflow-hidden">
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-20"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: window.innerHeight + 50,
              rotate: 0
            }}
            animate={{ 
              y: -100,
              rotate: 360,
              x: Math.random() * window.innerWidth
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "linear"
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center z-10 max-w-2xl"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-pacifico text-white mb-6 drop-shadow-2xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Shivangi, will you be my Valentine? ❤️
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl font-poppins text-white/90 mb-12 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          There&apos;s only one correct answer 😌
        </motion.p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative min-h-[200px]">
          {/* Yes Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleYesClick}
            className="bg-white text-valentine-rose font-bold text-2xl px-12 py-6 rounded-full shadow-2xl hover:shadow-valentine-deepPink/50 transition-all z-10 font-poppins"
          >
            Yes 💖
          </motion.button>

          {/* No Button - Moving */}
          <motion.button
            ref={noButtonRef}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoTouch}
            animate={{
              left: noButtonPosition.x,
              top: noButtonPosition.y,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 20,
            }}
            className="bg-gray-400 text-white font-bold text-2xl px-12 py-6 rounded-full shadow-2xl cursor-pointer font-poppins"
            style={{
              position: noButtonPosition.x || noButtonPosition.y ? "fixed" : "relative",
              left: noButtonPosition.x || undefined,
              top: noButtonPosition.y || undefined,
            }}
          >
            No 😒
          </motion.button>
        </div>

        <motion.p
          className="mt-12 text-white/70 text-sm font-poppins"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Try clicking &quot;No&quot; if you dare... 😏
        </motion.p>
      </motion.div>
    </div>
  );
}
