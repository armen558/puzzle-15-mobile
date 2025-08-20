import React, { memo } from 'react';
import { Text, StyleSheet } from 'react-native';

import { timeFormat } from '../utils/helpers';

interface TimerProps {
  seconds: number;
}

const Timer: React.FC<TimerProps> = ({ seconds }) => {
  return <Text style={styles.timer}>Time: {timeFormat(seconds)}</Text>;
};

const styles = StyleSheet.create({
  timer: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 10,
  },
});

export default memo(Timer);
