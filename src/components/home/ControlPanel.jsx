// src/components/home/ControlPanel.jsx

import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { HornButton, LightButton, NeonButton } from '../ControlButtons';
import { useCarControlContext } from '../../context/CarControlContext';
import {
  headLightOn,
  headLightOff,
  hornOn,
  hornOff,
  isConnected,
  neonLightOn,
  neonLightOff,
} from '../../bluetooth/bluetoothUtils';

const ControlPanel = ({ 
  type,
  isHeadLightToggled, 
  setIsHeadLightToggled,
  isNeonLightToggled,
  setIsNeonLightToggled 
}) => {
  const { 
    setHeadLightOn, 
    direction 
  } = useCarControlContext();

  const handleHornPress = async () => {
    try {
      const connected = await isConnected();
      if (!connected) {
        return Alert.alert('Bağlantı Hatası', 'Cihaz bağlı değil.');
      }
      
      await hornOn();
      await new Promise((resolve) => setTimeout(resolve, 300));
      await hornOff();
    } catch (error) {
      console.error('Horn error:', error);
      Alert.alert('Komut Hatası', 'Korna komutu gönderilemedi.');
    }
  };

  const handleLightPress = async () => {
    const newToggle = !isHeadLightToggled;
    setIsHeadLightToggled(newToggle);
    
    try {
      const connected = await isConnected();
      if (!connected) {
        setIsHeadLightToggled(!newToggle);
        return Alert.alert('Bağlantı Hatası', 'Cihaz bağlı değil.');
      }
      
      if (newToggle) {
        await headLightOn();
        setHeadLightOn(true);
      } else {
        await headLightOff();
        if (!direction) {
          setHeadLightOn(false);
        }
      }
    } catch (error) {
      console.error('Light toggle error:', error);
      Alert.alert('Komut Hatası', 'Far komutu gönderilemedi.');
      setIsHeadLightToggled(!newToggle);
    }
  };

  const handleNeonLightPress = async () => {
    const newToggle = !isNeonLightToggled;
    setIsNeonLightToggled(newToggle);
    
    try {
      const connected = await isConnected();
      if (!connected) {
        setIsNeonLightToggled(!newToggle);
        return Alert.alert('Bağlantı Hatası', 'Cihaz bağlı değil.');
      }
      
      if (newToggle) {
        await neonLightOn();
      } else {
        await neonLightOff();
      }
    } catch (error) {
      console.error('Neon light toggle error:', error);
      Alert.alert('Komut Hatası', 'Neon ışık komutu gönderilemedi.');
      setIsNeonLightToggled(!newToggle);
    }
  };

  if (type === 'horn') {
    return (
      <View style={styles.hornContainer}>
        <HornButton onHornPress={handleHornPress} />
      </View>
    );
  }

  if (type === 'lights') {
    return (
      <View style={styles.lightContainer}>
        <LightButton 
          onLightPress={handleLightPress} 
          isHeadLightToggled={isHeadLightToggled} 
        />
        <NeonButton 
          onNeonLightPress={handleNeonLightPress} 
          isNeonLightToggled={isNeonLightToggled} 
        />
      </View>
    );
  }

  return null;
};

const styles = StyleSheet.create({
  hornContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  lightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
  },
});

export default ControlPanel;