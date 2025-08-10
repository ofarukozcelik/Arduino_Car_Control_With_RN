// src/components/home/CarDisplay.jsx

import React, { useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import CarImage from '../CarImage';
import { useCarControlContext } from '../../context/CarControlContext';

const CarDisplay = ({ joystickState, isHeadLightToggled, isNeonLightToggled, onBluetoothDisconnected }) => {
  const carControls = useCarControlContext();

  const {
    signalLeftFront,
    signalLeftBack,
    signalRightFront,
    signalRightBack,
    headLightOn: headLightOnState,
    reverseLightOn,
    direction,
  } = carControls;

  // useCarAnimation hook'unu burada kullanmak yerine 
  // props olarak geçilen animation verilerini kullanacağız
  return (
    <View style={styles.container}>
      <View style={styles.carContainer}>
        <CarImage
          signalLeftFront={signalLeftFront}
          signalLeftBack={signalLeftBack}
          signalRightFront={signalRightFront}
          signalRightBack={signalRightBack}
          headLightOn={headLightOnState}
          reverseLightOn={reverseLightOn}
          direction={direction}
          isHeadLightToggled={isHeadLightToggled}
          isNeonLightToggled={isNeonLightToggled}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carContainer: {
    alignItems: 'center',
  },
});

export default CarDisplay;