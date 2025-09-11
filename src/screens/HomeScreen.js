import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import FyxlifeLogo from '../components/common/FyxlifeLogo';

const HomeScreen = ({ userData }) => {
  const [todayGoals, setTodayGoals] = useState([]);
  const [streakCount, setStreakCount] = useState(3);

  useEffect(() => {
    // Initialize goals based on user's activity level
    initializeGoals();
  }, [userData]);

  const initializeGoals = () => {
    const baseGoals = [
      { 
        id: 1, 
        title: 'Morning Walk', 
        target: 20, 
        progress: 15, 
        unit: 'min', 
        icon: 'walk',
        type: 'timer',
        completed: false,
        increment: 5
      },
      { 
        id: 2, 
        title: 'Water Intake', 
        target: 8, 
        progress: 5, 
        unit: 'glasses', 
        icon: 'water',
        type: 'counter',
        completed: false,
        increment: 1
      },
      { 
        id: 3, 
        title: 'Sleep', 
        target: 8, 
        progress: 7.5, 
        unit: 'hours', 
        icon: 'sleep',
        type: 'timer',
        completed: false,
        increment: 0.5
      },
      { 
        id: 4, 
        title: 'Meditation', 
        target: 10, 
        progress: 10, 
        unit: 'min', 
        icon: 'meditation',
        type: 'timer',
        completed: true,
        increment: 5
      },
      { 
        id: 5, 
        title: 'Healthy Meals', 
        target: 3, 
        progress: 2, 
        unit: 'meals', 
        icon: 'meal',
        type: 'counter',
        completed: false,
        increment: 1
      },
    ];
    setTodayGoals(baseGoals);
  };

  const updateGoalProgress = (goalId, increment) => {
    setTodayGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        let newProgress = goal.progress + increment;
        newProgress = Math.max(0, Math.min(newProgress, goal.target * 1.5)); // Allow 150% of target
        
        const completed = newProgress >= goal.target;
        
        return {
          ...goal,
          progress: newProgress,
          completed: completed
        };
      }
      return goal;
    }));
  };

  const toggleGoalComplete = (goalId) => {
    setTodayGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { 
            ...goal, 
            completed: !goal.completed, 
            progress: !goal.completed ? goal.target : Math.min(goal.progress, goal.target - goal.increment)
          }
        : goal
    ));
  };

  const getProgressPercentage = (progress, target) => {
    return Math.min((progress / target) * 100, 100);
  };

  const getCompletedCount = () => {
    return todayGoals.filter(goal => goal.completed).length;
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const renderIcon = (iconType, size = 24, color = '#6B7280') => {
    const iconStyle = {
      width: size,
      height: size,
      alignItems: 'center',
      justifyContent: 'center',
    };

    switch (iconType) {
      case 'walk':
        return (
          <View style={iconStyle}>
            <View style={[styles.walkIcon, { borderColor: color }]}>
              <View style={[styles.walkBody, { backgroundColor: color }]} />
              <View style={[styles.walkLeg1, { backgroundColor: color }]} />
              <View style={[styles.walkLeg2, { backgroundColor: color }]} />
            </View>
          </View>
        );
      
      case 'water':
        return (
          <View style={iconStyle}>
            <View style={[styles.waterDrop, { borderColor: color }]}>
              <View style={[styles.waterFill, { backgroundColor: color }]} />
            </View>
          </View>
        );
      
      case 'sleep':
        return (
          <View style={iconStyle}>
            <View style={[styles.sleepIcon, { borderColor: color }]}>
              <View style={[styles.sleepEye1, { backgroundColor: color }]} />
              <View style={[styles.sleepEye2, { backgroundColor: color }]} />
              <View style={[styles.sleepMouth, { borderColor: color }]} />
            </View>
          </View>
        );
      
      case 'meditation':
        return (
          <View style={iconStyle}>
            <View style={[styles.meditationIcon, { borderColor: color }]}>
              <View style={[styles.meditationBody, { backgroundColor: color }]} />
              <View style={[styles.meditationArm1, { backgroundColor: color }]} />
              <View style={[styles.meditationArm2, { backgroundColor: color }]} />
            </View>
          </View>
        );
      
      case 'meal':
        return (
          <View style={iconStyle}>
            <View style={[styles.mealPlate, { borderColor: color }]}>
              <View style={[styles.mealFood1, { backgroundColor: color }]} />
              <View style={[styles.mealFood2, { backgroundColor: color }]} />
              <View style={[styles.mealFood3, { backgroundColor: color }]} />
            </View>
          </View>
        );
      
      case 'fire':
        return (
          <View style={iconStyle}>
            <View style={styles.fireIcon}>
              <View style={[styles.fireFlame1, { backgroundColor: '#F59E0B' }]} />
              <View style={[styles.fireFlame2, { backgroundColor: '#EF4444' }]} />
              <View style={[styles.fireFlame3, { backgroundColor: '#F97316' }]} />
            </View>
          </View>
        );
      
      default:
        return <View style={iconStyle} />;
    }
  };

  const formatProgressDisplay = (progress, unit) => {
    if (unit === 'hours' && progress !== Math.floor(progress)) {
      const hours = Math.floor(progress);
      const minutes = Math.round((progress - hours) * 60);
      return `${hours}h ${minutes}m`;
    }
    return `${progress} ${unit}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{userData?.name || 'User'}!</Text>
          </View>
          <FyxlifeLogo size={50} />
        </View>
        
        {/* Streak Counter */}
        <View style={styles.streakContainer}>
          {renderIcon('fire', 20, '#92400E')}
          <Text style={styles.streakText}>You're on a {streakCount}-day streak!</Text>
        </View>
      </View>

      {/* Daily Summary Cards */}
      <View style={styles.summarySection}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{getCompletedCount()}</Text>
            <Text style={styles.summaryLabel}>Goals Completed</Text>
            <Text style={styles.summarySubtext}>Today</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{Math.round((getCompletedCount() / todayGoals.length) * 100)}%</Text>
            <Text style={styles.summaryLabel}>Daily Progress</Text>
            <Text style={styles.summarySubtext}>Keep it up!</Text>
          </View>
        </View>
      </View>

      {/* Today's Goals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Wellness Goals</Text>
        <View style={styles.goalsContainer}>
          {todayGoals.map((goal) => (
            <View
              key={goal.id}
              style={[
                styles.goalCard,
                goal.completed && styles.goalCardCompleted
              ]}
            >
              <View style={styles.goalHeader}>
                <View style={styles.goalTitleRow}>
                  {renderIcon(goal.icon, 28, goal.completed ? '#1B5E20' : '#6B7280')}
                  <View style={styles.goalInfo}>
                    <Text style={[
                      styles.goalTitle,
                      goal.completed && styles.goalTitleCompleted
                    ]}>
                      {goal.title}
                    </Text>
                    <Text style={styles.goalTarget}>
                      {formatProgressDisplay(goal.progress, goal.unit)} / {goal.target} {goal.unit}
                    </Text>
                  </View>
                </View>
                
                <TouchableOpacity
                  style={[
                    styles.checkBox,
                    goal.completed && styles.checkBoxCompleted
                  ]}
                  onPress={() => toggleGoalComplete(goal.id)}
                >
                  {goal.completed && (
                    <View style={styles.checkMark}>
                      <View style={styles.checkLine1} />
                      <View style={styles.checkLine2} />
                    </View>
                  )}
                </TouchableOpacity>
              </View>
              
              {/* Progress Bar */}
              <View style={styles.progressContainer}>
                <View 
                  style={[
                    styles.progressBar,
                    { width: `${getProgressPercentage(goal.progress, goal.target)}%` },
                    goal.completed && styles.progressBarCompleted
                  ]}
                />
              </View>
              
              <View style={styles.goalFooter}>
                <Text style={styles.progressText}>
                  {Math.round(getProgressPercentage(goal.progress, goal.target))}% Complete
                </Text>
                
                {/* Interactive Controls */}
                <View style={styles.controlsContainer}>
                  <TouchableOpacity
                    style={[styles.controlButton, styles.decrementButton]}
                    onPress={() => updateGoalProgress(goal.id, -goal.increment)}
                    disabled={goal.progress <= 0}
                  >
                    <View style={styles.minusIcon} />
                  </TouchableOpacity>
                  
                  <View style={styles.progressDisplay}>
                    <Text style={styles.progressDisplayText}>
                      {formatProgressDisplay(goal.progress, goal.unit)}
                    </Text>
                  </View>
                  
                  <TouchableOpacity
                    style={[styles.controlButton, styles.incrementButton]}
                    onPress={() => updateGoalProgress(goal.id, goal.increment)}
                  >
                    <View style={styles.plusIcon}>
                      <View style={styles.plusVertical} />
                      <View style={styles.plusHorizontal} />
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsRow}>
          <TouchableOpacity style={styles.quickActionCard}>
            <View style={styles.quickActionIcon}>
              <View style={styles.logIcon}>
                <View style={styles.logPaper} />
                <View style={styles.logPencil} />
              </View>
            </View>
            <Text style={styles.quickActionText}>Log Activity</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickActionCard}>
            <View style={styles.quickActionIcon}>
              <View style={styles.swapIcon}>
                <View style={styles.swapArrow1} />
                <View style={styles.swapArrow2} />
              </View>
            </View>
            <Text style={styles.quickActionText}>Swap Goal</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.quickActionCard}>
            <View style={styles.quickActionIcon}>
              <View style={styles.tipIcon}>
                <View style={styles.tipBulb} />
                <View style={styles.tipBase} />
              </View>
            </View>
            <Text style={styles.quickActionText}>Get Tips</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
  },
  userName: {
    fontSize: 24,
    color: '#1F2937',
    fontWeight: 'bold',
    marginTop: 4,
  },
  streakContainer: {
    backgroundColor: '#FEF3C7',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  streakText: {
    fontSize: 16,
    color: '#92400E',
    fontWeight: '600',
    marginLeft: 8,
  },
  summarySection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  summaryNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1B5E20',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '600',
    textAlign: 'center',
  },
  summarySubtext: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  goalsContainer: {
    gap: 16,
  },
  goalCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  goalCardCompleted: {
    backgroundColor: '#F0F9FF',
    borderWidth: 2,
    borderColor: '#1B5E20',
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  goalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  goalInfo: {
    flex: 1,
    marginLeft: 12,
  },
  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  goalTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  goalTarget: {
    fontSize: 14,
    color: '#6B7280',
  },
  checkBox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBoxCompleted: {
    backgroundColor: '#1B5E20',
    borderColor: '#1B5E20',
  },
  checkMark: {
    width: 12,
    height: 12,
    position: 'relative',
  },
  checkLine1: {
    position: 'absolute',
    width: 6,
    height: 2,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
    top: 6,
    left: 2,
  },
  checkLine2: {
    position: 'absolute',
    width: 10,
    height: 2,
    backgroundColor: 'white',
    borderRadius: 1,
    transform: [{ rotate: '-45deg' }],
    top: 4,
    left: 4,
  },
  progressContainer: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 16,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#1B5E20',
    borderRadius: 3,
    minWidth: 2,
  },
  progressBarCompleted: {
    backgroundColor: '#22C55E',
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
    flex: 1,
  },
  controlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  controlButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  decrementButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
  },
  incrementButton: {
    backgroundColor: '#F0F9FF',
    borderColor: '#1B5E20',
  },
  minusIcon: {
    width: 12,
    height: 2,
    backgroundColor: '#EF4444',
    borderRadius: 1,
  },
  plusIcon: {
    width: 12,
    height: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusVertical: {
    position: 'absolute',
    width: 2,
    height: 12,
    backgroundColor: '#1B5E20',
    borderRadius: 1,
  },
  plusHorizontal: {
    position: 'absolute',
    width: 12,
    height: 2,
    backgroundColor: '#1B5E20',
    borderRadius: 1,
  },
  progressDisplay: {
    minWidth: 80,
    alignItems: 'center',
  },
  progressDisplayText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  quickActionIcon: {
    width: 32,
    height: 32,
    marginBottom: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionText: {
    fontSize: 12,
    color: '#1F2937',
    fontWeight: '500',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 100,
  },

  // Custom Icon Styles
  walkIcon: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderRadius: 10,
    position: 'relative',
  },
  walkBody: {
    width: 6,
    height: 8,
    borderRadius: 3,
    position: 'absolute',
    top: 2,
    left: 5,
  },
  walkLeg1: {
    width: 2,
    height: 6,
    position: 'absolute',
    bottom: 1,
    left: 4,
  },
  walkLeg2: {
    width: 2,
    height: 4,
    position: 'absolute',
    bottom: 1,
    left: 8,
  },

  waterDrop: {
    width: 16,
    height: 20,
    borderRadius: 8,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    borderWidth: 2,
    position: 'relative',
    transform: [{ rotate: '45deg' }],
  },
  waterFill: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    borderRadius: 6,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },

  sleepIcon: {
    width: 20,
    height: 16,
    borderRadius: 10,
    borderWidth: 2,
    position: 'relative',
  },
  sleepEye1: {
    width: 2,
    height: 2,
    borderRadius: 1,
    position: 'absolute',
    top: 4,
    left: 5,
  },
  sleepEye2: {
    width: 2,
    height: 2,
    borderRadius: 1,
    position: 'absolute',
    top: 4,
    left: 11,
  },
  sleepMouth: {
    width: 6,
    height: 3,
    borderRadius: 3,
    borderWidth: 1,
    borderTopWidth: 0,
    position: 'absolute',
    bottom: 4,
    left: 6,
  },

  meditationIcon: {
    width: 18,
    height: 18,
    position: 'relative',
  },
  meditationBody: {
    width: 8,
    height: 12,
    borderRadius: 4,
    position: 'absolute',
    top: 3,
    left: 5,
  },
  meditationArm1: {
    width: 4,
    height: 2,
    borderRadius: 2,
    position: 'absolute',
    top: 6,
    left: 1,
  },
  meditationArm2: {
    width: 4,
    height: 2,
    borderRadius: 2,
    position: 'absolute',
    top: 6,
    right: 1,
  },

  mealPlate: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    position: 'relative',
  },
  mealFood1: {
    width: 4,
    height: 4,
    borderRadius: 2,
    position: 'absolute',
    top: 4,
    left: 4,
  },
  mealFood2: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    position: 'absolute',
    top: 6,
    right: 4,
  },
  mealFood3: {
    width: 6,
    height: 3,
    borderRadius: 1.5,
    position: 'absolute',
    bottom: 4,
    left: 6,
  },

  fireIcon: {
    width: 16,
    height: 20,
    position: 'relative',
  },
  fireFlame1: {
    width: 8,
    height: 12,
    borderRadius: 4,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    position: 'absolute',
    bottom: 0,
    left: 4,
  },
  fireFlame2: {
    width: 6,
    height: 8,
    borderRadius: 3,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    position: 'absolute',
    bottom: 2,
    left: 2,
  },
  fireFlame3: {
    width: 4,
    height: 6,
    borderRadius: 2,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    position: 'absolute',
    bottom: 1,
    right: 2,
  },

  // Quick Action Icons
  logIcon: {
    width: 20,
    height: 24,
    position: 'relative',
  },
  logPaper: {
    width: 16,
    height: 20,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#9CA3AF',
    borderRadius: 2,
    position: 'absolute',
    top: 2,
    left: 2,
  },
  logPencil: {
    width: 8,
    height: 2,
    backgroundColor: '#F59E0B',
    borderRadius: 1,
    position: 'absolute',
    top: 0,
    right: 0,
    transform: [{ rotate: '45deg' }],
  },

  swapIcon: {
    width: 20,
    height: 16,
    position: 'relative',
  },
  swapArrow1: {
    width: 12,
    height: 2,
    backgroundColor: '#1B5E20',
    borderRadius: 1,
    position: 'absolute',
    top: 3,
    left: 0,
  },
  swapArrow2: {
    width: 12,
    height: 2,
    backgroundColor: '#1B5E20',
    borderRadius: 1,
    position: 'absolute',
    bottom: 3,
    right: 0,
  },

  tipIcon: {
    width: 16,
    height: 20,
    position: 'relative',
  },
  tipBulb: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#F59E0B',
    position: 'absolute',
    top: 0,
    left: 2,
  },
  tipBase: {
    width: 8,
    height: 4,
    backgroundColor: '#9CA3AF',
    borderRadius: 2,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    position: 'absolute',
    bottom: 0,
    left: 4,
  },
});

export default HomeScreen;