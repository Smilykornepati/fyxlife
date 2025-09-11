import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import FyxlifeLogo from '../components/common/FyxlifeLogo';

const ProfileScreen = ({ userData, onLogout }) => {
  const [bmi, setBMI] = useState(null);
  const [bmiCategory, setBMICategory] = useState('');
  const [bmiSuggestions, setBMISuggestions] = useState([]);

  useEffect(() => {
    if (userData?.weight && userData?.height) {
      calculateBMI();
    }
  }, [userData]);

  const calculateBMI = () => {
    const weight = parseFloat(userData.weight);
    const height = parseFloat(userData.height) / 100; // Convert cm to meters
    
    if (weight > 0 && height > 0) {
      const bmiValue = weight / (height * height);
      setBMI(bmiValue.toFixed(1));
      
      // Determine BMI category and suggestions
      if (bmiValue < 18.5) {
        setBMICategory('Underweight');
        setBMISuggestions([
          'Increase calorie intake with nutrient-dense foods',
          'Include protein-rich foods in every meal',
          'Consider strength training to build muscle mass',
          'Consult a nutritionist for a personalized meal plan'
        ]);
      } else if (bmiValue < 25) {
        setBMICategory('Normal');
        setBMISuggestions([
          'Maintain your current healthy lifestyle',
          'Continue regular physical activity',
          'Keep a balanced diet with variety',
          'Monitor your weight regularly'
        ]);
      } else if (bmiValue < 30) {
        setBMICategory('Overweight');
        setBMISuggestions([
          'Increase physical activity to 150+ minutes per week',
          'Focus on portion control and mindful eating',
          'Include more fruits and vegetables in your diet',
          'Consider consulting a healthcare professional'
        ]);
      } else {
        setBMICategory('Obese');
        setBMISuggestions([
          'Consult a healthcare professional for guidance',
          'Start with low-impact exercises like walking',
          'Focus on gradual, sustainable lifestyle changes',
          'Consider working with a registered dietitian'
        ]);
      }
    }
  };

  const getBMIColor = () => {
    if (!bmi) return '#6B7280';
    const bmiValue = parseFloat(bmi);
    
    if (bmiValue < 18.5) return '#F59E0B'; // Orange for underweight
    if (bmiValue < 25) return '#22C55E'; // Green for normal
    if (bmiValue < 30) return '#F59E0B'; // Orange for overweight
    return '#EF4444'; // Red for obese
  };

  const formatActivityLevel = (level) => {
    if (!level) return 'Not specified';
    return level.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatGender = (gender) => {
    if (!gender) return 'Not specified';
    return gender.charAt(0).toUpperCase() + gender.slice(1);
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            if (onLogout) {
              onLogout();
            }
          }
        }
      ]
    );
  };

  const handleEditProfile = () => {
    Alert.alert(
      'Edit Profile',
      'This feature will be available in the next update.',
      [{ text: 'OK' }]
    );
  };

  const ProfileCard = ({ title, children, style = {} }) => (
    <View style={[styles.profileCard, style]}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );

  const InfoRow = ({ label, value, icon }) => (
    <View style={styles.infoRow}>
      <View style={styles.infoLeft}>
        {icon && <Text style={styles.infoIcon}>{icon}</Text>}
        <Text style={styles.infoLabel}>{label}</Text>
      </View>
      <Text style={styles.infoValue}>{value || 'Not provided'}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.profileHeader}>
          <FyxlifeLogo size={60} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userData?.name || 'User'}</Text>
            <Text style={styles.userSubtitle}>Fyxlife Member</Text>
          </View>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={handleEditProfile}
          >
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        {/* Basic Information */}
        <ProfileCard title="Personal Information">
          <InfoRow label="Full Name" value={userData?.name} icon="👤" />
          <InfoRow label="Age" value={userData?.age ? `${userData.age} years` : null} icon="🎂" />
          <InfoRow label="Gender" value={formatGender(userData?.gender)} icon="⚧" />
          <InfoRow label="Phone" value={userData?.phone} icon="📱" />
          <InfoRow 
            label="Activity Level" 
            value={formatActivityLevel(userData?.activityLevel)} 
            icon="🏃" 
          />
        </ProfileCard>

        {/* Physical Stats */}
        <ProfileCard title="Physical Statistics">
          <InfoRow 
            label="Height" 
            value={userData?.height ? `${userData.height} cm` : null} 
            icon="📏" 
          />
          <InfoRow 
            label="Weight" 
            value={userData?.weight ? `${userData.weight} kg` : null} 
            icon="⚖" 
          />
          
          {bmi && (
            <View style={styles.bmiContainer}>
              <View style={styles.bmiHeader}>
                <Text style={styles.bmiLabel}>Body Mass Index (BMI)</Text>
                <View style={[styles.bmiBadge, { backgroundColor: getBMIColor() + '20' }]}>
                  <Text style={[styles.bmiValue, { color: getBMIColor() }]}>
                    {bmi}
                  </Text>
                </View>
              </View>
              <Text style={[styles.bmiCategory, { color: getBMIColor() }]}>
                {bmiCategory}
              </Text>
              
              {/* BMI Scale */}
              <View style={styles.bmiScale}>
                <View style={styles.bmiScaleBar}>
                  <View style={[styles.bmiSegment, { backgroundColor: '#F59E0B', flex: 18.5 }]} />
                  <View style={[styles.bmiSegment, { backgroundColor: '#22C55E', flex: 6.5 }]} />
                  <View style={[styles.bmiSegment, { backgroundColor: '#F59E0B', flex: 5 }]} />
                  <View style={[styles.bmiSegment, { backgroundColor: '#EF4444', flex: 10 }]} />
                </View>
                <View style={styles.bmiLabels}>
                  <Text style={styles.bmiScaleLabel}>Under</Text>
                  <Text style={styles.bmiScaleLabel}>Normal</Text>
                  <Text style={styles.bmiScaleLabel}>Over</Text>
                  <Text style={styles.bmiScaleLabel}>Obese</Text>
                </View>
              </View>
            </View>
          )}
        </ProfileCard>

        {/* BMI Recommendations */}
        {bmiSuggestions.length > 0 && (
          <ProfileCard title="Health Recommendations">
            {bmiSuggestions.map((suggestion, index) => (
              <View key={index} style={styles.suggestionItem}>
                <View style={styles.suggestionBullet} />
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </View>
            ))}
          </ProfileCard>
        )}

        {/* Health Metrics Summary */}
        <ProfileCard title="Health Overview">
          <View style={styles.metricsGrid}>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>3</Text>
              <Text style={styles.metricLabel}>Day Streak</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>72</Text>
              <Text style={styles.metricLabel}>Goals Completed</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>46%</Text>
              <Text style={styles.metricLabel}>Monthly Progress</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricValue}>Medium</Text>
              <Text style={styles.metricLabel}>Health Risk</Text>
            </View>
          </View>
        </ProfileCard>

        {/* App Settings */}
        <ProfileCard title="Application Settings">
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🔔</Text>
            <Text style={styles.settingText}>Notification Preferences</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>🎯</Text>
            <Text style={styles.settingText}>Goal Settings</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>📊</Text>
            <Text style={styles.settingText}>Data & Privacy</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingIcon}>❓</Text>
            <Text style={styles.settingText}>Help & Support</Text>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </ProfileCard>

        {/* About */}
        <ProfileCard title="About">
          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>App Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
          <View style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Member Since</Text>
            <Text style={styles.aboutValue}>September 2025</Text>
          </View>
          <TouchableOpacity style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Terms & Conditions</Text>
            <Text style={styles.aboutLink}>View ›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.aboutItem}>
            <Text style={styles.aboutLabel}>Privacy Policy</Text>
            <Text style={styles.aboutLink}>View ›</Text>
          </TouchableOpacity>
        </ProfileCard>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
    marginLeft: 16,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  userSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  editButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  editButtonText: {
    fontSize: 14,
    color: '#1B5E20',
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  profileCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoIcon: {
    fontSize: 18,
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  infoLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '600',
  },
  bmiContainer: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  bmiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bmiLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  bmiBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  bmiValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bmiCategory: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 16,
  },
  bmiScale: {
    marginTop: 8,
  },
  bmiScaleBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  bmiSegment: {
    height: '100%',
  },
  bmiLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  bmiScaleLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  suggestionBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1B5E20',
    marginTop: 6,
    marginRight: 12,
  },
  suggestionText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    flex: 1,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  metricItem: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  settingIcon: {
    fontSize: 18,
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  settingText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  settingArrow: {
    fontSize: 18,
    color: '#9CA3AF',
  },
  aboutItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  aboutLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  aboutValue: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  aboutLink: {
    fontSize: 14,
    color: '#1B5E20',
    fontWeight: '500',
  },
  logoutContainer: {
    marginVertical: 24,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  logoutIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  logoutText: {
    fontSize: 16,
    color: '#DC2626',
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 100,
  },
});

export default ProfileScreen;