# 15 Puzzle - React Native

A mobile version of the classic 15-puzzle sliding game, converted from the React web app to React Native using Expo.

## Features

- 🎮 **Interactive sliding puzzle game** with touch controls
- 📏 **Multiple puzzle sizes** (3x3, 4x4, 5x5)
- ⏱️ **Built-in timer** and step counter
- ⏸️ **Pause/Resume functionality**
- 🎯 **Win detection** with congratulations overlay
- 📱 **Cross-platform** - works on iOS, Android, and Web
- 🔧 **Type-safe** with full TypeScript support

## Technology Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **Redux Toolkit** for state management
- **React Native StyleSheet** for styling
- **Expo Metro** for bundling

## Installation

1. Clone the repository:
```bash
git clone [repository-url]
cd puzzle15mobile
```

2. Install dependencies:
```bash
npm install
```

## Running the App

### Web (for testing)
```bash
npm run web
```

### Android
```bash
npm run android
```
*Note: Requires Android SDK to be installed and configured*

### iOS
```bash
npm run ios
```
*Note: Requires Xcode on macOS*

## Game Rules

1. Arrange the numbered tiles (1-15) in order
2. Tap a tile adjacent to the empty space to slide it
3. Complete the puzzle in the fewest steps and shortest time possible
4. Use the pause button to take breaks
5. Reset the game anytime to start over
6. Choose different puzzle sizes for varying difficulty

## Project Structure

```
src/
├── components/          # React Native UI components
│   ├── Block.tsx       # Individual puzzle piece
│   ├── Button.tsx      # Custom button component
│   ├── InfoBar.tsx     # Timer and step counter display
│   ├── Puzzle.tsx      # Main game component
│   ├── PuzzleSizes.tsx # Size selector component
│   ├── StepsCount.tsx  # Steps counter component
│   └── Timer.tsx       # Timer component
├── store/              # Redux store and slices
│   ├── game.ts         # Game state management
│   ├── timer.ts        # Timer state management
│   └── index.ts        # Store configuration
└── utils/              # Utility functions
    ├── constants.ts    # App constants
    └── helpers.ts      # Game logic helpers
```

## Key Differences from Web Version

- **Touch-optimized interface** instead of mouse clicks
- **React Native components** (View, Text, TouchableOpacity) instead of HTML elements
- **StyleSheet** styling instead of SCSS
- **Mobile-responsive design** using device dimensions
- **Native mobile experience** with proper touch feedback

## Development

To add new features or modify the game:

1. **Game logic**: Edit files in `src/utils/`
2. **UI components**: Modify files in `src/components/`
3. **State management**: Update Redux slices in `src/store/`
4. **Styling**: Use React Native StyleSheet in component files

## Building for Production

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

*Note: Building for production requires Expo account and proper certificates*

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on multiple platforms
5. Submit a pull request

## License

This project is open source and available under the MIT License.
