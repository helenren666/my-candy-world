import React from 'react';
import { JELLY_IMAGE_URL } from '../constants';

interface ContentPageProps {
  onBack: () => void;
}

export const ContentPage: React.FC<ContentPageProps> = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white flex flex-col items-center justify-center p-8">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-[fadeIn_0.5s_ease-out]">
        
        {/* Header Image */}
        <div className="h-48 bg-pink-400 flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
           <h1 className="text-5xl font-extrabold text-white drop-shadow-lg z-10">Sweet Success!</h1>
        </div>

        {/* Content Body */}
        <div className="p-10 text-center">
          <div className="w-32 h-32 mx-auto -mt-20 rounded-full border-8 border-white bg-blue-100 overflow-hidden shadow-lg mb-6 relative z-20">
             <img src={JELLY_IMAGE_URL} alt="Jelly" className="w-full h-full object-cover" />
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-4">You caught the Jelly!</h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Welcome to the secret recipe page! By catching the squishy jelly character, 
            you've unlocked the hidden world of digital confections. 
            This page represents standard DOM content interacting with a WebGL entry point.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-4 bg-pink-50 rounded-xl border border-pink-100">
              <h3 className="font-bold text-pink-600 mb-2">🍭 Ingredients</h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• React 18</li>
                <li>• Three.js</li>
                <li>• 1 Cup of Sugar</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <h3 className="font-bold text-blue-600 mb-2">🥣 Instructions</h3>
              <p className="text-sm text-gray-600">
                Mix all libraries together, add a pinch of trigonometry for the bounce, and bake at 60 FPS.
              </p>
            </div>
             <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-100">
              <h3 className="font-bold text-yellow-600 mb-2">⭐ Nutrition</h3>
              <p className="text-sm text-gray-600">
                100% Fun<br/>0g Bugs<br/>High in visual fiber.
              </p>
            </div>
          </div>

          <button 
            onClick={onBack}
            className="mt-10 px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-full shadow-lg transform transition hover:scale-105 hover:shadow-xl focus:outline-none ring-4 ring-pink-200"
          >
            Return to Candy World
          </button>
        </div>
      </div>
    </div>
  );
};