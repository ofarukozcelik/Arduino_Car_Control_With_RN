import React, { useEffect, useRef, useState } from 'react';
import { Image, StyleSheet, View, Animated } from 'react-native';
import CarImg from '../assets/BMW-X6.png';
import { Svg, Path } from 'react-native-svg';

export default function CarImage({
  signalLeftFront = false,
  signalLeftBack = false,
  signalRightFront = false,
  signalRightBack = false,
  headLightOn = false,
  reverseLightOn = false,
  direction = null,
  isHeadLightToggled = false,
  isNeonLightToggled = false,
}) {
  const blinkAnim = useRef(new Animated.Value(0)).current;
  const [internalSignal, setInternalSignal] = useState({
    leftFront: false,
    leftBack: false,
    rightFront: false,
    rightBack: false,
  });

  // Sinyal animasyonu
  useEffect(() => {
    const signals = {
      leftFront: signalLeftFront,
      leftBack: signalLeftBack,
      rightFront: signalRightFront,
      rightBack: signalRightBack,
    };

    // Eğer dıştan bir sinyal aktifse iç state'i güncelle ve animasyonu başlat
    const activeSignals = Object.entries(signals).filter(([_, val]) => val);

    if (activeSignals.length > 0) {
      // Güncel sinyal durumunu set et
      let newState = {
        leftFront: false,
        leftBack: false,
        rightFront: false,
        rightBack: false,
      };
      activeSignals.forEach(([key]) => {
        newState[key] = true;
      });
      setInternalSignal(newState);

      const blinkTimes = 3;
      const duration = 150;

      const singleBlink = Animated.sequence([
        Animated.timing(blinkAnim, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(blinkAnim, { toValue: 0, duration, useNativeDriver: true }),
      ]);

      // Animasyon bittikten sonra sinyalleri kapat
      Animated.loop(singleBlink, { iterations: blinkTimes }).start(() => {
        setInternalSignal({
          leftFront: false,
          leftBack: false,
          rightFront: false,
          rightBack: false,
        });
      });
    }
  }, [signalLeftFront, signalLeftBack, signalRightFront, signalRightBack]);

  // Döndürme animasyonu
  const rotateAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let rotateValue = 0;
    if (direction === 'left') rotateValue = -5;
    else if (direction === 'right') rotateValue = 5;

    Animated.spring(rotateAnim, {
      toValue: rotateValue,
      useNativeDriver: true,
      speed: 2,
      bounciness: 3,
    }).start();
  }, [direction]);

  const interpolatedRotate = rotateAnim.interpolate({
    inputRange: [-15, 15],
    outputRange: ['-15deg', '15deg'],
  });

  const leftHeadLightStroke = isHeadLightToggled
    ? 'white'
    : direction === 'forward' && !isHeadLightToggled
      ? '#edededff'
      : 'transparent';

  const leftHeadLightStrokeWidth = isHeadLightToggled ? 6 : 3;

  const rightHeadLightStroke = leftHeadLightStroke;
  const rightHeadLightStrokeWidth = leftHeadLightStrokeWidth;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            { rotate: '90deg' },
            { rotateZ: interpolatedRotate },
          ],
        },
      ]}
    >
      <View style={styles.imageWrapper}>
        <View
          style={[
            styles.glowLayer,
            {
              shadowColor: isNeonLightToggled ? '#0af' : 'white',
            },
          ]}
        />

        <Image source={CarImg} style={styles.image} resizeMode="contain" />
      </View>

      <View style={styles.lightsContainer}>
        {/* Sinyaller */}
        <Animated.View
          style={[
            styles.signalLight,
            {
              bottom: 140,
              left: 15,
              backgroundColor: 'orange',
              opacity: internalSignal.leftFront ? blinkAnim : 0,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.signalLight,
            {
              bottom: 140,
              right: 15,
              backgroundColor: 'orange',
              opacity: internalSignal.leftBack ? blinkAnim : 0,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.signalLight,
            {
              top: 140,
              left: 15,
              backgroundColor: 'orange',
              opacity: internalSignal.rightFront ? blinkAnim : 0,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.signalLight,
            {
              top: 140,
              right: 15,
              backgroundColor: 'orange',
              opacity: internalSignal.rightBack ? blinkAnim : 0,
            },
          ]}
        />

        {/* Farlar */}
        <Svg
          height="30"
          width="10"
          style={{
            position: 'absolute',
            top: 145,
            left: 16,
            transform: [{ rotate: '30deg' }],
            opacity: 0.9,
          }}
        >
          <Path
            d="M5 0 Q3 15 5 30"
            stroke={leftHeadLightStroke}
            strokeWidth={leftHeadLightStrokeWidth}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>

        <Svg
          height="30"
          width="10"
          style={{
            position: 'absolute',
            bottom: 145,
            left: 16,
            transform: [{ rotate: '-30deg' }],
            opacity: 0.9,
          }}
        >
          <Path
            d="M5 0 Q3 15 5 30"
            stroke={rightHeadLightStroke}
            strokeWidth={rightHeadLightStrokeWidth}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>

        {/* Geri vites lambası */}
        <Svg
          height="20"
          width="10"
          style={{
            position: 'absolute',
            top: 140,
            right: 18,
            transform: [{ rotate: '-50deg' }],
            opacity: 0.9,
          }}
        >
          <Path
            d="M5 0 Q8 10 5 20"
            stroke={reverseLightOn ? 'red' : 'transparent'}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </Svg>

        <Svg
          height="70"
          width="10"
          style={{
            position: 'absolute',
            top: 165,
            right: 8,
            opacity: 0.9,
          }}
        >
          <Path
            d="M5 -5 Q12 35 5 65"
            stroke={reverseLightOn ? 'white' : 'transparent'}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </Svg>

        <Svg
          height="20"
          width="10"
          style={{
            position: 'absolute',
            top: 238,
            right: 18,
            transform: [{ rotate: '52deg' }],
            opacity: 0.9,
          }}
        >
          <Path
            d="M5 0 Q8 10 5 20"
            stroke={reverseLightOn ? 'red' : 'transparent'}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 400,
    position: 'relative',
    paddingVertical: '100',
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  glowLayer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    borderRadius: 50,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 50,
    elevation: 55,
  },
  lightsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 300,
    height: 400,
  },
  signalLight: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
