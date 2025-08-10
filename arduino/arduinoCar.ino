/*
 * Modern RC Car Control System
 * RC car controlled via Bluetooth
 * Developer: Modernized version
 */

// Pin definitions
const int MOTOR_FORWARD_PIN = 2;
const int MOTOR_BACKWARD_PIN = 3;
const int MOTOR_LEFT_PIN = 4;
const int MOTOR_RIGHT_PIN = 5;
const int FRONT_LIGHT_PIN = 6;
const int BACK_LIGHT_PIN = 7;
const int HORN_PIN = 8;
const int HAZARD_LIGHT_PIN = 9;

// State variables
char currentCommand = 'S';
bool frontLightState = false;
bool backLightState = false;
bool hazardLightState = false;

// Timing variables
unsigned long lastHornTime = 0;
const int HORN_INTERVAL = 100;

void setup() {
  Serial.begin(9600);

  // Initialize pin modes
  initializePins();

  // Set initial state - stop all motors
  stopAllMotors();

  Serial.println("RC Car system initialized");
}

void loop() {
  readBluetoothCommand();
  executeCommand();
  delay(10); // Small delay to reduce CPU load
}

void initializePins() {
  pinMode(MOTOR_FORWARD_PIN, OUTPUT);
  pinMode(MOTOR_BACKWARD_PIN, OUTPUT);
  pinMode(MOTOR_LEFT_PIN, OUTPUT);
  pinMode(MOTOR_RIGHT_PIN, OUTPUT);
  pinMode(FRONT_LIGHT_PIN, OUTPUT);
  pinMode(BACK_LIGHT_PIN, OUTPUT);
  pinMode(HORN_PIN, OUTPUT);
  pinMode(HAZARD_LIGHT_PIN, OUTPUT);
}

void readBluetoothCommand() {
  if (Serial.available() > 0) {
    currentCommand = Serial.read();
  }
}

void executeCommand() {
  // Stop all motor outputs before new action
  stopAllMotors();

  switch (currentCommand) {
    // Movement commands
    case 'F': // Forward
      digitalWrite(MOTOR_FORWARD_PIN, HIGH);
      break;

    case 'B': // Backward
      digitalWrite(MOTOR_BACKWARD_PIN, HIGH);
      break;

    case 'L': // Left
      digitalWrite(MOTOR_LEFT_PIN, HIGH);
      break;

    case 'R': // Right
      digitalWrite(MOTOR_RIGHT_PIN, HIGH);
      break;

    case 'G': // Forward-Left
      digitalWrite(MOTOR_FORWARD_PIN, HIGH);
      digitalWrite(MOTOR_LEFT_PIN, HIGH);
      break;

    case 'I': // Forward-Right
      digitalWrite(MOTOR_FORWARD_PIN, HIGH);
      digitalWrite(MOTOR_RIGHT_PIN, HIGH);
      break;

    case 'H': // Backward-Left
      digitalWrite(MOTOR_BACKWARD_PIN, HIGH);
      digitalWrite(MOTOR_LEFT_PIN, HIGH);
      break;

    case 'J': // Backward-Right
      digitalWrite(MOTOR_BACKWARD_PIN, HIGH);
      digitalWrite(MOTOR_RIGHT_PIN, HIGH);
      break;

    // Light controls
    case 'W': // Turn on front light
      frontLightState = true;
      digitalWrite(FRONT_LIGHT_PIN, HIGH);
      break;

    case 'w': // Turn off front light
      frontLightState = false;
      digitalWrite(FRONT_LIGHT_PIN, LOW);
      break;

    case 'U': // Turn on back light
      backLightState = true;
      digitalWrite(BACK_LIGHT_PIN, HIGH);
      break;

    case 'u': // Turn off back light
      backLightState = false;
      digitalWrite(BACK_LIGHT_PIN, LOW);
      break;

    case 'X': // Turn on hazard light
      hazardLightState = true;
      digitalWrite(HAZARD_LIGHT_PIN, HIGH);
      break;

    case 'x': // Turn off hazard light
      hazardLightState = false;
      digitalWrite(HAZARD_LIGHT_PIN, LOW);
      break;

    // Sound controls
    case 'V': // Activate horn
      playHorn();
      break;

    case 'v': // Deactivate horn
      digitalWrite(HORN_PIN, LOW);
      break;

    case 'S': // Stop (default state)
    default:
      // All motors are already stopped
      break;
  }
}

void stopAllMotors() {
  digitalWrite(MOTOR_FORWARD_PIN, LOW);
  digitalWrite(MOTOR_BACKWARD_PIN, LOW);
  digitalWrite(MOTOR_LEFT_PIN, LOW);
  digitalWrite(MOTOR_RIGHT_PIN, LOW);
}

void playHorn() {
  unsigned long currentTime = millis();

  // Simple horn blinking pattern
  if (currentTime - lastHornTime >= HORN_INTERVAL) {
    digitalWrite(HORN_PIN, !digitalRead(HORN_PIN)); // Toggle horn state
    lastHornTime = currentTime;
  }
}

// Debug function - optional use
void printStatus() {
  Serial.print("Command: ");
  Serial.print(currentCommand);
  Serial.print(" | Front Light: ");
  Serial.print(frontLightState);
  Serial.print(" | Back Light: ");
  Serial.print(backLightState);
  Serial.print(" | Hazard: ");
  Serial.println(hazardLightState);
}
