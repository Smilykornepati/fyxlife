import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import FyxlifeLogo from '../common/FyxlifeLogo';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';

const UserInfoScreen = ({ onNext, userInfo, setUserInfo }) => {
  const [errors, setErrors] = useState({});
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!userInfo.name || !userInfo.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!userInfo.age || userInfo.age < 1 || userInfo.age > 120) {
      newErrors.age = 'Please enter a valid age (1-120)';
    }
    
    if (!userInfo.phone || !userInfo.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!userInfo.gender) {
      newErrors.gender = 'Please select gender';
    }
    
    if (!userInfo.activityLevel) {
      newErrors.activityLevel = 'Please select activity level';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    setHasAttemptedSubmit(true);
    if (validateForm()) {
      onNext();
    }
  };

  // Helper function to update user info
  const updateUserInfo = (field, value) => {
    setUserInfo({ ...userInfo, [field]: value });
    
    // Clear error for this field if it was previously invalid and user is now entering data
    if (hasAttemptedSubmit && errors[field]) {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <FyxlifeLogo size={60} />
          <Text style={styles.title}>Tell us about yourself</Text>
          <Text style={styles.subtitle}>Help us personalize your wellness journey</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <InputField
            label="Full Name"
            value={userInfo.name || ''}
            onChange={(value) => updateUserInfo('name', value)}
            placeholder="Enter your name"
            error={hasAttemptedSubmit ? errors.name : null}
          />

          <InputField
            label="Age"
            value={userInfo.age ? userInfo.age.toString() : ''}
            onChange={(value) => {
              const numericValue = value.replace(/[^0-9]/g, '');
              updateUserInfo('age', numericValue ? parseInt(numericValue) : '');
            }}
            placeholder="Enter your age"
            keyboardType="numeric"
            error={hasAttemptedSubmit ? errors.age : null}
          />

          <InputField
            label="Phone Number"
            value={userInfo.phone || ''}
            onChange={(value) => updateUserInfo('phone', value)}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
            error={hasAttemptedSubmit ? errors.phone : null}
          />

          <SelectField
            label="Gender"
            value={userInfo.gender || ''}
            onChange={(value) => updateUserInfo('gender', value)}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' }
            ]}
            error={hasAttemptedSubmit ? errors.gender : null}
          />

          <SelectField
            label="Activity Level"
            value={userInfo.activityLevel || ''}
            onChange={(value) => updateUserInfo('activityLevel', value)}
            options={[
              { value: 'sedentary', label: 'Sedentary (Little to no exercise)' },
              { value: 'lightly-active', label: 'Lightly Active (1-3 days/week)' },
              { value: 'moderately-active', label: 'Moderately Active (3-5 days/week)' },
              { value: 'very-active', label: 'Very Active (6-7 days/week)' },
              { value: 'extremely-active', label: 'Extremely Active (2x/day or intense)' }
            ]}
            error={hasAttemptedSubmit ? errors.activityLevel : null}
          />

          <InputField
            label="Current Weight (kg)"
            value={userInfo.weight || ''}
            onChange={(value) => {
              const numericValue = value.replace(/[^0-9.]/g, '');
              updateUserInfo('weight', numericValue);
            }}
            placeholder="Optional"
            keyboardType="numeric"
          />

          <InputField
            label="Height (cm)"
            value={userInfo.height || ''}
            onChange={(value) => {
              const numericValue = value.replace(/[^0-9.]/g, '');
              updateUserInfo('height', numericValue);
            }}
            placeholder="Optional"
            keyboardType="numeric"
          />
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          onPress={handleNext}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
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

export default UserInfoScreen;