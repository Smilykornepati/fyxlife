import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FyxlifeLogo from '../common/FyxlifeLogo';

const WelcomeScreen = ({ onNext }) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <FyxlifeLogo size={80} />
      <Text style={styles.title}>
        Welcome to Fyxlife 🌱
      </Text>
      <Text style={styles.subtitle}>
        Your journey to optimal wellness starts here. Let's build healthier habits together.
      </Text>
    </View>
    
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        onPress={onNext}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#374151',
    marginTop: 24,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 16,
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    paddingBottom: 32,
  },
  button: {
    backgroundColor: '#1B5E20',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
  },
});

export default WelcomeScreen;