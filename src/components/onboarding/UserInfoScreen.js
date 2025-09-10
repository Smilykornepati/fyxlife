import React, { useState } from 'react';
import { ChevronRight, User, Phone, Calendar } from 'lucide-react';
import FyxlifeLogo from '../common/FyxlifeLogo';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import { colors } from '../../constants/colors';

const UserInfoScreen = ({ onNext, userInfo, setUserInfo }) => {
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!userInfo.name.trim()) newErrors.name = 'Name is required';
    if (!userInfo.age || userInfo.age < 1 || userInfo.age > 120) newErrors.age = 'Please enter a valid age';
    if (!userInfo.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!userInfo.gender) newErrors.gender = 'Please select gender';
    if (!userInfo.activityLevel) newErrors.activityLevel = 'Please select activity level';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <FyxlifeLogo size={60} />
          <h2 className="text-2xl font-bold text-gray-800 mt-4">Tell us about yourself</h2>
          <p className="text-gray-600 mt-2">Help us personalize your wellness journey</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <InputField
            label="Full Name"
            value={userInfo.name}
            onChange={(value) => setUserInfo({ ...userInfo, name: value })}
            placeholder="Enter your name"
            error={errors.name}
            icon={User}
          />

          <InputField
            label="Age"
            value={userInfo.age}
            onChange={(value) => setUserInfo({ ...userInfo, age: parseInt(value) || '' })}
            placeholder="Enter your age"
            type="number"
            error={errors.age}
            icon={Calendar}
          />

          <InputField
            label="Phone Number"
            value={userInfo.phone}
            onChange={(value) => setUserInfo({ ...userInfo, phone: value })}
            placeholder="Enter your phone number"
            type="tel"
            error={errors.phone}
            icon={Phone}
          />

          <SelectField
            label="Gender"
            value={userInfo.gender}
            onChange={(value) => setUserInfo({ ...userInfo, gender: value })}
            options={[
              { value: 'male', label: 'Male' },
              { value: 'female', label: 'Female' },
              { value: 'other', label: 'Other' },
              { value: 'prefer-not-to-say', label: 'Prefer not to say' }
            ]}
            error={errors.gender}
          />

          <SelectField
            label="Activity Level"
            value={userInfo.activityLevel}
            onChange={(value) => setUserInfo({ ...userInfo, activityLevel: value })}
            options={[
              { value: 'sedentary', label: 'Sedentary (Little to no exercise)' },
              { value: 'lightly-active', label: 'Lightly Active (1-3 days/week)' },
              { value: 'moderately-active', label: 'Moderately Active (3-5 days/week)' },
              { value: 'very-active', label: 'Very Active (6-7 days/week)' },
              { value: 'extremely-active', label: 'Extremely Active (2x/day or intense)' }
            ]}
            error={errors.activityLevel}
          />

          <InputField
            label="Current Weight (kg)"
            value={userInfo.weight}
            onChange={(value) => setUserInfo({ ...userInfo, weight: value })}
            placeholder="Optional"
            type="number"
          />

          <InputField
            label="Height (cm)"
            value={userInfo.height}
            onChange={(value) => setUserInfo({ ...userInfo, height: value })}
            placeholder="Optional"
            type="number"
          />
        </div>

        {/* Continue Button */}
        <button
          onClick={handleNext}
          style={{ backgroundColor: colors.primary }}
          className="w-full py-4 rounded-2xl text-white font-semibold text-lg mt-6 flex items-center justify-center hover:opacity-90 transition-opacity"
        >
          Continue
          <ChevronRight className="ml-2" size={20} />
        </button>
      </div>
    </div>
  );
};

export default UserInfoScreen;