"use client";

import { useState } from "react";

export default function BirthdayPage() {
  const [showPhotos, setShowPhotos] = useState(false);

  // Sample photos (replace with your actual photo URLs)
  const photos = [
    "https://via.placeholder.com/150/FF0000/FFFFFF?text=Photo+1",
    "https://via.placeholder.com/150/00FF00/FFFFFF?text=Photo+2",
    "https://via.placeholder.com/150/0000FF/FFFFFF?text=Photo+3",
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-400 to-red-500 p-6 text-center">
      <img
        src="https://via.placeholder.com/300x200.png?text=Happy+Birthday+Cake"
        alt="Birthday Cake"
        className="mb-4"
      />
      <h1 className="text-white text-3xl font-bold mb-4">Happy Birthday Sweetheart!</h1>
      <button
        onClick={() => setShowPhotos(!showPhotos)}
        className="mt-4 p-2 bg-yellow-500 text-white rounded hover:bg-yellow-400 transition"
      >
        🎉 Magic Button 🎉
      </button>

      {showPhotos && (
        <div className="mt-6 grid grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <img key={index} src={photo} alt={Photo ${index + 1}} className="w-32 h-32 object-cover rounded" />
          ))}
        </div>
      )}
    </div>
  );
}