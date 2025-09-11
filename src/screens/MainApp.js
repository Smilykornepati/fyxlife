
import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import BottomNavigation from '../components/navigation/BottomNavigation';
import HomeScreen from './HomeScreen';

// Placeholder screens for other tabs
const ProgressScreen = () => (
  <View style={styles.placeholderScreen}>
    <Text style={styles.placeholderText}>Progress Screen</Text>
    <Text style={styles.placeholderSubtext}>Coming soon...</Text>
  </View>
);

const RiskMeterScreen = () => (
  <View style={styles.placeholderScreen}>
    <Text style={styles.placeholderText}>Risk-o-meter</Text>
    <Text style={styles.placeholderSubtext}>Coming soon...</Text>
  </View>
);

const ProfileScreen = ({ userData }) => (
  <View style={styles.placeholderScreen}>
    <Text style={styles.placeholderText}>Profile</Text>
    <Text style={styles.placeholderSubtext}>Hello, {userData?.name || 'User'}!</Text>
  </View>
);

const MainApp = ({ userData }) => {
  const [activeTab, setActiveTab] = useState('home');

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen userData={userData} />;
      case 'progress':
        return <ProgressScreen />;
      case 'risk':
        return <RiskMeterScreen />;
      case 'profile':
        return <ProfileScreen userData={userData} />;
      default:
        return <HomeScreen userData={userData} />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>
      <BottomNavigation 
        activeTab={activeTab} 
        onTabPress={setActiveTab} 
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  screenContainer: {
    flex: 1,
  },
  placeholderScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  placeholderText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  placeholderSubtext: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default MainApp;