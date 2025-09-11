import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const SelectField = ({ label, value, onChange, options, error }) => {
  const handlePress = () => {
    // Create alert with options for mobile
    const optionLabels = options.map(option => option.label);
    
    Alert.alert(
      label,
      'Please select an option:',
      [
        { text: 'Cancel', style: 'cancel' },
        ...options.map(option => ({
          text: option.label,
          onPress: () => onChange(option.value)
        }))
      ]
    );
  };

  const getDisplayValue = () => {
    if (!value) return 'Select...';
    const selectedOption = options.find(option => option.value === value);
    return selectedOption ? selectedOption.label : 'Select...';
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={[styles.selectContainer, error ? styles.selectError : null]}
        onPress={handlePress}
      >
        <Text style={[styles.selectText, !value && styles.placeholder]}>
          {getDisplayValue()}
        </Text>
        <Text style={styles.arrow}>▼</Text>
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  selectContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    backgroundColor: 'white',
    minHeight: 50,
  },
  selectError: {
    borderColor: '#EF4444',
  },
  selectText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  placeholder: {
    color: '#9CA3AF',
  },
  arrow: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 8,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
});

export default SelectField;