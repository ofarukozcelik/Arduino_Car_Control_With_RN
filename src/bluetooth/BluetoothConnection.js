// /src/bluetooth/BluetoothConnection.js
import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { listPairedDevices, connectToDevice } from './bluetoothUtils';

export default function BluetoothConnection({
  visible,
  onClose,
  onDeviceConnected,
}) {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connectingId, setConnectingId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (visible) {
      fetchDevices();
    }
  }, [visible]);

  async function fetchDevices() {
    setLoading(true);
    setError(null);
    try {
      const pairedDevices = await listPairedDevices();
      setDevices(pairedDevices);
    } catch (e) {
      setError('Failed to fetch devices.');
    } finally {
      setLoading(false);
    }
  }

  async function handleConnect(device) {
    setConnectingId(device.id);
    setError(null);
    try {
      await connectToDevice(device);
      onDeviceConnected(device);
      onClose();
    } catch (e) {
      setError('Connection failed. Try again.');
    } finally {
      setConnectingId(null);
    }
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.modal}>
          <Text style={styles.title}>Select Bluetooth Device</Text>
          {loading && <ActivityIndicator size="large" color="#0af" />}
          {error && <Text style={styles.error}>{error}</Text>}
          <FlatList
            data={devices}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.deviceItem}
                disabled={connectingId !== null}
                onPress={() => handleConnect(item)}
              >
                <Text style={styles.deviceName}>
                  {item.name || 'Unnamed Device'}
                </Text>
                {connectingId === item.id && (
                  <ActivityIndicator size="small" color="#0af" />
                )}
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              !loading && (
                <Text style={styles.empty}>No paired devices found.</Text>
              )
            }
          />
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: '#00000088',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: '#111',
    borderRadius: 10,
    maxHeight: '90%',
    padding: 20,
    maxWidth: 200,
  },
  title: {
    fontSize: 20,
    color: '#0af',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  deviceItem: {
    padding: 15,
    borderBottomColor: '#333',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  deviceName: {
    color: '#fff',
    fontSize: 16,
  },
  error: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
  },
  empty: {
    color: '#888',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 20,
  },
  closeButton: {
    marginTop: 15,
    backgroundColor: '#0af',
    paddingVertical: 10,
    borderRadius: 6,
  },
  closeText: {
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
