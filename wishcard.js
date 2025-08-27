"use client";

import { motion } from "framer-motion";

export default function WishCard({ title, message }) {
  return (
    <motion.div
      initial={{ y: 100, scale: 0.5, opacity: 0, rotate: 10 }}
      animate={{ y: 0, scale: 1, opacity: 1, rotate: 0 }}
      exit={{ y: -100, scale: 0.8, opacity: 0, rotate: -10 }}
      transition={{ duration: 0.8, type: "spring" }}
      className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm text-center relative"
    >
      {/* Envelope effect */}
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-20 h-12 bg-pink-400 rounded-t-lg shadow-md"
        />
      </div>

      {/* Wish Content */}
      <h2 className="text-2xl font-bold text-pink-600">{title}</h2>
      <p className="mt-3 text-gray-700 text-lg">{message}</p>
    </motion.div>
  );
}