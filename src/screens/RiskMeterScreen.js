import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const RiskMeterScreen = ({ userData }) => {
  const [selectedSystem, setSelectedSystem] = useState('overview');
  const [riskData, setRiskData] = useState({});

  useEffect(() => {
    initializeRiskData();
  }, [userData]);

  const initializeRiskData = () => {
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
          { name: 'Alzheimer\'s Disease', risk: 'Low', score: 15, factors: ['Age', 'Genetics'] },
          { name: 'Parkinson\'s Disease', risk: 'Low', score: 10, factors: ['Age', 'Environment'] },
          { name: 'Depression', risk: 'Medium', score: 40, factors: ['Stress', 'Sleep'] },
          { name: 'Anxiety Disorders', risk: 'Medium', score: 35, factors: ['Lifestyle', 'Stress'] }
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
    { key: 'overview', label: 'Overview' },
    { key: 'cardiovascular', label: 'Heart & Blood' },
    { key: 'metabolic', label: 'Metabolism' },
    { key: 'musculoskeletal', label: 'Bones & Joints' },
    { key: 'neurological', label: 'Brain & Mind' },
    { key: 'respiratory', label: 'Lungs & Airways' }
  ];

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return '#DC2626';
      case 'medium': return '#D97706';
      case 'low': return '#059669';
      default: return '#6B7280';
    }
  };

  const getRiskBackgroundColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return '#FEF2F2';
      case 'medium': return '#FFFBEB';
      case 'low': return '#ECFDF5';
      default: return '#F9FAFB';
    }
  };

  const renderSystemSelector = () => (
    <View style={styles.systemSelector}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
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
            <Text style={[
              styles.systemButtonText,
              selectedSystem === option.key && styles.systemButtonTextActive
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderRiskGauge = (score, size = 120) => {
    const radius = size / 2;
    const strokeWidth = 8;
    const normalizedRadius = radius - strokeWidth * 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDasharray = `${circumference} ${circumference}`;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
      <View style={[styles.gaugeContainer, { width: size, height: size }]}>
        <View style={styles.gaugeBackground}>
          <View style={[styles.gaugeCircle, { 
            width: size - strokeWidth, 
            height: size - strokeWidth,
            borderWidth: strokeWidth / 2,
            borderColor: '#E5E7EB'
          }]} />
          <View style={[styles.gaugeProgress, { 
            width: size - strokeWidth, 
            height: size - strokeWidth,
            borderWidth: strokeWidth / 2,
            borderColor: getRiskColor(score > 70 ? 'High' : score > 30 ? 'Medium' : 'Low'),
            transform: [{ rotate: '-90deg' }]
          }]} />
        </View>
        <View style={styles.gaugeCenter}>
          <Text style={styles.gaugeScore}>{score}</Text>
          <Text style={styles.gaugeLabel}>Risk Score</Text>
        </View>
      </View>
    );
  };

  const renderOverview = () => {
    const data = riskData.overview;
    if (!data) return null;

    return (
      <View style={styles.content}>
        {/* Overall Risk Assessment */}
        <View style={styles.overviewCard}>
          <Text style={styles.cardTitle}>Overall Health Risk</Text>
          <View style={styles.overviewContent}>
            {renderRiskGauge(data.riskScore, 140)}
            <View style={styles.overviewStats}>
              <View style={[styles.riskLevel, { backgroundColor: getRiskBackgroundColor(data.overallRisk) }]}>
                <Text style={styles.riskLevelLabel}>Current Risk Level</Text>
                <Text style={[styles.riskLevelValue, { color: getRiskColor(data.overallRisk) }]}>
                  {data.overallRisk}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Risk Distribution */}
        <View style={styles.distributionCard}>
          <Text style={styles.cardTitle}>Risk Distribution</Text>
          <View style={styles.distributionGrid}>
            <View style={styles.distributionItem}>
              <View style={[styles.distributionDot, { backgroundColor: '#DC2626' }]} />
              <Text style={styles.distributionNumber}>{data.highRiskAreas}</Text>
              <Text style={styles.distributionLabel}>High Risk</Text>
            </View>
            <View style={styles.distributionItem}>
              <View style={[styles.distributionDot, { backgroundColor: '#D97706' }]} />
              <Text style={styles.distributionNumber}>{data.mediumRiskAreas}</Text>
              <Text style={styles.distributionLabel}>Medium Risk</Text>
            </View>
            <View style={styles.distributionItem}>
              <View style={[styles.distributionDot, { backgroundColor: '#059669' }]} />
              <Text style={styles.distributionNumber}>{data.lowRiskAreas}</Text>
              <Text style={styles.distributionLabel}>Low Risk</Text>
            </View>
          </View>
        </View>

        {/* System Health Overview */}
        <View style={styles.systemOverviewCard}>
          <Text style={styles.cardTitle}>Health Systems</Text>
          {systemOptions.slice(1).map((system) => {
            const systemData = riskData[system.key];
            if (!systemData) return null;
            
            return (
              <TouchableOpacity
                key={system.key}
                style={styles.systemOverviewItem}
                onPress={() => setSelectedSystem(system.key)}
              >
                <View style={styles.systemInfo}>
                  <Text style={styles.systemName}>{system.label}</Text>
                  <View style={styles.systemRiskContainer}>
                    <View style={[styles.riskIndicator, { backgroundColor: getRiskColor(systemData.overallRisk) }]} />
                    <Text style={styles.systemRisk}>{systemData.overallRisk} Risk</Text>
                  </View>
                </View>
                <View style={styles.systemScore}>
                  <Text style={[styles.systemScoreText, { color: getRiskColor(systemData.overallRisk) }]}>
                    {systemData.riskScore}
                  </Text>
                  <View style={styles.chevronRight} />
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
        <View style={[styles.systemDetailHeader, { backgroundColor: getRiskBackgroundColor(data.overallRisk) }]}>
          <View style={styles.systemDetailInfo}>
            <Text style={styles.systemDetailTitle}>{selectedSystemInfo?.label}</Text>
            <Text style={styles.systemDetailSubtitle}>Health System Assessment</Text>
          </View>
          <View style={styles.systemDetailScore}>
            <Text style={[styles.systemDetailScoreText, { color: getRiskColor(data.overallRisk) }]}>
              {data.riskScore}
            </Text>
            <Text style={styles.systemDetailScoreLabel}>Risk Score</Text>
          </View>
        </View>

        {/* Risk Level Summary */}
        <View style={styles.riskSummaryCard}>
          <Text style={styles.cardTitle}>Risk Assessment</Text>
          <View style={styles.riskSummaryContent}>
            <View style={[styles.riskBadgeLarge, { 
              backgroundColor: getRiskBackgroundColor(data.overallRisk),
              borderColor: getRiskColor(data.overallRisk)
            }]}>
              <Text style={[styles.riskBadgeText, { color: getRiskColor(data.overallRisk) }]}>
                {data.overallRisk.toUpperCase()} RISK
              </Text>
            </View>
            <View style={styles.riskProgressBar}>
              <View 
                style={[
                  styles.riskProgress,
                  { 
                    width: `${data.riskScore}%`,
                    backgroundColor: getRiskColor(data.overallRisk)
                  }
                ]}
              />
            </View>
            <Text style={styles.riskProgressText}>{data.riskScore}/100 Risk Points</Text>
          </View>
        </View>

        {/* Conditions List */}
        <View style={styles.conditionsCard}>
          <Text style={styles.cardTitle}>Specific Conditions</Text>
          {data.conditions.map((condition, index) => (
            <View key={index} style={styles.conditionItem}>
              <View style={styles.conditionHeader}>
                <Text style={styles.conditionName}>{condition.name}</Text>
                <View style={[styles.riskBadgeSmall, { backgroundColor: getRiskBackgroundColor(condition.risk) }]}>
                  <Text style={[styles.riskBadgeSmallText, { color: getRiskColor(condition.risk) }]}>
                    {condition.risk}
                  </Text>
                </View>
              </View>
              
              <View style={styles.conditionProgress}>
                <View style={styles.conditionProgressBar}>
                  <View 
                    style={[
                      styles.conditionProgressFill,
                      { 
                        width: `${condition.score}%`,
                        backgroundColor: getRiskColor(condition.risk)
                      }
                    ]}
                  />
                </View>
                <Text style={styles.conditionScore}>{condition.score}%</Text>
              </View>

              <View style={styles.factorsContainer}>
                <Text style={styles.factorsLabel}>Key Factors:</Text>
                <View style={styles.factorsList}>
                  {condition.factors.map((factor, factorIndex) => (
                    <View key={factorIndex} style={styles.factorChip}>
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
              <View style={styles.recommendationContent}>
                <Text style={styles.recommendationTitle}>{rec.title}</Text>
                <Text style={styles.recommendationDescription}>{rec.description}</Text>
              </View>
              <View style={styles.recommendationAction}>
                <Text style={styles.actionText}>Learn More</Text>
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
          title: 'Increase Cardio Exercise',
          description: 'Aim for 150 minutes of moderate aerobic activity per week to strengthen your heart'
        },
        {
          title: 'Heart-Healthy Diet',
          description: 'Reduce saturated fats and increase omega-3 rich foods like fish and nuts'
        },
        {
          title: 'Stress Management',
          description: 'Practice meditation, yoga, or deep breathing to help lower blood pressure'
        }
      ],
      metabolic: [
        {
          title: 'Weight Management',
          description: 'Maintain a healthy BMI through balanced nutrition and regular exercise'
        },
        {
          title: 'Blood Sugar Control',
          description: 'Choose complex carbohydrates and monitor portion sizes to stabilize glucose'
        },
        {
          title: 'Stay Hydrated',
          description: 'Drink plenty of water throughout the day to support metabolic processes'
        }
      ],
      musculoskeletal: [
        {
          title: 'Strength Training',
          description: 'Include resistance exercises 2-3 times per week to maintain muscle and bone density'
        },
        {
          title: 'Bone Health',
          description: 'Ensure adequate calcium and vitamin D intake through diet and supplements'
        },
        {
          title: 'Flexibility & Mobility',
          description: 'Regular stretching and movement to maintain joint range of motion'
        }
      ],
      neurological: [
        {
          title: 'Quality Sleep',
          description: 'Aim for 7-9 hours of quality sleep nightly to support brain health and recovery'
        },
        {
          title: 'Mental Stimulation',
          description: 'Engage in puzzles, reading, or learning new skills to maintain cognitive function'
        },
        {
          title: 'Social Connection',
          description: 'Maintain strong relationships and community involvement for mental wellbeing'
        }
      ],
      respiratory: [
        {
          title: 'Avoid Air Pollutants',
          description: 'Minimize exposure to smoke, dust, and other environmental irritants'
        },
        {
          title: 'Breathing Exercises',
          description: 'Practice deep breathing techniques to improve lung capacity and function'
        },
        {
          title: 'Indoor Air Quality',
          description: 'Ensure good ventilation and consider air purifiers for your living space'
        }
      ]
    };

    return recommendations[system] || [];
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Health Risk Assessment</Text>
        <Text style={styles.headerSubtitle}>
          Understanding your personalized health risks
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  systemButtonActive: {
    backgroundColor: '#1B5E20',
    borderColor: '#1B5E20',
  },
  systemButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  systemButtonTextActive: {
    color: 'white',
    fontWeight: '600',
  },
  scrollContainer: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  
  // Card Styles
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
  overviewContent: {
    alignItems: 'center',
  },
  overviewStats: {
    marginTop: 24,
    width: '100%',
  },
  
  // Gauge Styles
  gaugeContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeBackground: {
    position: 'absolute',
  },
  gaugeCircle: {
    borderRadius: 100,
  },
  gaugeProgress: {
    borderRadius: 100,
    borderRightColor: 'transparent',
    borderBottomColor: 'transparent',
    position: 'absolute',
  },
  gaugeCenter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gaugeScore: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  gaugeLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  
  // Risk Level Styles
  riskLevel: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  riskLevelLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
  },
  riskLevelValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  
  // Distribution Styles
  distributionCard: {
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
  distributionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  distributionItem: {
    alignItems: 'center',
    flex: 1,
  },
  distributionDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 12,
  },
  distributionNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  distributionLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  
  // System Overview Styles
  systemOverviewCard: {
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
  systemOverviewItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  systemInfo: {
    flex: 1,
  },
  systemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  systemRiskContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  riskIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  systemRisk: {
    fontSize: 14,
    color: '#6B7280',
  },
  systemScore: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  systemScoreText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 12,
  },
  chevronRight: {
    width: 6,
    height: 10,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: '#9CA3AF',
    transform: [{ rotate: '45deg' }],
  },
  
  // System Detail Styles
  systemDetailHeader: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  systemDetailInfo: {
    flex: 1,
  },
  systemDetailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  systemDetailSubtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  systemDetailScore: {
    alignItems: 'center',
  },
  systemDetailScoreText: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  systemDetailScoreLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  
  // Risk Summary Styles
  riskSummaryCard: {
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
  riskSummaryContent: {
    alignItems: 'center',
  },
  riskBadgeLarge: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 2,
    marginBottom: 20,
  },
  riskBadgeText: {
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  riskProgressBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 12,
  },
  riskProgress: {
    height: '100%',
    borderRadius: 4,
  },
  riskProgressText: {
    fontSize: 14,
    color: '#6B7280',
  },
  
  // Conditions Styles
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
    paddingBottom: 20,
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
  riskBadgeSmall: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  riskBadgeSmallText: {
    fontSize: 12,
    fontWeight: '600',
  },
  conditionProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  conditionProgressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginRight: 12,
  },
  conditionProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  conditionScore: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    minWidth: 40,
    textAlign: 'right',
  },
  factorsContainer: {
    marginTop: 8,
  },
  factorsLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 8,
    fontWeight: '500',
  },
  factorsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  factorChip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  factorText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  // Recommendations Styles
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
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  recommendationContent: {
    flex: 1,
    marginRight: 16,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  recommendationDescription: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  recommendationAction: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionText: {
    fontSize: 12,
    color: '#1B5E20',
    fontWeight: '600',
  },
  
  // Bottom Spacing
  bottomSpacing: {
    height: 40,
  },
});

export default RiskMeterScreen;