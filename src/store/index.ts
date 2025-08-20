import { configureStore } from '@reduxjs/toolkit';
import { timerSlice } from './timer';
import { gameSlice } from './game';

const store = configureStore({
  reducer: { timer: timerSlice.reducer, game: gameSlice.reducer }
});

export const { updateTimer, resetTimer } = timerSlice.actions;
export const { changePosition, newGame, pauseGame, changeSize } = gameSlice.actions;
export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
