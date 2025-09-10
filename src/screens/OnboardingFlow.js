import React, { useState } from 'react';
import { WelcomeScreen, UserInfoScreen, ConfirmationScreen } from '../components/onboarding';
import { colors } from '../constants/colors';

const OnboardingFlow = ({ onComplete }) => {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [userInfo, setUserInfo] = useState({
    name: '',
    age: '',
    phone: '',
    gender: '',
    activityLevel: '',
    weight: '',
    height: ''
  });

  const handleComplete = () => {
    // Save user data to storage/database
    console.log('User completed onboarding:', userInfo);
    onComplete(userInfo);
  };

  const screens = [
    <WelcomeScreen onNext={() => setCurrentScreen(1)} />,
    <UserInfoScreen 
      onNext={() => setCurrentScreen(2)} 
      userInfo={userInfo}
      setUserInfo={setUserInfo}
    />,
    <ConfirmationScreen 
      userInfo={userInfo}
      onComplete={handleComplete}
    />
  ];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative">
      {/* Progress indicator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 z-10">
        <div 
          className="h-full transition-all duration-300"
          style={{ 
            width: `${((currentScreen + 1) / screens.length) * 100}%`,
            backgroundColor: colors.primary
          }}
        />
      </div>
      
      {screens[currentScreen]}
    </div>
  );
};

export default OnboardingFlow;
