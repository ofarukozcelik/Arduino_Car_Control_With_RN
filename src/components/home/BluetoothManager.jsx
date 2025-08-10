// src/components/home/BluetoothManager.jsx

import React from 'react';
import { BluetoothButton } from '../ControlButtons';
import BluetoothConnection from '../../bluetooth/BluetoothConnection';
import ConnectionStatusModal from '../ConnectionStatusModal'; // Yeni component
import { useBluetoothManager } from '../../hooks/useBluetoothManager';
import { useDevicePermissions } from '../../hooks/useDevicePermissions';

const BluetoothManager = () => {
  const {
    isBluetoothToggled,
    connectedDevice,
    isBluetoothModalVisible,
    handleDeviceConnected,
    openBluetoothModal,
    closeBluetoothModal,
    connectionStatus, // Yeni state
    closeConnectionStatusModal, // Yeni fonksiyon
  } = useBluetoothManager();

  const { requestBluetoothPermissions } = useDevicePermissions();

  const handleBluetoothPress = async () => {
    const hasPermissions = await requestBluetoothPermissions();
    if (!hasPermissions) return;
    
    openBluetoothModal();
  };

  return (
    <>
      <BluetoothButton 
        onBluetoothPress={handleBluetoothPress} 
        isBluetoothToggled={isBluetoothToggled} 
      />
      
      <BluetoothConnection
        visible={isBluetoothModalVisible}
        onClose={closeBluetoothModal}
        onDeviceConnected={handleDeviceConnected}
      />
      
      {/* Yeni Connection Status Modal'ı */}
      <ConnectionStatusModal
        isVisible={connectionStatus.visible}
        message={connectionStatus.message}
        type={connectionStatus.type}
        onClose={closeConnectionStatusModal}
      />
    </>
  );
};

export default BluetoothManager;