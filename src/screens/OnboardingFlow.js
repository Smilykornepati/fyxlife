import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { WelcomeScreen, UserInfoScreen, ConfirmationScreen } from '../components/onboarding';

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
    <View style={styles.container}>
      {/* Progress indicator */}
      <View style={styles.progressContainer}>
        <View 
          style={[
            styles.progressBar,
            { width: `${((currentScreen + 1) / screens.length) * 100}%` }
          ]}
        />
      </View>
      
      {screens[currentScreen]}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    position: 'relative'
  },
  progressContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: '#E5E7EB',
    zIndex: 10
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#1B5E20'
  }
});

export default OnboardingFlow;