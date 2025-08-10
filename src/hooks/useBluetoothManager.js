// src/hooks/useBluetoothManager.js

import { useState, useEffect, useRef } from 'react';
import {
  isConnected,
  connectToDevice,
  getConnectedDevice,
  disconnect,
} from '../bluetooth/bluetoothUtils';

export const useBluetoothManager = () => {
  const [isBluetoothToggled, setIsBluetoothToggled] = useState(false);
  const [connectedDevice, setConnectedDevice] = useState(null);
  const [isBluetoothModalVisible, setBluetoothModalVisible] = useState(false);

  // Bağlantı durumu için yeni state
  const [connectionStatus, setConnectionStatus] = useState({
    visible: false,
    message: '',
    type: null, // 'success', 'error', 'disconnected' gibi tipler
  });

  const connectionCheckRef = useRef(null);
  const cleanupRef = useRef(false);

  // Bluetooth Bağlantı Kontrolü
  useEffect(() => {
    let isMounted = true;

    const checkConnection = async () => {
      if (!isMounted) return;

      try {
        const connected = await isConnected();
        const device = getConnectedDevice();

        if (!isMounted) return;

        setIsBluetoothToggled(connected);
        setConnectedDevice(device);

        if (!connected && connectedDevice && !cleanupRef.current) {
          // Bağlantı kesildiğinde modalı göster
          setConnectionStatus({
            visible: true,
            message: 'Bluetooth cihazı ile bağlantı kesildi.',
            type: 'disconnected',
          });
          cleanupRef.current = true;
        }

        if (connected) {
          cleanupRef.current = false;
        }
      } catch (error) {
        if (!isMounted) return;
        console.error('Connection check error:', error);
        setIsBluetoothToggled(false);
        setConnectedDevice(null);
      }
    };

    checkConnection();
    connectionCheckRef.current = setInterval(checkConnection, 5000);

    return () => {
      isMounted = false;
      if (connectionCheckRef.current) {
        clearInterval(connectionCheckRef.current);
        connectionCheckRef.current = null;
      }
    };
  }, [connectedDevice]);

  const handleDeviceConnected = async device => {
    try {
      if (connectedDevice) {
        await disconnect();
      }

      const connected = await connectToDevice(device);

      if (connected) {
        setConnectedDevice(connected);
        setIsBluetoothToggled(true);
        setBluetoothModalVisible(false);
        cleanupRef.current = false;

        // Bağlandı modalını göster
        setConnectionStatus({
          visible: true,
          message: `${device.name} cihazına bağlandı.`,
          type: 'success',
        });
      } else {
        throw new Error('Connection returned null');
      }
    } catch (error) {
      console.error('Device connection error:', error);

      // Hata modalını göster
      setConnectionStatus({
        visible: true,
        message: `Cihaza bağlanırken hata oluştu:\n${error.message}`,
        type: 'error',
      });

      setConnectedDevice(null);
      setIsBluetoothToggled(false);
    }
  };

  const openBluetoothModal = () => {
    setBluetoothModalVisible(true);
  };

  const closeBluetoothModal = () => {
    setBluetoothModalVisible(false);
  };

  // Bağlantı durumu modalını kapatmak için fonksiyon
  const closeConnectionStatusModal = () => {
    setConnectionStatus({ ...connectionStatus, visible: false });
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (connectionCheckRef.current) {
        clearInterval(connectionCheckRef.current);
      }
      disconnect().catch(console.error);
    };
  }, []);

  return {
    isBluetoothToggled,
    connectedDevice,
    isBluetoothModalVisible,
    handleDeviceConnected,
    openBluetoothModal,
    closeBluetoothModal,
    connectionStatus, // Yeni state'i return ediyoruz
    closeConnectionStatusModal, // Yeni fonksiyonu return ediyoruz
  };
};
