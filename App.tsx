// App.tsx
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'react-native';
import OnboardingFlow from './src/screens/OnboardingFlow';
import MainApp from './src/screens/MainApp';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [userData, setUserData] = useState(null);

  // In a real app, you'd check AsyncStorage or similar for existing user data
  useEffect(() => {
    // checkForExistingUser();
  }, []);

  const handleOnboardingComplete = (userInfo) => {
    setUserData(userInfo);
    setShowOnboarding(false);
    // In a real app, save to AsyncStorage here
    console.log('Onboarding completed, user data:', userInfo);
  };

  return (
    <>
      <StatusBar 
        barStyle="dark-content" 
        backgroundColor="#F9FAFB" 
        translucent={false}
      />
      {showOnboarding ? (
        <OnboardingFlow onComplete={handleOnboardingComplete} />
      ) : (
        <MainApp userData={userData} />
      )}
    </>
  );
}

export default App;