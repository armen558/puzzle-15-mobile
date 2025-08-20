import React, { memo } from 'react';
import { View, StyleSheet } from 'react-native';

import StepsCount from './StepsCount';
import Timer from './Timer';

interface InfoBarProps {
  time: number;
  steps: number;
}

const InfoBar: React.FC<InfoBarProps> = ({ time, steps }) => {
  return (
    <View style={styles.container}>
      <Timer seconds={time} />
      <StepsCount stepsCount={steps} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#f8f9fa',
  },
});

export default memo(InfoBar);
