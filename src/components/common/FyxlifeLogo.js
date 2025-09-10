import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FyxlifeLogo = ({ size = 60 }) => (
  <View style={[
    styles.container,
    {
      width: size,
      height: size,
    }
  ]}>
    <Text style={styles.emoji}>🌱</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, // For Android shadow
  },
  emoji: {
    fontSize: 32,
    fontWeight: 'bold',
  },
});

export default FyxlifeLogo;