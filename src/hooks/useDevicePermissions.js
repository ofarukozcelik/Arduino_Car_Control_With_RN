// src/hooks/useDevicePermissions.js

import { Platform, PermissionsAndroid, Alert } from 'react-native';

export const useDevicePermissions = () => {
  const requestBluetoothPermissions = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);

        const allGranted = Object.values(granted).every(
          permission => permission === PermissionsAndroid.RESULTS.GRANTED,
        );

        if (!allGranted) {
          Alert.alert(
            'Bluetooth İzinleri',
            'Bluetooth kullanımı için tüm izinleri vermelisiniz.',
          );
        }

        return allGranted;
      } catch (err) {
        console.error('Permission error:', err);
        Alert.alert('İzin Hatası', 'Bluetooth izinleri alınırken hata oluştu.');
        return false;
      }
    }
    return true; // iOS için true döner
  };

  return {
    requestBluetoothPermissions,
  };
};
