import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';

import store from './src/store';
import Puzzle from './src/components/Puzzle';

export default function App() {
  return (
    <Provider store={store}>
      <Puzzle />
      <StatusBar style="auto" />
    </Provider>
  );
}
