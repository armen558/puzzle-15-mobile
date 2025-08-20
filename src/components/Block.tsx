import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface BlockProps {
  number: number;
  left: number;
  top: number;
  width: number;
  fontSize: number;
  clicked: () => void;
}

const Block: React.FC<BlockProps> = ({
  number,
  left,
  top,
  width,
  fontSize,
  clicked,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.block,
        {
          left,
          top,
          width,
          height: width,
        },
      ]}
      onPress={clicked}
    >
      <Text style={[styles.text, { fontSize }]}>{number}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  block: {
    position: 'absolute',
    backgroundColor: '#4a90e2',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  text: {
    color: '#ffffff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Block;
