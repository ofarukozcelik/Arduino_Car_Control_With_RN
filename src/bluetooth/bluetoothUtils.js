// src/bluetooth/bluetoothUtils.js
import RNBluetoothClassic from 'react-native-bluetooth-classic';

let connectedDevice = null;
let lastCommand = null;
let commandTimeout = null;
let isCommandInProgress = false;

// Eşleştirilmiş cihazları listele
export async function listPairedDevices() {
  try {
    console.log('Listing paired devices...');
    const devices = await RNBluetoothClassic.getBondedDevices();
    console.log('Paired devices found:', devices.length);

    devices.forEach((device, index) => {
      console.log(`Device ${index + 1}: ${device.name} (${device.id})`);
    });

    return devices;
  } catch (error) {
    console.error('Error listing devices:', error);
    throw error;
  }
}

// Cihaza bağlan
export async function connectToDevice(device) {
  try {
    console.log(
      `Attempting connection to device: ${device.name} (${device.id})`,
    );

    // Önce mevcut bağlantıyı kes
    if (connectedDevice) {
      console.log('Disconnecting from previous device...');
      await disconnect();
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    console.log('Connecting to device...');
    connectedDevice = await RNBluetoothClassic.connectToDevice(device.id);

    // Bağlantı kontrolü
    const isDeviceConnected = await connectedDevice.isConnected();
    console.log('Connection status after connect:', isDeviceConnected);

    if (!isDeviceConnected) {
      connectedDevice = null;
      throw new Error('Device disconnected immediately after connecting');
    }

    // Değişkenleri sıfırla
    lastCommand = null;
    isCommandInProgress = false;
    if (commandTimeout) {
      clearTimeout(commandTimeout);
      commandTimeout = null;
    }

    console.log(`Successfully connected to ${device.name}`);
    return connectedDevice;
  } catch (error) {
    console.error('Connection error:', error);
    connectedDevice = null;
    isCommandInProgress = false;
    throw new Error(`Bağlantı hatası: ${error.message}`);
  }
}

// Bağlantıyı kes
export async function disconnect() {
  try {
    if (!connectedDevice) {
      console.log('No device to disconnect');
      return;
    }

    console.log('Disconnecting device...');

    // Önce stop komutu gönder
    try {
      if (!isCommandInProgress) {
        await connectedDevice.write('S');
        console.log('Stop command sent before disconnect');
        await new Promise(resolve => setTimeout(resolve, 300));
      }
    } catch (error) {
      console.error('Could not send stop before disconnect:', error);
    }

    await connectedDevice.disconnect();
    console.log('Device disconnected');
  } catch (error) {
    console.error('Disconnect error:', error);
  } finally {
    // Her durumda değişkenleri temizle
    connectedDevice = null;
    lastCommand = null;
    isCommandInProgress = false;
    if (commandTimeout) {
      clearTimeout(commandTimeout);
      commandTimeout = null;
    }
  }
}

// Bağlantı durumu kontrolü
export async function isConnected() {
  try {
    if (!connectedDevice) {
      return false;
    }

    const connected = await connectedDevice.isConnected();

    if (!connected) {
      console.log('Device connection lost');
      connectedDevice = null;
      lastCommand = null;
      isCommandInProgress = false;
    }

    return connected;
  } catch (error) {
    console.error('Connection check error:', error);
    connectedDevice = null;
    lastCommand = null;
    isCommandInProgress = false;
    return false;
  }
}

// Güvenli komut gönderme - İYİLEŞTİRİLMİŞ VERSİYON
async function sendCommand(command) {
  // Komut gönderimi sırasında kilit kontrolü
  if (isCommandInProgress) {
    console.log(`Command ${command} blocked - another command in progress`);
    return;
  }

  try {
    isCommandInProgress = true;

    if (!connectedDevice) {
      throw new Error('No device connected');
    }

    const connected = await connectedDevice.isConnected();
    if (!connected) {
      connectedDevice = null;
      throw new Error('Device disconnected');
    }

    // Duplicate command kontrolü (stop hariç)
    if (lastCommand === command && command !== 'S') {
      console.log(`Skipping duplicate command: ${command}`);
      return;
    }

    console.log(`Sending command: ${command}`);

    // Bluetooth yazma işlemi
    await connectedDevice.write(command);
    lastCommand = command;

    // Auto-stop timeout (stop komutu hariç)
    if (command !== 'S') {
      if (commandTimeout) {
        clearTimeout(commandTimeout);
      }

      commandTimeout = setTimeout(async () => {
        try {
          if (
            connectedDevice &&
            (await connectedDevice.isConnected()) &&
            !isCommandInProgress
          ) {
            console.log('Auto-stop timeout triggered');
            isCommandInProgress = true;
            await connectedDevice.write('S');
            lastCommand = 'S';
            isCommandInProgress = false;
          }
        } catch (error) {
          console.error('Auto-stop error:', error);
          isCommandInProgress = false;
        }
        commandTimeout = null;
      }, 3000); // 3 saniye sonra otomatik dur
    }

    // Komutlar arası bekleme süresi artırıldı
    await new Promise(resolve => setTimeout(resolve, 200));
  } catch (error) {
    console.error(`Command send error: ${error.message}`);

    // Bağlantı hatası durumunda temizlik
    if (
      error.message.includes('disconnected') ||
      error.message.includes('No device')
    ) {
      connectedDevice = null;
      lastCommand = null;
      if (commandTimeout) {
        clearTimeout(commandTimeout);
        commandTimeout = null;
      }
    }

    throw error;
  } finally {
    isCommandInProgress = false;
  }
}

// Hareket komutları
export async function moveForward() {
  console.log('Move Forward (F)');
  return sendCommand('F');
}

export async function moveBackward() {
  console.log('Move Backward (B)');
  return sendCommand('B');
}

export async function turnLeft() {
  console.log('Turn Left (L)');
  return sendCommand('L');
}

export async function turnRight() {
  console.log('Turn Right (R)');
  return sendCommand('R');
}

export async function stop() {
  console.log('STOP (S)');

  // Stop komutu için timeout temizle
  if (commandTimeout) {
    clearTimeout(commandTimeout);
    commandTimeout = null;
  }

  // Stop komutu için kilit kontrol etme - acil durum
  if (isCommandInProgress) {
    console.log('Force sending STOP command despite lock');
  }

  const wasInProgress = isCommandInProgress;
  isCommandInProgress = false; // Stop için kilidi kaldır

  try {
    await sendCommand('S');
  } catch (error) {
    isCommandInProgress = wasInProgress; // Hata durumunda eski durumu geri yükle
    throw error;
  }
}

// Işık komutları
export async function headLightOn() {
  console.log('Head Light Animation: Blink x2, then Stay On');

  try {
    await sendCommand('W');
    await new Promise(resolve => setTimeout(resolve, 200));

    await sendCommand('w');
    await new Promise(resolve => setTimeout(resolve, 100));

    await sendCommand('W');
    await new Promise(resolve => setTimeout(resolve, 200));

    await sendCommand('w');
    await new Promise(resolve => setTimeout(resolve, 100));

    await sendCommand('W');
  } catch (error) {
    console.error('Headlight animation error:', error);
  }
}

export async function headLightOff() {
  console.log('Head Light Off (w)');
  return sendCommand('w');
}

// Korna komutları
export async function hornOn() {
  console.log('Horn On (V)');
  return sendCommand('V');
}

export async function hornOff() {
  console.log('Horn Off (v)');
  return sendCommand('v');
}

// Diğer komutlar
export async function moveForwardLeft() {
  return sendCommand('G');
}

export async function moveForwardRight() {
  return sendCommand('I');
}

export async function moveBackwardLeft() {
  return sendCommand('H');
}

export async function moveBackwardRight() {
  return sendCommand('J');
}

export async function backLightOn() {
  return sendCommand('U');
}

export async function backLightOff() {
  return sendCommand('u');
}

export async function neonLightOn() {
  return sendCommand('X');
}

export async function neonLightOff() {
  return sendCommand('x');
}

// Generic data gönderme
export async function sendData(data) {
  const dataToSend = typeof data === 'string' ? data : JSON.stringify(data);
  return sendCommand(dataToSend);
}

// Acil durdurma
export async function emergencyStop() {
  console.log('EMERGENCY STOP!');

  if (commandTimeout) {
    clearTimeout(commandTimeout);
    commandTimeout = null;
  }

  // Acil durumda kilidi bypass et
  isCommandInProgress = false;

  try {
    if (connectedDevice && (await connectedDevice.isConnected())) {
      // Tek stop komutu yeterli - çoklu gönderim sorun yaratabilir
      await connectedDevice.write('S');
      lastCommand = 'S';
      console.log('Emergency stop command sent');
    }
  } catch (error) {
    console.error('Emergency stop error:', error);
    throw error;
  }
}

// Utility fonksiyonları
export function getConnectedDevice() {
  return connectedDevice;
}

export function getLastCommand() {
  return lastCommand;
}

export function getConnectionStatus() {
  return {
    device: connectedDevice,
    lastCommand: lastCommand,
    hasTimeout: commandTimeout !== null,
    isCommandInProgress: isCommandInProgress,
  };
}
