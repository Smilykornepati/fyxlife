import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FyxlifeLogo from '../common/FyxlifeLogo';

const ConfirmationScreen = ({ userInfo, onComplete }) => (
  <View style={styles.container}>
    <View style={styles.content}>
      <View style={styles.logoContainer}>
        <FyxlifeLogo size={80} />
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Hi {userInfo.name}, your profile is ready 🎉
        </Text>
        <Text style={styles.subtitle}>
          Welcome to your wellness journey! Let's start building those healthy habits.
        </Text>
        
        {/* Profile Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Your Profile Summary:</Text>
          <View style={styles.summaryContent}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Age:</Text>
              <Text style={styles.summaryValue}>{userInfo.age} years</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Gender:</Text>
              <Text style={styles.summaryValue}>
                {userInfo.gender?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Activity Level:</Text>
              <Text style={styles.summaryValue}>
                {userInfo.activityLevel?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Text>
            </View>
            {userInfo.weight && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Weight:</Text>
                <Text style={styles.summaryValue}>{userInfo.weight} kg</Text>
              </View>
            )}
            {userInfo.height && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Height:</Text>
                <Text style={styles.summaryValue}>{userInfo.height} cm</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
    
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        onPress={onComplete}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Start My Journey</Text>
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
  logoContainer: {
    backgroundColor: '#F0F9FF',
    borderRadius: 50,
    padding: 32,
    marginBottom: 24,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    maxWidth: 320,
    textAlign: 'center',
    lineHeight: 24,
  },
  summaryContainer: {
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    padding: 16,
    marginTop: 24,
    width: '100%',
    maxWidth: 320,
  },
  summaryTitle: {
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  summaryContent: {
    gap: 8,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  summaryValue: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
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

export default ConfirmationScreen;