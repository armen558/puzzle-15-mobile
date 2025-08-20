import React, { useCallback, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import {
  RootState,
  updateTimer,
  pauseGame,
  newGame,
  resetTimer,
  changePosition,
  AppDispatch,
} from '../store';
import { hasNeighbourEmptyCell, generateInitialArray, checkArray } from '../utils/helpers';
import InfoBar from './InfoBar';
import Button from './Button';
import Block from './Block';
import PuzzleSizes from './PuzzleSizes';

const { width: screenWidth } = Dimensions.get('window');
const PUZZLE_SIZE = screenWidth - 40; // 20px padding on each side

const Puzzle = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { time } = useSelector((state: RootState) => state.timer);
  const {
    size,
    steps,
    numbers: numberArray,
    isPaused,
  } = useSelector((state: RootState) => state.game);

  const hasWon = checkArray(numberArray);

  const onTimerUpdate = () => {
    dispatch(updateTimer());
  };

  const onTimerReset = () => {
    dispatch(resetTimer());
  };

  const onResetGame = () => {
    const newNumbersArray = generateInitialArray(size);
    dispatch(newGame(newNumbersArray));
    onTimerReset();
  };

  const onPauseGame = () => {
    dispatch(pauseGame());
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (!isPaused && !hasWon) {
      interval = setInterval(() => {
        onTimerUpdate();
      }, 1000);
    } else if (isPaused && time !== 0) {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPaused, hasWon, time]);

  const clickHandler = useCallback(
    (number: number) => {
      const currentIndex = numberArray.findIndex(el => el === number);
      const emptyIndex = numberArray.findIndex(el => el === 0);

      if (hasNeighbourEmptyCell(currentIndex, emptyIndex, size)) {
        const newArr = [...numberArray];
        newArr[emptyIndex] = newArr[currentIndex];
        newArr[currentIndex] = 0;

        dispatch(changePosition(newArr));
        if (isPaused) {
          onPauseGame();
        }
      }
    },
    [isPaused, numberArray, size, dispatch],
  );

  // creating blocks
  const blocks = numberArray.map((item, i) => {
    const col = Math.floor(i / size);
    const row = i % size;
    const blockSize = PUZZLE_SIZE / size - 8; // 4px margin on each side
    const left = row * (PUZZLE_SIZE / size) + 4;
    const top = col * (PUZZLE_SIZE / size) + 4;

    return (
      item !== 0 && (
        <Block
          fontSize={blockSize * 0.3}
          clicked={() => clickHandler(item)}
          width={blockSize}
          number={item}
          left={left}
          key={`${item}`}
          top={top}
        />
      )
    );
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>15 Puzzle</Text>
      
      <PuzzleSizes />
      <InfoBar steps={steps} time={time} />
      
      <View style={[styles.puzzle, { width: PUZZLE_SIZE, height: PUZZLE_SIZE }]}>
        {hasWon && (
          <View style={styles.winOverlay}>
            <Text style={styles.winText}>Congratulations!</Text>
            <Text style={styles.winSubtext}>
              You completed the puzzle in {steps} steps and {Math.floor(time / 60)}:
              {String(time % 60).padStart(2, '0')}
            </Text>
            <Button title="New Game" onPress={onResetGame} style={styles.newGameButton} />
          </View>
        )}
        {blocks}
      </View>
      
      {!hasWon && (
        <View style={styles.buttonContainer}>
          <Button title="Reset" onPress={onResetGame} />
          <Button title={isPaused ? 'Resume' : 'Pause'} onPress={onPauseGame} />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  puzzle: {
    backgroundColor: '#e9ecef',
    borderRadius: 12,
    marginVertical: 20,
    position: 'relative',
  },
  winOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    zIndex: 1000,
  },
  winText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 10,
  },
  winSubtext: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  newGameButton: {
    backgroundColor: '#28a745',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 20,
  },
});

export default Puzzle;
