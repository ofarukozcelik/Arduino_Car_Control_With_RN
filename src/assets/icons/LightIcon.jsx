import React from 'react';
import Svg, { Path, Circle } from 'react-native-svg';

export function LightIcon({ 
  width = 30, 
  height = 30, 
  isToggled = false,
  fillColor = "#888",
  strokeColor = "#888",
  toggledFillColor = "#fff",
  toggledStrokeColor = "#fff"
}) {
  const fill = isToggled ? toggledFillColor : fillColor;
  const stroke = isToggled ? toggledStrokeColor : strokeColor;
  
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r={isToggled ? 7 : 6} fill={fill} />
      <Path
        d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {!isToggled && (
        <Path
          d="M4 4 L20 20"
          stroke="red"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}
    </Svg>
  );
}