// src/utils/movementUtils.js

import {
  moveForward, moveBackward, turnLeft, turnRight, stop,
  moveForwardLeft, moveForwardRight, moveBackwardLeft, moveBackwardRight,
  isConnected
} from '../bluetooth/bluetoothUtils';

export const processCombinedMovement = async ({
  leftX, rightY,
  setSignalLeftFront, setSignalLeftBack, setSignalRightFront, setSignalRightBack,
  setHeadLightOn, setReverseLightOn, setDirection,
  isHeadLightToggled, lastCommandRef,
}) => {

  const THRESHOLD = 0.2;
  const normalizedX = Math.abs(leftX) > THRESHOLD ? leftX : 0;
  const normalizedY = Math.abs(rightY) > THRESHOLD ? rightY : 0;

  console.log('🎮 Movement Input:', {
    raw: { leftX, rightY },
    normalized: { normalizedX, normalizedY }
  });

  let command = '';
  let directionState = null;
  let commandFunc = null;

  if (normalizedY < 0 && normalizedX < 0) {
    command = 'FORWARD_LEFT';
    commandFunc = moveForwardLeft;
    directionState = 'forward-left';

    setSignalLeftFront(true);
    setSignalLeftBack(true);
    setSignalRightFront(false);
    setSignalRightBack(false);

    if (!isHeadLightToggled) setHeadLightOn(true);
    setReverseLightOn(false);

  } else if (normalizedY < 0 && normalizedX > 0) {
    command = 'FORWARD_RIGHT';
    commandFunc = moveForwardRight;
    directionState = 'forward-right';

    setSignalRightFront(true);
    setSignalRightBack(true);
    setSignalLeftFront(false);
    setSignalLeftBack(false);

    if (!isHeadLightToggled) setHeadLightOn(true);
    setReverseLightOn(false);

  } else if (normalizedY > 0 && normalizedX < 0) {
    command = 'BACKWARD_LEFT';
    commandFunc = moveBackwardLeft;
    directionState = 'backward-left';

    setSignalLeftFront(true);
    setSignalLeftBack(true);
    setSignalRightFront(false);
    setSignalRightBack(false);

    setReverseLightOn(true);
    if (!isHeadLightToggled) setHeadLightOn(false);

  } else if (normalizedY > 0 && normalizedX > 0) {
    command = 'BACKWARD_RIGHT';
    commandFunc = moveBackwardRight;
    directionState = 'backward-right';

    setSignalRightFront(true);
    setSignalRightBack(true);
    setSignalLeftFront(false);
    setSignalLeftBack(false);

    setReverseLightOn(true);
    if (!isHeadLightToggled) setHeadLightOn(false);

  } else if (normalizedY < 0) {
    command = 'FORWARD';
    commandFunc = moveForward;
    directionState = 'forward';

    setSignalLeftFront(false);
    setSignalLeftBack(false);
    setSignalRightFront(false);
    setSignalRightBack(false);

    if (!isHeadLightToggled) setHeadLightOn(true);
    setReverseLightOn(false);

  } else if (normalizedY > 0) {
    command = 'BACKWARD';
    commandFunc = moveBackward;
    directionState = 'backward';

    setSignalLeftFront(false);
    setSignalLeftBack(false);
    setSignalRightFront(false);
    setSignalRightBack(false);

    setReverseLightOn(true);
    if (!isHeadLightToggled) setHeadLightOn(false);

  } else if (normalizedX < 0) {
    command = 'LEFT';
    commandFunc = turnLeft;
    directionState = 'left';

    setSignalLeftFront(true);
    setSignalLeftBack(true);
    setSignalRightFront(false);
    setSignalRightBack(false);
    setReverseLightOn(false);

  } else if (normalizedX > 0) {
    command = 'RIGHT';
    commandFunc = turnRight;
    directionState = 'right';

    setSignalRightFront(true);
    setSignalRightBack(true);
    setSignalLeftFront(false);
    setSignalLeftBack(false);
    setReverseLightOn(false);

  } else {
    command = 'STOP';
    commandFunc = stop;
    directionState = 'stop';

    setSignalLeftFront(false);
    setSignalLeftBack(false);
    setSignalRightFront(false);
    setSignalRightBack(false);
    setReverseLightOn(false);

    if (!isHeadLightToggled) setHeadLightOn(false);
  }

  setDirection(directionState);

  if (lastCommandRef.current === command) {
    console.log(`⏭️  Skipping duplicate command: ${command}`);
    return { type: command, intensity: Math.abs(normalizedY || normalizedX) };
  }

  try {
    const connected = await isConnected();
    if (!connected) {
      console.warn(`❌ Device not connected, skipping: ${command}`);
      return { type: command, intensity: Math.abs(normalizedY || normalizedX) };
    }

    console.log(`📤 Sending command: ${command}`);

    if (commandFunc) {
      await commandFunc();
      lastCommandRef.current = command;
    }

  } catch (error) {
    console.error(`💥 Command error (${command}):`, error);

    if (error.message && (
      error.message.includes('disconnected') ||
      error.message.includes('No device') ||
      error.message.includes('not connected')
    )) {
      throw new Error('BLUETOOTH_DISCONNECTED');
    }

    throw error;
  }

  return { type: command, intensity: Math.abs(normalizedY || normalizedX) };
};

export const calculateAnimationTransform = (movementType, intensity) => {
  const baseScale = 25; // Animasyon şiddetini artırdım
  const scaledIntensity = intensity * baseScale;

  console.log('🎬 Animation Transform:', { movementType, intensity, scaledIntensity });

  switch (movementType) {
    case 'FORWARD_LEFT':
      return { x: -scaledIntensity * 0.7, y: -scaledIntensity * 0.7, rotation: -15 };
    case 'FORWARD_RIGHT':
      return { x: scaledIntensity * 0.7, y: -scaledIntensity * 0.7, rotation: 15 };
    case 'BACKWARD_LEFT':
      return { x: -scaledIntensity * 0.7, y: scaledIntensity * 0.7, rotation: -15 };
    case 'BACKWARD_RIGHT':
      return { x: scaledIntensity * 0.7, y: scaledIntensity * 0.7, rotation: 15 };
    case 'FORWARD':
      // İleri hareket için Y değerini negatif yapıyoruz (yukarı hareket)
      return { x: 0, y: -scaledIntensity, rotation: 0 };
    case 'BACKWARD':
      // Geri hareket için Y değerini pozitif yapıyoruz (aşağı hareket)
      return { x: 0, y: scaledIntensity, rotation: 0 };
    case 'LEFT':
      return { x: -scaledIntensity, y: 0, rotation: -10 };
    case 'RIGHT':
      return { x: scaledIntensity, y: 0, rotation: 10 };
    case 'STOP':
      return { x: 0, y: 0, rotation: 0 };
    default:
      console.log('❌ Unknown movement type:', movementType);
      return { x: 0, y: 0, rotation: 0 };
  }
};