"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import WishesPage from "./wishes/page";

export default function Home() {
  const [showWishes, setShowWishes] = useState(false);

  if (showWishes) return <WishesPage />;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-600 via-red-500 to-yellow-500 p-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md text-center relative"
      >
        {/* Floating petals animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-pink-400 text-3xl"
              initial={{ y: -50, opacity: 0 }}
              animate={{
                y: "100vh",
                opacity: [0, 1, 0],
                x: [0, Math.random() * 100 - 50],
              }}
              transition={{
                duration: 6 + Math.random() * 3,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              ❀
            </motion.span>
          ))}
        </div>

        {/* Envelope animation */}
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <div className="bg-pink-200 w-32 h-24 mx-auto relative rounded-md shadow-lg">
            <div className="absolute inset-0 bg-pink-400 clip-path-polygon"></div>
            <p className="absolute inset-0 flex items-center justify-center text-xl font-bold text-white">
              💌
            </p>
          </div>
        </motion.div>

        {/* Final message */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-8 text-2xl font-bold text-pink-600"
        >
          Someone is thinking about you…
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3 }}
          className="mt-4 text-lg text-gray-700"
        >
          Happiest Birthday sweetheart, My Special One Jass 💕
        </motion.p>

        {/* Enter button */}
        <motion.button
          onClick={() => setShowWishes(true)}
          className="mt-6 px-6 py-2 bg-pink-500 text-white rounded-xl shadow hover:bg-pink-600 transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
        >
          💖 Open My Wishes 💖
        </motion.button>
      </motion.div>
    </div>
  );
}