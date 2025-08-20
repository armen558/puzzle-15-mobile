import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { RootState, changeSize, resetTimer, AppDispatch } from '../store';

const PuzzleSizes: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { size } = useSelector((state: RootState) => state.game);

  const handleSizeChange = (newSize: number) => {
    dispatch(changeSize(newSize));
    dispatch(resetTimer());
  };

  const sizes = [3, 4, 5];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Puzzle Size:</Text>
      <View style={styles.buttonContainer}>
        {sizes.map(puzzleSize => (
          <TouchableOpacity
            key={puzzleSize}
            style={[
              styles.sizeButton,
              size === puzzleSize && styles.activeSizeButton,
            ]}
            onPress={() => handleSizeChange(puzzleSize)}
          >
            <Text
              style={[
                styles.sizeButtonText,
                size === puzzleSize && styles.activeSizeButtonText,
              ]}
            >
              {puzzleSize}x{puzzleSize}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  sizeButton: {
    backgroundColor: '#e9ecef',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  activeSizeButton: {
    backgroundColor: '#4a90e2',
    borderColor: '#4a90e2',
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  activeSizeButtonText: {
    color: '#ffffff',
  },
});

export default PuzzleSizes;
