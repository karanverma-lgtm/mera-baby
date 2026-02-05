"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface Stage2LoveLetterProps {
  onContinue: () => void;
}

const defaultLetter = `Dear Shivangi,

From the moment this page loaded, there was really only one answer 😉

This little experience is playful and silly, but the feelings behind it are real. Thank you for being someone who makes moments feel special ❤️

Happy Valentine's Day 💖

With all my love,
Your Valentine`;

export default function Stage2LoveLetter({ onContinue }: Stage2LoveLetterProps) {
  const [letter, setLetter] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [showTypewriter, setShowTypewriter] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load from localStorage if available
    const savedLetter = localStorage.getItem("valentineLetter");
    const letterToDisplay = savedLetter || defaultLetter;
    setLetter(letterToDisplay);

    // Typewriter effect
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < letterToDisplay.length) {
        currentIndex++;
      } else {
        clearInterval(interval);
        setShowTypewriter(false);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setShowTypewriter(false);
  };

  const handleSave = () => {
    localStorage.setItem("valentineLetter", letter);
    setIsEditing(false);
  };

  const handleContinue = () => {
    localStorage.setItem("valentineLetter", letter);
    onContinue();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-valentine-lavender via-valentine-pink to-valentine-rose flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && [...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl opacity-20"
            animate={{
              y: [window.innerHeight, -100],
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
              ],
              rotate: 360,
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          >
            💖
          </motion.div>
        ))}
      </div>

      {/* Letter content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-lg shadow-2xl p-8 md:p-12 max-w-3xl w-full z-10 relative"
      >
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 text-6xl -mt-8 -mr-8 opacity-50">
          💌
        </div>

        <motion.h2
          className="text-4xl md:text-5xl font-dancing text-valentine-red mb-8 text-center font-bold"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          A Love Letter for You ✍️
        </motion.h2>

        {isEditing ? (
          <div className="space-y-6">
            <textarea
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
              className="w-full h-96 p-6 border-2 border-valentine-rose rounded-lg font-poppins text-gray-800 text-lg resize-none focus:outline-none focus:ring-2 focus:ring-valentine-deepPink"
              placeholder="Write your love letter here..."
            />
            <div className="flex gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSave}
                className="bg-valentine-rose text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-poppins"
              >
                Save Changes ✓
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 text-gray-700 font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-poppins"
              >
                Cancel
              </motion.button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <motion.div
              className="font-poppins text-gray-800 text-lg leading-relaxed whitespace-pre-wrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {showTypewriter ? letter.slice(0, letter.length) : letter}
              {showTypewriter && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  |
                </motion.span>
              )}
            </motion.div>

            {!showTypewriter && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex gap-4 justify-center flex-wrap"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleEdit}
                  className="bg-valentine-lavender text-valentine-red font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-poppins"
                >
                  Edit Letter ✏️
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleContinue}
                  className="bg-valentine-rose text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all font-poppins"
                >
                  Continue 💌
                </motion.button>
              </motion.div>
            )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
