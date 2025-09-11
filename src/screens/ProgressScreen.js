import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const ProgressScreen = ({ userData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('today');
  const [progressData, setProgressData] = useState({
    today: { completed: 3, total: 5, percentage: 60 },
    week: { completed: 18, total: 35, percentage: 51 },
    month: { completed: 72, total: 155, percentage: 46 }
  });

  const [weeklyProgress, setWeeklyProgress] = useState([
    { day: 'Mon', completed: 4, total: 5, percentage: 80 },
    { day: 'Tue', completed: 3, total: 5, percentage: 60 },
    { day: 'Wed', completed: 5, total: 5, percentage: 100 },
    { day: 'Thu', completed: 2, total: 5, percentage: 40 },
    { day: 'Fri', completed: 3, total: 5, percentage: 60 },
    { day: 'Sat', completed: 1, total: 5, percentage: 20 },
    { day: 'Sun', completed: 0, total: 5, percentage: 0 }
  ]);

  const [goalCategories, setGoalCategories] = useState([
    {
      category: 'Physical Activity',
      icon: '🏃‍♀️',
      today: { completed: 1, total: 2 },
      week: { completed: 4, total: 14 },
      month: { completed: 15, total: 62 }
    },
    {
      category: 'Nutrition',
      icon: '🥗',
      today: { completed: 2, total: 2 },
      week: { completed: 10, total: 14 },
      month: { completed: 38, total: 62 }
    },
    {
      category: 'Hydration',
      icon: '💧',
      today: { completed: 0, total: 1 },
      week: { completed: 4, total: 7 },
      month: { completed: 19, total: 31 }
    }
  ]);

  const periodOptions = [
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This Week' },
    { key: 'month', label: 'This Month' }
  ];

  const getStreakData = () => {
    return {
      current: 3,
      longest: 7,
      thisWeek: 4
    };
  };

  const renderPeriodSelector = () => (
    <View style={styles.periodSelector}>
      {periodOptions.map((option) => (
        <TouchableOpacity
          key={option.key}
          style={[
            styles.periodButton,
            selectedPeriod === option.key && styles.periodButtonActive
          ]}
          onPress={() => setSelectedPeriod(option.key)}
        >
          <Text style={[
            styles.periodButtonText,
            selectedPeriod === option.key && styles.periodButtonTextActive
          ]}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderOverallProgress = () => {
    const data = progressData[selectedPeriod];
    return (
      <View style={styles.overallCard}>
        <Text style={styles.cardTitle}>Overall Progress</Text>
        <View style={styles.progressCircleContainer}>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercentage}>{data.percentage}%</Text>
            <Text style={styles.progressSubtext}>Complete</Text>
          </View>
          <View style={styles.progressDetails}>
            <View style={styles.progressStat}>
              <Text style={styles.progressNumber}>{data.completed}</Text>
              <Text style={styles.progressLabel}>Completed</Text>
            </View>
            <View style={styles.progressStat}>
              <Text style={styles.progressNumber}>{data.total - data.completed}</Text>
              <Text style={styles.progressLabel}>Remaining</Text>
            </View>
            <View style={styles.progressStat}>
              <Text style={styles.progressNumber}>{data.total}</Text>
              <Text style={styles.progressLabel}>Total Goals</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderWeeklyChart = () => {
    const maxHeight = 80;
    
    return (
      <View style={styles.chartCard}>
        <Text style={styles.cardTitle}>Weekly Progress</Text>
        <View style={styles.chartContainer}>
          {weeklyProgress.map((day, index) => (
            <View key={index} style={styles.chartBar}>
              <View style={styles.barContainer}>
                <View 
                  style={[
                    styles.bar,
                    { 
                      height: (day.percentage / 100) * maxHeight,
                      backgroundColor: day.percentage >= 80 ? '#22C55E' : 
                                     day.percentage >= 60 ? '#F59E0B' : 
                                     day.percentage >= 40 ? '#EF4444' : '#E5E7EB'
                    }
                  ]}
                />
              </View>
              <Text style={styles.dayLabel}>{day.day}</Text>
              <Text style={styles.percentageLabel}>{day.percentage}%</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderCategoryBreakdown = () => (
    <View style={styles.categoryCard}>
      <Text style={styles.cardTitle}>Goal Categories</Text>
      {goalCategories.map((category, index) => {
        const data = category[selectedPeriod];
        const percentage = Math.round((data.completed / data.total) * 100) || 0;
        
        return (
          <View key={index} style={styles.categoryItem}>
            <View style={styles.categoryHeader}>
              <View style={styles.categoryTitleRow}>
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryName}>{category.category}</Text>
              </View>
              <Text style={styles.categoryStats}>
                {data.completed}/{data.total}
              </Text>
            </View>
            <View style={styles.categoryProgressContainer}>
              <View 
                style={[
                  styles.categoryProgressBar,
                  { width: `${percentage}%` }
                ]}
              />
            </View>
            <Text style={styles.categoryPercentage}>{percentage}% Complete</Text>
          </View>
        );
      })}
    </View>
  );

  const renderStreakSection = () => {
    const streakData = getStreakData();
    
    return (
      <View style={styles.streakCard}>
        <Text style={styles.cardTitle}>Streak Performance</Text>
        <View style={styles.streakContainer}>
          <View style={styles.streakItem}>
            <Text style={styles.streakNumber}>🔥 {streakData.current}</Text>
            <Text style={styles.streakLabel}>Current Streak</Text>
          </View>
          <View style={styles.streakItem}>
            <Text style={styles.streakNumber}>⭐ {streakData.longest}</Text>
            <Text style={styles.streakLabel}>Longest Streak</Text>
          </View>
          <View style={styles.streakItem}>
            <Text style={styles.streakNumber}>📈 {streakData.thisWeek}</Text>
            <Text style={styles.streakLabel}>This Week</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Progress Tracking</Text>
        <Text style={styles.headerSubtitle}>
          Keep up the great work, {userData?.name || 'User'}!
        </Text>
      </View>

      {/* Period Selector */}
      {renderPeriodSelector()}

      {/* Overall Progress */}
      {renderOverallProgress()}

      {/* Weekly Chart */}
      {selectedPeriod !== 'today' && renderWeeklyChart()}

      {/* Category Breakdown */}
      {renderCategoryBreakdown()}

      {/* Streak Section */}
      {renderStreakSection()}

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
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    padding: 4,
    margin: 24,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  periodButtonTextActive: {
    color: '#1B5E20',
    fontWeight: '600',
  },
  overallCard: {
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 24,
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
  progressCircleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F9FF',
    borderWidth: 8,
    borderColor: '#1B5E20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 24,
  },
  progressPercentage: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  progressSubtext: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  progressDetails: {
    flex: 1,
    gap: 12,
  },
  progressStat: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  progressLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  chartCard: {
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 24,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 120,
  },
  chartBar: {
    alignItems: 'center',
    flex: 1,
  },
  barContainer: {
    height: 80,
    justifyContent: 'flex-end',
    marginBottom: 8,
  },
  bar: {
    width: 20,
    borderRadius: 10,
    minHeight: 4,
  },
  dayLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  percentageLabel: {
    fontSize: 10,
    color: '#9CA3AF',
  },
  categoryCard: {
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 24,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  categoryItem: {
    marginBottom: 20,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  categoryStats: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  categoryProgressContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
  },
  categoryProgressBar: {
    height: '100%',
    backgroundColor: '#1B5E20',
    borderRadius: 4,
    minWidth: 2,
  },
  categoryPercentage: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'right',
  },
  streakCard: {
    backgroundColor: 'white',
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 16,
    padding: 24,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  streakContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  streakItem: {
    alignItems: 'center',
    flex: 1,
  },
  streakNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  streakLabel: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  bottomSpacing: {
    height: 100,
  },
});

export default ProgressScreen;