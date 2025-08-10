# Arduino Bluetooth Controlled Car - React Native App

This React Native application allows wireless control of an Arduino-based model car via Bluetooth (HC-06 module). The app communicates with the car to control movement directions and special features like headlights, neon lights, and horn. You can also find the [Arduino codes](./arduino/arduinoCar.ino) of the application in the attachment.

## 🚗 Features

- 📡 Bluetooth connection with HC-06 module
- 🕹️ Custom-built virtual joystick for movement
  - Forward / Backward / Left / Right / Diagonal directions
- 💡 Headlight toggle
- 💡 Neon light toggle
- 🔊 Horn control
- 📱 Responsive UI with smooth animations
- 🔌 Manual and automatic Bluetooth reconnect support

## 🔧 Technologies & Libraries Used
🧠 Core Technologies
React Native 0.80.1 — Mobile app development framework.
React 19.1.0 — JavaScript library for building UI components.

📡 Communication
react-native-bluetooth-classic ^1.73.0-rc.14 — For serial communication over Bluetooth Classic (HC-06 module).

🎮 Control & Input
react-native-virtual-joystick ^0.1.9 — For creating the virtual joystick interface (customized in the project).
react-native-gesture-handler ^2.27.2 — Handles gesture-based interactions.
react-native-reanimated ^3.19.0 — Enables performant animations and gesture-based UI.

🧩 Navigation
@react-navigation/native ^7.1.14 — For managing navigation and screens.
@react-navigation/native-stack ^7.3.21 — Native stack navigator for better performance.

💡 UI Enhancements
react-native-safe-area-context ^5.5.2 — Handles safe areas for different devices.
react-native-svg ^15.12.0 — Used to render scalable vector graphics (SVGs).
@react-native/new-app-screen 0.80.1 — Default screen layout for new React Native apps.

## 🎮 Custom Virtual Joystick

Although we initially tested third-party joystick packages, the final implementation uses a custom-built joystick component for more flexibility and smoother control.

## 🔌 Bluetooth Communication

The app connects to the **HC-06 Bluetooth module**, which communicates with the Arduino-based vehicle to:
- Send directional commands
- Trigger lights and horn
- Handle disconnections/reconnects

## App Photo:

![*AppPhoto*](./src/assets/ArduinoCar.jpg)

## App Video:

![*AppGif*](./src/assets/ArduinoCar.gif)