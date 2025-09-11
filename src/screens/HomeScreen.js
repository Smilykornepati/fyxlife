import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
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
      { id: 1, title: 'Morning Walk', target: '20 min', progress: 15, unit: 'min', icon: '🚶‍♀️', completed: false },
      { id: 2, title: 'Water Intake', target: '8 glasses', progress: 5, unit: 'glasses', icon: '💧', completed: false },
      { id: 3, title: 'Sleep', target: '8 hours', progress: 7.5, unit: 'hours', icon: '😴', completed: false },
      { id: 4, title: 'Meditation', target: '10 min', progress: 10, unit: 'min', icon: '🧘‍♀️', completed: true },
      { id: 5, title: 'Healthy Meals', target: '3 meals', progress: 2, unit: 'meals', icon: '🥗', completed: false },
    ];
    setTodayGoals(baseGoals);
  };

  const toggleGoal = (goalId) => {
    setTodayGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, completed: !goal.completed, progress: !goal.completed ? goal.target : 0 }
        : goal
    ));
  };

  const getProgressPercentage = (progress, target) => {
    const targetNum = parseFloat(target);
    const progressNum = parseFloat(progress);
    return Math.min((progressNum / targetNum) * 100, 100);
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
          <Text style={styles.streakText}>🔥 You're on a {streakCount}-day streak!</Text>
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
            <TouchableOpacity
              key={goal.id}
              style={[
                styles.goalCard,
                goal.completed && styles.goalCardCompleted
              ]}
              onPress={() => toggleGoal(goal.id)}
            >
              <View style={styles.goalHeader}>
                <View style={styles.goalTitleRow}>
                  <Text style={styles.goalIcon}>{goal.icon}</Text>
                  <View style={styles.goalInfo}>
                    <Text style={[
                      styles.goalTitle,
                      goal.completed && styles.goalTitleCompleted
                    ]}>
                      {goal.title}
                    </Text>
                    <Text style={styles.goalTarget}>
                      {goal.progress} / {goal.target}
                    </Text>
                  </View>
                </View>
                <View style={[
                  styles.checkBox,
                  goal.completed && styles.checkBoxCompleted
                ]}>
                  {goal.completed && <Text style={styles.checkMark}>✓</Text>}
                </View>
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
              
              <Text style={styles.progressText}>
                {Math.round(getProgressPercentage(goal.progress, goal.target))}% Complete
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActionsRow}>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionIcon}>📝</Text>
            <Text style={styles.quickActionText}>Log Activity</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionIcon}>🔄</Text>
            <Text style={styles.quickActionText}>Swap Goal</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard}>
            <Text style={styles.quickActionIcon}>💡</Text>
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
  },
  streakText: {
    fontSize: 16,
    color: '#92400E',
    fontWeight: '600',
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
  goalIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  goalInfo: {
    flex: 1,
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
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  progressContainer: {
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginBottom: 12,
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
  progressText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'right',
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
    fontSize: 20,
    marginBottom: 8,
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
});

export default HomeScreen;