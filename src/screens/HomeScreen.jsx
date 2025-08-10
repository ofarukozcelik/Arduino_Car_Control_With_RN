// src/screens/HomeScreen.jsx

import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Dimensions,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CarControlProvider, useCarControlContext } from '../context/CarControlContext';
import {
  BluetoothManager,
  ControlPanel,
  JoystickPanel,
  CarDisplay,
} from '../components/home';
import { useJoystickControls } from '../hooks/useJoystickControls';
import { useCarAnimation } from '../hooks/useCarAnimation';

const HomeScreenContent = () => {
  const [isLandscape, setIsLandscape] = useState(false);
  const [isHeadLightToggled, setIsHeadLightToggled] = useState(false);
  const [isNeonLightToggled, setIsNeonLightToggled] = useState(false);

  const carControls = useCarControlContext();
  const joystickControls = useJoystickControls();
  const { joystickState } = joystickControls;

  const { getCarTransform } = useCarAnimation({
    joystickState,
    carControls,
    isHeadLightToggled,
    onBluetoothDisconnected: handleBluetoothDisconnected,
  });

  // Ekran yönü kontrolü
  useEffect(() => {
    const onChange = ({ window: { width, height } }) => {
      setIsLandscape(width > height);
    };
    const { width, height } = Dimensions.get('window');
    setIsLandscape(width > height);

    const subscription = Dimensions.addEventListener('change', onChange);
    return () => subscription?.remove();
  }, []);

  const handleBluetoothDisconnected = () => {
    setIsHeadLightToggled(false);
    setIsNeonLightToggled(false);
    console.log('Bluetooth disconnected');
  };

  return (
    <SafeAreaView style={[styles.safeArea, isLandscape && styles.landscape]}>
      <StatusBar hidden={isLandscape} />

      <BluetoothManager />

      {/* YATAY MOD */}
      {isLandscape ? (
        <View style={styles.landscapeContainer}>
          {/* Sol üst ışık butonları */}
          <View style={styles.landscapeLeftTop}>
            <ControlPanel
              type="lights"
              isHeadLightToggled={isHeadLightToggled}
              setIsHeadLightToggled={setIsHeadLightToggled}
              isNeonLightToggled={isNeonLightToggled}
              setIsNeonLightToggled={setIsNeonLightToggled}
            />
          </View>

          {/* Sağ üst Bluetooth & Korna */}
          <View style={styles.landscapeRightTop}>
            <ControlPanel
              type="horn"
              isHeadLightToggled={isHeadLightToggled}
              setIsHeadLightToggled={setIsHeadLightToggled}
              isNeonLightToggled={isNeonLightToggled}
              setIsNeonLightToggled={setIsNeonLightToggled}
            />
          </View>

          {/* Araç ortada */}
          <View style={styles.carSection}>
            <Animated.View style={getCarTransform()}>
              <CarDisplay
                joystickState={joystickState}
                isHeadLightToggled={isHeadLightToggled}
                isNeonLightToggled={isNeonLightToggled}
                onBluetoothDisconnected={handleBluetoothDisconnected}
              />
            </Animated.View>
          </View>

          {/* Joystickler */}
          <View style={styles.leftJoystick} {...joystickControls.panResponder.panHandlers}>
            <JoystickPanel side="left" joystickControls={joystickControls} />
          </View>
          <View style={styles.rightJoystick} {...joystickControls.panResponder.panHandlers}>
            <JoystickPanel side="right" joystickControls={joystickControls} />
          </View>
        </View>
      ) : (
        // DİKEY MOD
        <View style={styles.portraitContainer}>
          {/* Araç görseli */}
          <View style={styles.carSectionPortrait}>
            <Animated.View style={getCarTransform()}>
              <CarDisplay
                joystickState={joystickState}
                isHeadLightToggled={isHeadLightToggled}
                isNeonLightToggled={isNeonLightToggled}
                onBluetoothDisconnected={handleBluetoothDisconnected}
              />
            </Animated.View>
          </View>

          {/* Butonlar */}
          <View style={styles.controlRow}>
            <ControlPanel
              type="lights"
              isHeadLightToggled={isHeadLightToggled}
              setIsHeadLightToggled={setIsHeadLightToggled}
              isNeonLightToggled={isNeonLightToggled}
              setIsNeonLightToggled={setIsNeonLightToggled}
            />
            <ControlPanel
              type="horn"
              isHeadLightToggled={isHeadLightToggled}
              setIsHeadLightToggled={setIsHeadLightToggled}
              isNeonLightToggled={isNeonLightToggled}
              setIsNeonLightToggled={setIsNeonLightToggled}
            />
          </View>

          {/* Joystickler */}
          <View style={styles.joystickRow} {...joystickControls.panResponder.panHandlers}>
            <JoystickPanel side="left" joystickControls={joystickControls} />
            <JoystickPanel side="right" joystickControls={joystickControls} />
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

export default function HomeScreen() {
  return (
    <CarControlProvider>
      <HomeScreenContent />
    </CarControlProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  landscape: {
    padding: 0,
  },
  landscapeContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  portraitContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'space-between',
  },
  carSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  carSectionPortrait: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 50,
    paddingVertical: 10,
  },
  joystickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  leftJoystick: {
    position: 'absolute',
    left: 30,
    bottom: 30,
  },
  rightJoystick: {
    position: 'absolute',
    right: 30,
    bottom: 30,
  },
  landscapeLeftTop: {
    position: 'absolute',
    top: 110,
    left: 15,
    zIndex: 10,
  },
  landscapeRightTop: {
    position: 'absolute',
    top: 110,
    right: 65,
    zIndex: 10,
  },
});
