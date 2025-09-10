import React from 'react';
import { ChevronRight } from 'lucide-react';
import FyxlifeLogo from '../common/FyxlifeLogo';
import { colors } from '../../constants/colors';

const WelcomeScreen = ({ onNext }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
    <div className="flex-1 flex flex-col items-center justify-center">
      <FyxlifeLogo size={80} />
      <h1 className="text-3xl font-bold text-gray-800 mt-6 text-center">
        Welcome to Fyxlife 🌱
      </h1>
      <p className="text-lg text-gray-600 mt-4 text-center max-w-sm">
        Your journey to optimal wellness starts here. Let's build healthier habits together.
      </p>
    </div>
    
    <div className="w-full pb-8">
      <button
        onClick={onNext}
        style={{ backgroundColor: colors.primary }}
        className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        Get Started
        <ChevronRight className="ml-2" size={20} />
      </button>
    </div>
  </div>
);

export default WelcomeScreen;