import React from 'react';
import { View, StyleSheet } from 'react-native';
import JoystickControl from '../JoystickControl';

const JoystickPanel = ({ side, joystickControls }) => {
  const {
    leftJoystickPos,
    rightJoystickPos,
    JOYSTICK_SIZE,
  } = joystickControls;

  const position = side === 'left' ? leftJoystickPos : rightJoystickPos;

  return (
    <View style={styles.joystickContainer}>
      <JoystickControl
        size={JOYSTICK_SIZE}
        x={position.x}
        y={position.y}
        onLayoutMeasured={(layout) => {
          if (side === 'left') joystickControls.setLeftJoystickLayout(layout);
          else joystickControls.setRightJoystickLayout(layout);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  joystickContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default JoystickPanel;
