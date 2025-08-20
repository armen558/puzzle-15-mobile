import React, { memo } from 'react';
import { Text, StyleSheet } from 'react-native';

interface StepsCountProps {
  stepsCount: number;
}

const StepsCount: React.FC<StepsCountProps> = ({ stepsCount }) => {
  return <Text style={styles.steps}>Steps: {stepsCount}</Text>;
};

const styles = StyleSheet.create({
  steps: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 10,
  },
});

export default memo(StepsCount);
