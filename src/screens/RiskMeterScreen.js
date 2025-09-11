import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const RiskMeterScreen = ({ userData }) => {
  const [selectedSystem, setSelectedSystem] = useState('overview');
  const [riskData, setRiskData] = useState({});

  useEffect(() => {
    // Initialize risk data based on user profile
    initializeRiskData();
  }, [userData]);

  const initializeRiskData = () => {
    // Simulate risk assessment for a moderately healthy user in their late 30s
    const baseAge = userData?.age || 38;
    const activityLevel = userData?.activityLevel || 'moderately-active';
    
    const risks = {
      overview: {
        overallRisk: 'Medium',
        riskScore: 45,
        highRiskAreas: 2,
        mediumRiskAreas: 4,
        lowRiskAreas: 6
      },
      cardiovascular: {
        overallRisk: 'Medium',
        riskScore: 55,
        conditions: [
          { name: 'Heart Disease', risk: 'Medium', score: 40, factors: ['Age', 'Activity Level'] },
          { name: 'Hypertension', risk: 'Low', score: 25, factors: ['Diet', 'Exercise'] },
          { name: 'Stroke', risk: 'Low', score: 20, factors: ['Age', 'Blood Pressure'] },
          { name: 'High Cholesterol', risk: 'Medium', score: 45, factors: ['Diet', 'Genetics'] }
        ]
      },
      metabolic: {
        overallRisk: 'Medium',
        riskScore: 50,
        conditions: [
          { name: 'Type 2 Diabetes', risk: 'Medium', score: 35, factors: ['Age', 'Weight'] },
          { name: 'Metabolic Syndrome', risk: 'Medium', score: 40, factors: ['Activity', 'Diet'] },
          { name: 'Obesity', risk: 'Low', score: 20, factors: ['Exercise', 'Nutrition'] },
          { name: 'Fatty Liver', risk: 'Low', score: 25, factors: ['Diet', 'Alcohol'] }
        ]
      },
      musculoskeletal: {
        overallRisk: 'Low',
        riskScore: 30,
        conditions: [
          { name: 'Osteoarthritis', risk: 'Low', score: 30, factors: ['Age', 'Joint Health'] },
          { name: 'Osteoporosis', risk: 'Low', score: 20, factors: ['Age', 'Calcium'] },
          { name: 'Back Pain', risk: 'Medium', score: 45, factors: ['Posture', 'Activity'] },
          { name: 'Joint Injuries', risk: 'Low', score: 25, factors: ['Exercise', 'Age'] }
        ]
      },
      neurological: {
        overallRisk: 'Low',
        riskScore: 25,
        conditions: [
          { name: 'Alzheimer\'s', risk: 'Low', score: 15, factors: ['Age', 'Genetics'] },
          { name: 'Parkinson\'s', risk: 'Low', score: 10, factors: ['Age', 'Environment'] },
          { name: 'Depression', risk: 'Medium', score: 40, factors: ['Stress', 'Sleep'] },
          { name: 'Anxiety', risk: 'Medium', score: 35, factors: ['Lifestyle', 'Stress'] }
        ]
      },
      respiratory: {
        overallRisk: 'Low',
        riskScore: 20,
        conditions: [
          { name: 'Asthma', risk: 'Low', score: 15, factors: ['Environment', 'Allergies'] },
          { name: 'COPD', risk: 'Low', score: 10, factors: ['Smoking', 'Air Quality'] },
          { name: 'Sleep Apnea', risk: 'Low', score: 25, factors: ['Weight', 'Age'] },
          { name: 'Lung Cancer', risk: 'Low', score: 5, factors: ['Smoking', 'Environment'] }
        ]
      }
    };

    setRiskData(risks);
  };

  const systemOptions = [
    { key: 'overview', label: 'Overview', icon: '📊' },
    { key: 'cardiovascular', label: 'Cardiovascular', icon: '❤️' },
    { key: 'metabolic', label: 'Metabolic', icon: '⚡' },
    { key: 'musculoskeletal', label: 'Musculoskeletal', icon: '🦴' },
    { key: 'neurological', label: 'Neurological', icon: '🧠' },
    { key: 'respiratory', label: 'Respiratory', icon: '🫁' }
  ];

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return '#EF4444';
      case 'medium': return '#F59E0B';
      case 'low': return '#22C55E';
      default: return '#6B7280';
    }
  };

  const getRiskBackgroundColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return '#FEF2F2';
      case 'medium': return '#FFFBEB';
      case 'low': return '#F0FDF4';
      default: return '#F9FAFB';
    }
  };

  const renderSystemSelector = () => (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      style={styles.systemSelector}
      contentContainerStyle={styles.systemSelectorContent}
    >
      {systemOptions.map((option) => (
        <TouchableOpacity
          key={option.key}
          style={[
            styles.systemButton,
            selectedSystem === option.key && styles.systemButtonActive
          ]}
          onPress={() => setSelectedSystem(option.key)}
        >
          <Text style={styles.systemIcon}>{option.icon}</Text>
          <Text style={[
            styles.systemButtonText,
            selectedSystem === option.key && styles.systemButtonTextActive
          ]}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  const renderOverview = () => {
    const data = riskData.overview;
    if (!data) return null;

    return (
      <View style={styles.content}>
        {/* Overall Risk Score */}
        <View style={styles.overviewCard}>
          <Text style={styles.cardTitle}>Overall Health Risk Assessment</Text>
          <View style={styles.riskScoreContainer}>
            <View style={styles.riskGauge}>
              <View style={[
                styles.riskGaugeArc,
                { 
                  borderColor: getRiskColor(data.overallRisk),
                  transform: [{ rotate: `${(data.riskScore / 100) * 180}deg` }]
                }
              ]} />
              <View style={styles.riskScoreCenter}>
                <Text style={styles.riskScoreNumber}>{data.riskScore}</Text>
                <Text style={styles.riskScoreLabel}>Risk Score</Text>
              </View>
            </View>
            <View style={styles.riskLegend}>
              <View style={styles.riskLegendItem}>
                <View style={[styles.riskDot, { backgroundColor: '#22C55E' }]} />
                <Text style={styles.riskLegendText}>Low Risk (0-30)</Text>
              </View>
              <View style={styles.riskLegendItem}>
                <View style={[styles.riskDot, { backgroundColor: '#F59E0B' }]} />
                <Text style={styles.riskLegendText}>Medium Risk (31-70)</Text>
              </View>
              <View style={styles.riskLegendItem}>
                <View style={[styles.riskDot, { backgroundColor: '#EF4444' }]} />
                <Text style={styles.riskLegendText}>High Risk (71-100)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Risk Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.cardTitle}>Risk Areas Summary</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{data.highRiskAreas}</Text>
              <Text style={styles.summaryLabel}>High Risk</Text>
              <View style={[styles.summaryBar, { backgroundColor: '#EF4444' }]} />
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{data.mediumRiskAreas}</Text>
              <Text style={styles.summaryLabel}>Medium Risk</Text>
              <View style={[styles.summaryBar, { backgroundColor: '#F59E0B' }]} />
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNumber}>{data.lowRiskAreas}</Text>
              <Text style={styles.summaryLabel}>Low Risk</Text>
              <View style={[styles.summaryBar, { backgroundColor: '#22C55E' }]} />
            </View>
          </View>
        </View>

        {/* Quick System Overview */}
        <View style={styles.quickOverviewCard}>
          <Text style={styles.cardTitle}>System Health Overview</Text>
          {systemOptions.slice(1).map((system) => {
            const systemData = riskData[system.key];
            if (!systemData) return null;
            
            return (
              <TouchableOpacity
                key={system.key}
                style={styles.quickSystemItem}
                onPress={() => setSelectedSystem(system.key)}
              >
                <View style={styles.quickSystemInfo}>
                  <Text style={styles.systemIcon}>{system.icon}</Text>
                  <View style={styles.quickSystemText}>
                    <Text style={styles.quickSystemName}>{system.label}</Text>
                    <Text style={styles.quickSystemRisk}>
                      Overall Risk: {systemData.overallRisk}
                    </Text>
                  </View>
                </View>
                <View style={styles.quickSystemScore}>
                  <Text style={[
                    styles.quickScoreText,
                    { color: getRiskColor(systemData.overallRisk) }
                  ]}>
                    {systemData.riskScore}
                  </Text>
                  <Text style={styles.quickScoreArrow}>→</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  const renderSystemDetail = () => {
    const data = riskData[selectedSystem];
    if (!data || !data.conditions) return null;

    const selectedSystemInfo = systemOptions.find(s => s.key === selectedSystem);

    return (
      <View style={styles.content}>
        {/* System Header */}
        <View style={[
          styles.systemHeaderCard,
          { backgroundColor: getRiskBackgroundColor(data.overallRisk) }
        ]}>
          <View style={styles.systemHeader}>
            <Text style={styles.systemHeaderIcon}>{selectedSystemInfo?.icon}</Text>
            <View style={styles.systemHeaderInfo}>
              <Text style={styles.systemHeaderTitle}>{selectedSystemInfo?.label} System</Text>
              <Text style={styles.systemHeaderRisk}>
                Overall Risk: {data.overallRisk}
              </Text>
            </View>
            <View style={styles.systemScore}>
              <Text style={[
                styles.systemScoreNumber,
                { color: getRiskColor(data.overallRisk) }
              ]}>
                {data.riskScore}
              </Text>
            </View>
          </View>
        </View>

        {/* Conditions List */}
        <View style={styles.conditionsCard}>
          <Text style={styles.cardTitle}>Specific Conditions</Text>
          {data.conditions.map((condition, index) => (
            <View key={index} style={styles.conditionItem}>
              <View style={styles.conditionHeader}>
                <Text style={styles.conditionName}>{condition.name}</Text>
                <View style={[
                  styles.riskBadge,
                  { 
                    backgroundColor: getRiskBackgroundColor(condition.risk),
                    borderColor: getRiskColor(condition.risk)
                  }
                ]}>
                  <Text style={[
                    styles.riskBadgeText,
                    { color: getRiskColor(condition.risk) }
                  ]}>
                    {condition.risk} Risk
                  </Text>
                </View>
              </View>
              
              <View style={styles.conditionScore}>
                <Text style={styles.conditionScoreLabel}>Risk Score: {condition.score}/100</Text>
                <View style={styles.conditionProgressBar}>
                  <View 
                    style={[
                      styles.conditionProgress,
                      { 
                        width: `${condition.score}%`,
                        backgroundColor: getRiskColor(condition.risk)
                      }
                    ]}
                  />
                </View>
              </View>

              <View style={styles.factorsContainer}>
                <Text style={styles.factorsLabel}>Key Risk Factors:</Text>
                <View style={styles.factorsList}>
                  {condition.factors.map((factor, factorIndex) => (
                    <View key={factorIndex} style={styles.factorTag}>
                      <Text style={styles.factorText}>{factor}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Recommendations */}
        <View style={styles.recommendationsCard}>
          <Text style={styles.cardTitle}>Personalized Recommendations</Text>
          {getRecommendations(selectedSystem).map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Text style={styles.recommendationIcon}>{rec.icon}</Text>
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>{rec.title}</Text>
                <Text style={styles.recommendationText}>{rec.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const getRecommendations = (system) => {
    const recommendations = {
      cardiovascular: [
        {
          icon: '🏃‍♀️',
          title: 'Increase Cardio Exercise',
          description: 'Aim for 150 minutes of moderate aerobic activity per week'
        },
        {
          icon: '🥗',
          title: 'Heart-Healthy Diet',
          description: 'Reduce saturated fats and increase omega-3 rich foods'
        },
        {
          icon: '🧘‍♀️',
          title: 'Stress Management',
          description: 'Practice meditation or yoga to lower blood pressure'
        }
      ],
      metabolic: [
        {
          icon: '⚖️',
          title: 'Weight Management',
          description: 'Maintain a healthy BMI through balanced nutrition'
        },
        {
          icon: '🍎',
          title: 'Blood Sugar Control',
          description: 'Choose complex carbs and monitor portion sizes'
        },
        {
          icon: '💧',
          title: 'Stay Hydrated',
          description: 'Drink plenty of water to support metabolism'
        }
      ],
      musculoskeletal: [
        {
          icon: '💪',
          title: 'Strength Training',
          description: 'Include resistance exercises 2-3 times per week'
        },
        {
          icon: '🦴',
          title: 'Bone Health',
          description: 'Ensure adequate calcium and vitamin D intake'
        },
        {
          icon: '🧘‍♀️',
          title: 'Flexibility',
          description: 'Regular stretching to maintain joint mobility'
        }
      ],
      neurological: [
        {
          icon: '😴',
          title: 'Quality Sleep',
          description: 'Aim for 7-9 hours of quality sleep nightly'
        },
        {
          icon: '🧠',
          title: 'Mental Stimulation',
          description: 'Engage in puzzles, reading, or learning new skills'
        },
        {
          icon: '🤝',
          title: 'Social Connection',
          description: 'Maintain strong social relationships and community ties'
        }
      ],
      respiratory: [
        {
          icon: '🚫',
          title: 'Avoid Pollutants',
          description: 'Minimize exposure to smoke and air pollution'
        },
        {
          icon: '🌿',
          title: 'Deep Breathing',
          description: 'Practice breathing exercises to improve lung capacity'
        },
        {
          icon: '🏠',
          title: 'Air Quality',
          description: 'Ensure good ventilation and clean air at home'
        }
      ]
    };

    return recommendations[system] || [];
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Risk-o-meter</Text>
        <Text style={styles.headerSubtitle}>
          Your personalized health risk assessment
        </Text>
      </View>

      {/* System Selector */}
      {renderSystemSelector()}

      {/* Content */}
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {selectedSystem === 'overview' ? renderOverview() : renderSystemDetail()}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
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
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  systemSelector: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  systemSelectorContent: {
    paddingHorizontal: 24,
    gap: 12,
  },
  systemButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    minWidth: 100,
  },
  systemButtonActive: {
    backgroundColor: '#1B5E20',
  },
  systemIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  systemButtonText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  systemButtonTextActive: {
    color: 'white',
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  // Overview Styles
  overviewCard: {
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
  riskScoreContainer: {
    alignItems: 'center',
  },
  riskGauge: {
    width: 160,
    height: 80,
    marginBottom: 24,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  riskGaugeArc: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 8,
    borderColor: '#E5E7EB',
    borderBottomColor: 'transparent',
    borderLeftColor: 'transparent',
    position: 'absolute',
  },
  riskScoreCenter: {
    alignItems: 'center',
    marginTop: 20,
  },
  riskScoreNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  riskScoreLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  riskLegend: {
    gap: 8,
  },
  riskLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riskDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  riskLegendText: {
    fontSize: 12,
    color: '#6B7280',
  },
  summaryCard: {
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
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  summaryBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  quickOverviewCard: {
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
  quickSystemItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  quickSystemInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  quickSystemText: {
    marginLeft: 12,
    flex: 1,
  },
  quickSystemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  quickSystemRisk: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  quickSystemScore: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quickScoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  quickScoreArrow: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  // System Detail Styles
  systemHeaderCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  systemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  systemHeaderIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  systemHeaderInfo: {
    flex: 1,
  },
  systemHeaderTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  systemHeaderRisk: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  systemScore: {
    alignItems: 'center',
  },
  systemScoreNumber: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  conditionsCard: {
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
  conditionItem: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  conditionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  conditionName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  riskBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  conditionScore: {
    marginBottom: 16,
  },
  conditionScoreLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  conditionProgressBar: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  conditionProgress: {
    height: '100%',
    borderRadius: 4,
  },
  factorsContainer: {
    marginTop: 8,
  },
  factorsLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  factorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  factorTag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  factorText: {
    fontSize: 12,
    color: '#6B7280',
  },
  recommendationsCard: {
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
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  recommendationIcon: {
    fontSize: 24,
    marginRight: 16,
    marginTop: 4,
  },
  recommendationContent: {
    flex: 1,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  recommendationText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 100,
  },
});

export default RiskMeterScreen;