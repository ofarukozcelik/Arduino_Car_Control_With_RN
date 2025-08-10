// ControlButtons.jsx
import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { BluetoothIcon, HornIcon, LightIcon } from '../assets/icons';

// Bluetooth butonu için ayrı komponent
export function BluetoothButton({ onBluetoothPress, isBluetoothToggled }) {
  return (
    <TouchableOpacity
      onPress={onBluetoothPress}
      style={[
        styles.bluetoothButton,
        { backgroundColor: isBluetoothToggled ? '#0af' : '#666' },
      ]}
    >
      <BluetoothIcon
        width={30}
        height={30}
        isToggled={isBluetoothToggled}
        fillColor="#fff"
        toggledFillColor="#fff"
      />
    </TouchableOpacity>
  );
}


// Korna butonu için ayrı komponent
export function HornButton({ onHornPress }) {
  return (
    <TouchableOpacity onPress={onHornPress} style={styles.hornButton}>
      <HornIcon width={30} height={30} fill="#fff" />
    </TouchableOpacity>
  );
}

// Far butonu için ayrı komponent
export function LightButton({ onLightPress, isHeadLightToggled }) {
  return (
    <TouchableOpacity onPress={onLightPress} style={styles.lightButton}>
      <LightIcon
        width={30}
        height={30}
        isToggled={isHeadLightToggled}
        fillColor="#888"
        strokeColor="#888"
        toggledFillColor="#fff"
        toggledStrokeColor="#fff"
      />
    </TouchableOpacity>
  );
}

// Neon butonu için ayrı komponent
export function NeonButton({ onNeonLightPress, isNeonLightToggled }) {
  return (
    <TouchableOpacity onPress={onNeonLightPress} style={styles.neonButton}>
      <LightIcon
        width={30}
        height={30}
        isToggled={isNeonLightToggled}
        fillColor="#888"
        strokeColor="#888"
        toggledFillColor="#0079FF"
        toggledStrokeColor="#0079FF"
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bluetoothButton: {
    position: 'absolute',
    top: 25,
    right: 25,
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 50,
    zIndex: 10,
  },
  hornButton: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 50,
    marginLeft: 20,
    zIndex: 999,
    elevation: 10,
  },
  lightButton: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 50,
    marginRight: 20,
  },
  neonButton: {
    backgroundColor: '#222',
    padding: 12,
    borderRadius: 50,
    marginRight: 20,
  },
});