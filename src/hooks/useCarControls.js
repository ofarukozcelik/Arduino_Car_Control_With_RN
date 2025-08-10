// src/hooks/useCarControls.js

import { useState } from 'react';

export const useCarControls = () => {
  const [signalLeftFront, setSignalLeftFront] = useState(false);
  const [signalLeftBack, setSignalLeftBack] = useState(false);
  const [signalRightFront, setSignalRightFront] = useState(false);
  const [signalRightBack, setSignalRightBack] = useState(false);
  const [headLightOn, setHeadLightOn] = useState(false);
  const [reverseLightOn, setReverseLightOn] = useState(false);
  const [direction, setDirection] = useState(null);

  return {
    signalLeftFront,
    setSignalLeftFront,
    signalLeftBack,
    setSignalLeftBack,
    signalRightFront,
    setSignalRightFront,
    signalRightBack,
    setSignalRightBack,
    headLightOn,
    setHeadLightOn,
    reverseLightOn,
    setReverseLightOn,
    direction,
    setDirection,
  };
};