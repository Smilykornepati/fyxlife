import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const BottomNavigation = ({ activeTab, onTabPress }) => {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'progress', label: 'Progress' },
    { id: 'risk', label: 'Risk-o-meter' },
    { id: 'profile', label: 'Profile' }
  ];

  const renderIcon = (tabId, isActive) => {
    const iconStyle = [
      styles.icon,
      isActive ? styles.activeIcon : styles.inactiveIcon
    ];

    switch (tabId) {
      case 'home':
        return (
          <View style={iconStyle}>
            <View style={[styles.homeIcon, isActive && styles.homeIconActive]}>
              <View style={[styles.homeRoof, isActive && styles.homeRoofActive]} />
              <View style={[styles.homeBase, isActive && styles.homeBaseActive]} />
              <View style={[styles.homeDoor, isActive && styles.homeDoorActive]} />
            </View>
          </View>
        );
      case 'progress':
        return (
          <View style={iconStyle}>
            <View style={styles.chartContainer}>
              <View style={[styles.chartBar, { height: 8 }, isActive && styles.chartBarActive]} />
              <View style={[styles.chartBar, { height: 12 }, isActive && styles.chartBarActive]} />
              <View style={[styles.chartBar, { height: 16 }, isActive && styles.chartBarActive]} />
              <View style={[styles.chartBar, { height: 10 }, isActive && styles.chartBarActive]} />
            </View>
          </View>
        );
      case 'risk':
        return (
          <View style={iconStyle}>
            <View style={[styles.warningTriangle, isActive && styles.warningTriangleActive]}>
              <Text style={[styles.exclamation, isActive && styles.exclamationActive]}>!</Text>
            </View>
          </View>
        );
      case 'profile':
        return (
          <View style={iconStyle}>
            <View style={[styles.profileCircle, isActive && styles.profileCircleActive]}>
              <View style={[styles.profileHead, isActive && styles.profileHeadActive]} />
              <View style={[styles.profileBody, isActive && styles.profileBodyActive]} />
            </View>
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.id}
          style={[
            styles.tab,
            activeTab === tab.id && styles.activeTab
          ]}
          onPress={() => onTabPress(tab.id)}
        >
          {renderIcon(tab.id, activeTab === tab.id)}
          <Text style={[
            styles.label,
            activeTab === tab.id && styles.activeLabel
          ]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: '#F0F9FF',
  },
  icon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  activeIcon: {
    opacity: 1,
  },
  inactiveIcon: {
    opacity: 0.6,
  },
  label: {
    fontSize: 11,
    color: '#6B7280',
    textAlign: 'center',
    fontWeight: '500',
  },
  activeLabel: {
    color: '#1B5E20',
    fontWeight: '600',
  },
  // Home Icon Styles
  homeIcon: {
    width: 20,
    height: 18,
    position: 'relative',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 8,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#9CA3AF',
    position: 'absolute',
    top: 0,
  },
  homeRoofActive: {
    borderBottomColor: '#1B5E20',
  },
  homeBase: {
    width: 16,
    height: 10,
    backgroundColor: '#9CA3AF',
    position: 'absolute',
    bottom: 0,
    left: 2,
  },
  homeBaseActive: {
    backgroundColor: '#1B5E20',
  },
  homeDoor: {
    width: 4,
    height: 6,
    backgroundColor: 'white',
    position: 'absolute',
    bottom: 0,
    left: 8,
  },
  homeDoorActive: {
    backgroundColor: '#F0F9FF',
  },
  // Progress/Chart Icon Styles
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    width: 20,
    height: 16,
  },
  chartBar: {
    width: 3,
    backgroundColor: '#9CA3AF',
    borderRadius: 1,
  },
  chartBarActive: {
    backgroundColor: '#1B5E20',
  },
  // Warning Icon Styles
  warningTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 18,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  warningTriangleActive: {
    borderBottomColor: '#1B5E20',
  },
  exclamation: {
    position: 'absolute',
    bottom: 4,
    fontSize: 12,
    fontWeight: 'bold',
    color: 'white',
  },
  exclamationActive: {
    color: '#F0F9FF',
  },
  // Profile Icon Styles
  profileCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#9CA3AF',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  profileCircleActive: {
    borderColor: '#1B5E20',
    backgroundColor: '#F0F9FF',
  },
  profileHead: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9CA3AF',
    position: 'absolute',
    top: 2,
  },
  profileHeadActive: {
    backgroundColor: '#1B5E20',
  },
  profileBody: {
    width: 12,
    height: 8,
    borderRadius: 6,
    backgroundColor: '#9CA3AF',
    position: 'absolute',
    bottom: -2,
  },
  profileBodyActive: {
    backgroundColor: '#1B5E20',
  },
});

export default BottomNavigation;