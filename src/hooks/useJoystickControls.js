import { useState, useRef, useEffect } from 'react';
import { PanResponder, Dimensions } from 'react-native';

export const useJoystickControls = () => {
  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const onChange = ({ window }) => {
      setDimensions(window);
    };
    const subscription = Dimensions.addEventListener('change', onChange);
    return () => {
      subscription?.remove?.();
    };
  }, []);

  const JOYSTICK_SIZE = 120;
  const JOYSTICK_RADIUS = JOYSTICK_SIZE / 2;
  const MAX_OFFSET = JOYSTICK_RADIUS - 30;
  const DEADZONE = 20;

  const [joystickState, setJoystickState] = useState({
    leftX: 0,
    rightY: 0,
  });

  const [leftJoystickPos, setLeftJoystickPos] = useState({ x: 0, y: 0 });
  const [rightJoystickPos, setRightJoystickPos] = useState({ x: 0, y: 0 });

  const leftJoystickLayout = useRef(null);
  const rightJoystickLayout = useRef(null);


  const activeTouches = useRef({});

  // Joystick merkezlerini hesaplamak için
  const getCenter = (layout) => ({
    x: layout.x + JOYSTICK_RADIUS,
    y: layout.y + JOYSTICK_RADIUS,
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderMove: (evt) => {
        if (!leftJoystickLayout.current || !rightJoystickLayout.current) return;

        const touches = evt.nativeEvent.touches;

        // Joystick pozisyonları için geçici değişkenler
        let newLeftX = 0;
        let newRightY = 0;
        let isLeftActive = false;
        let isRightActive = false;

        touches.forEach(touch => {
          if (!(touch.identifier in activeTouches.current)) {
            // Yeni parmak için joystick kontrolü
            if (isPointInJoystick(touch, leftJoystickLayout.current)) {
              activeTouches.current[touch.identifier] = 'left';
            } else if (isPointInJoystick(touch, rightJoystickLayout.current)) {
              activeTouches.current[touch.identifier] = 'right';
            } else {
              activeTouches.current[touch.identifier] = null; // joystick dışı
            }
          }
        });
        
        // Hareketleri joystick'lere uygula
        Object.keys(activeTouches.current).forEach(identifier => {
          const joystick = activeTouches.current[identifier];
          const touch = touches.find(t => t.identifier.toString() === identifier.toString());
          if (!touch) return;

          if (joystick === 'left') {
            const centerX = getCenter(leftJoystickLayout.current).x;
            const offsetX = touch.pageX - centerX;
            const clampedX = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetX));
            newLeftX = Math.abs(clampedX) > DEADZONE ? clampedX : 0;
            isLeftActive = true;
          }
          if (joystick === 'right') {
            const centerY = getCenter(rightJoystickLayout.current).y;
            const offsetY = touch.pageY - centerY;
            const clampedY = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, offsetY));
            newRightY = Math.abs(clampedY) > DEADZONE ? clampedY : 0;
            isRightActive = true;
          }
        });
        
        // Joystick pozisyonlarını güncelle
        setLeftJoystickPos(isLeftActive ? { x: newLeftX, y: 0 } : { x: 0, y: 0 });
        setRightJoystickPos(isRightActive ? { x: 0, y: newRightY } : { x: 0, y: 0 });

        setJoystickState({
          leftX: isLeftActive ? newLeftX / MAX_OFFSET : 0,
          rightY: isRightActive ? newRightY / MAX_OFFSET : 0,
        });
      },

      onPanResponderRelease: (evt) => {
        const changedTouches = evt.nativeEvent.changedTouches;
        
        changedTouches.forEach(touch => {
          const joystickType = activeTouches.current[touch.identifier];
          if (joystickType) {
            delete activeTouches.current[touch.identifier];
          }
        });

        // Her joystick için kontrol yap
        const isLeftStillActive = Object.values(activeTouches.current).some(type => type === 'left');
        const isRightStillActive = Object.values(activeTouches.current).some(type => type === 'right');

        if (!isLeftStillActive) {
          setLeftJoystickPos({ x: 0, y: 0 });
          setJoystickState(prev => ({ ...prev, leftX: 0 }));
        }

        if (!isRightStillActive) {
          setRightJoystickPos({ x: 0, y: 0 });
          setJoystickState(prev => ({ ...prev, rightY: 0 }));
        }
      },

      onPanResponderTerminate: () => {
        activeTouches.current = {};
        setLeftJoystickPos({ x: 0, y: 0 });
        setRightJoystickPos({ x: 0, y: 0 });
        setJoystickState({ leftX: 0, rightY: 0 });
      },
    })
  ).current;

  const isPointInJoystick = (touch, layout) => {
    return (
      touch.pageX >= layout.x &&
      touch.pageX <= layout.x + layout.width &&
      touch.pageY >= layout.y &&
      touch.pageY <= layout.y + layout.height
    );
  };

  const setLeftJoystickLayout = (layout) => {
    leftJoystickLayout.current = layout;
  };

  const setRightJoystickLayout = (layout) => {
    rightJoystickLayout.current = layout;
  };

  return {
    joystickState,
    leftJoystickPos,
    rightJoystickPos,
    panResponder,
    setJoystickState,
    setLeftJoystickLayout,
    setRightJoystickLayout,
    JOYSTICK_SIZE,
    dimensions,
  };
};