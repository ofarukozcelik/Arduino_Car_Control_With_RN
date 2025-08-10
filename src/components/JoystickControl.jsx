// src/components/JoystickControl.jsx

import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated } from 'react-native';

export default function JoystickControl({ size = 120, x, y, onLayoutMeasured }) {
  const radius = size / 2;
  const stickRadius = 30;
  const containerRef = useRef();
  const [layoutMeasured, setLayoutMeasured] = useState(false);


  const measureLayout = () => {
    if (!containerRef.current) return;


    containerRef.current.measure((x, y, width, height, pageX, pageY) => {
      console.log('🎯 Measure result:', { x, y, width, height, pageX, pageY });
      
      if (pageX >= 0 && pageY >= 0 && width > 0 && height > 0) {
        const layout = { x: pageX, y: pageY, width, height };
        onLayoutMeasured && onLayoutMeasured(layout);
        setLayoutMeasured(true);
      } else {

        containerRef.current.measureInWindow((winX, winY, winWidth, winHeight) => {
          console.log('🎯 MeasureInWindow result:', { winX, winY, winWidth, winHeight });
          
          if (winX >= 0 && winY >= 0 && winWidth > 0 && winHeight > 0) {
            const layout = { x: winX, y: winY, width: winWidth, height: winHeight };
            onLayoutMeasured && onLayoutMeasured(layout);
            setLayoutMeasured(true);
          }
        });
      }
    });
  };


  useEffect(() => {
    const timeouts = [
      setTimeout(measureLayout, 0),
      setTimeout(measureLayout, 100),
      setTimeout(measureLayout, 300),
      setTimeout(measureLayout, 500),
    ];

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, []);

  useEffect(() => {
    if (layoutMeasured) {
      const timeout = setTimeout(measureLayout, 200);
      return () => clearTimeout(timeout);
    }
  }, [size, layoutMeasured]);

  const handleLayout = (event) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    console.log('📏 onLayout:', { x, y, width, height });
    
    setTimeout(measureLayout, 10);
  };

  return (
    <View
      ref={containerRef}
      style={[
        styles.joystickBase,
        { width: size, height: size, borderRadius: radius },
      ]}
      collapsable={false}
      onLayout={handleLayout}
    >
      <Animated.View
        style={[
          styles.joystickStick,
          {
            width: stickRadius * 2,
            height: stickRadius * 2,
            borderRadius: stickRadius,
            left: radius - stickRadius,
            top: radius - stickRadius,
            transform: [{ translateX: x }, { translateY: y }],
          },
        ]}
      />
    
    </View>
  );
}

const styles = StyleSheet.create({
  joystickBase: {
    backgroundColor: '#444',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 2,
    borderColor: '#D21312',
  },
  joystickStick: {
    backgroundColor: '#D21312',
    position: 'absolute',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.6,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: '#B84040',
  },
  debugInfo: {
    position: 'absolute',
    top: -5,
    right: -5,
  },
  debugDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});