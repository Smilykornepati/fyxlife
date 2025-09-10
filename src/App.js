import React, { useState } from 'react';
import OnboardingFlow from './src/screens/OnboardingFlow';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [userData, setUserData] = useState(null);

  const handleOnboardingComplete = (userInfo) => {
    setUserData(userInfo);
    setShowOnboarding(false);
    // Navigate to main app or dashboard
    console.log('Onboarding completed, user data:', userInfo);
  };

  if (showOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="App">
      <h1>Main App Dashboard</h1>
      <p>Welcome {userData?.name}!</p>
      {/* Your main app components go here */}
    </div>
  );
}

export default App;