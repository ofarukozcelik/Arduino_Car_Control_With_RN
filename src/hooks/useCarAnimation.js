// src/hooks/useCarAnimation.js

import { useRef, useEffect } from 'react';
import { Animated, Alert } from 'react-native';
import {
  processCombinedMovement,
  calculateAnimationTransform,
} from '../utils/movementUtils';

export const useCarAnimation = ({
  joystickState,
  carControls,
  isHeadLightToggled,
  onBluetoothDisconnected,
}) => {
  const carTranslate = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const carRotate = useRef(new Animated.Value(0)).current;
  const lastCommandRef = useRef('');

  const {
    setSignalLeftFront,
    setSignalLeftBack,
    setSignalRightFront,
    setSignalRightBack,
    setHeadLightOn,
    setReverseLightOn,
    setDirection,
  } = carControls;

  // Hareket ve Animasyon Yönetimi
  useEffect(() => {
    const handleMovement = async () => {
      try {
        console.log('Car Animation - Joystick State:', joystickState);

        const movementInfo = await processCombinedMovement({
          leftX: joystickState.leftX,
          rightY: joystickState.rightY,
          setSignalLeftFront,
          setSignalLeftBack,
          setSignalRightFront,
          setSignalRightBack,
          setHeadLightOn,
          setReverseLightOn,
          setDirection,
          isHeadLightToggled,
          lastCommandRef,
        });

        console.log('Movement Info:', movementInfo);

        const { x, y, rotation } = calculateAnimationTransform(
          movementInfo.type,
          movementInfo.intensity,
        );

        console.log('Animation Transform:', { x, y, rotation });

        // Araba pozisyon animasyonu
        Animated.spring(carTranslate, {
          toValue: { x, y },
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }).start();

        // Araba dönüş animasyonu
        Animated.spring(carRotate, {
          toValue: rotation,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }).start();
      } catch (error) {
        if (error.message === 'BLUETOOTH_DISCONNECTED') {
          onBluetoothDisconnected?.();
          Alert.alert('Bağlantı Hatası', 'Bluetooth bağlantısı kesildi.');
        } else {
          console.error('Movement handling error:', error);
        }
      }
    };

    handleMovement();
  }, [joystickState]);

  const getCarTransform = () => ({
    transform: [
      ...carTranslate.getTranslateTransform(),
      {
        rotate: carRotate.interpolate({
          inputRange: [-20, 20],
          outputRange: ['-20deg', '20deg'],
        }),
      },
    ],
  });

  return {
    carTranslate,
    carRotate,
    getCarTransform,
  };
};
