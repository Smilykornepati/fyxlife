import React from 'react';
import FyxlifeLogo from '../common/FyxlifeLogo';
import { colors } from '../../constants/colors';

const ConfirmationScreen = ({ userInfo, onComplete }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-white px-6">
    <div className="flex-1 flex flex-col items-center justify-center">
      <div className="bg-green-100 rounded-full p-8 mb-6">
        <FyxlifeLogo size={80} />
      </div>
      
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Hi {userInfo.name}, your profile is ready 🎉
        </h1>
        <p className="text-lg text-gray-600 max-w-sm">
          Welcome to your wellness journey! Let's start building those healthy habits.
        </p>
        
        {/* Profile Summary */}
        <div className="bg-gray-50 rounded-2xl p-4 mt-6 text-left">
          <h3 className="font-semibold text-gray-800 mb-3">Your Profile Summary:</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Age:</span>
              <span>{userInfo.age} years</span>
            </div>
            <div className="flex justify-between">
              <span>Gender:</span>
              <span className="capitalize">{userInfo.gender?.replace('-', ' ')}</span>
            </div>
            <div className="flex justify-between">
              <span>Activity Level:</span>
              <span className="capitalize">{userInfo.activityLevel?.replace('-', ' ')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div className="w-full pb-8">
      <button
        onClick={onComplete}
        style={{ backgroundColor: colors.primary }}
        className="w-full py-4 rounded-2xl text-white font-semibold text-lg hover:opacity-90 transition-opacity"
      >
        Start My Journey
      </button>
    </div>
  </div>
);

export default ConfirmationScreen;