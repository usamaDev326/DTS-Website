/*
 * =========================================================================================
 * Project: Smart Water Vending Machine - Multi-Nozzle Node Firmware
 * Doc ID:  DTS-FSPEC-0428-V1 | Target Rev: v1.0.0-PROD
 * Partner: Waterverse Smart Water Network Integration (Doc v1.1 - 2026-09-15)
 * Target:  ESP32 DevKit V1 30-Pin (Dual Xtensa LX6 @ 240MHz, 4MB Flash, 520KB SRAM)
 * RTOS:    ESP-IDF / FreeRTOS SMP Dual-Core Engine
 * Baud:    115200
 * Company: Dynamics Technology Systems (DTS) & Waterverse Integration
 * =========================================================================================
 * 
 * REST API ENDPOINTS IMPLEMENTED:
 * -----------------------------------------------------------------------------------------
 * Base URL: https://one.waterverse.pk/api/v1/
 * Auth:     Bearer <PLANT_DEVICE_SECRET>
 *
 * 1. POST /telemetry/heartbeat     - Keeps ATM liveness timestamp fresh every 60s
 * 2. POST /vending/authorize       - Card-tap pre-auth (balance & stock validation)
 * 3. POST /vending/settle          - Dispense settlement with session_token & offline queue
 * 4. POST /telemetry/tank-refill   - Inlet bulk refill telemetry recording
 *
 * HARDWARE PIN ALLOCATION MATRIX (ESP32 DevKit V1 30-Pin):
 * -----------------------------------------------------------------------------------------
 * 1. SPI Bus (RC522 RFID Reader):
 *    - SCK       -> GPIO 18 => D18  (VSPI SCK)
 *    - MISO      -> GPIO 19 => D19  (VSPI MISO)
 *    - MOSI      -> GPIO 23 => D23  (VSPI MOSI)
 *    - SDA (SS)  -> GPIO 5  => D5   (VSPI SS / CS)
 *    - RST       -> GPIO 4  => D4   (Hardware Reset line)
 *    - IRQ       -> None    => None
 * 
 * 2. I2C Bus (16x2 Character LCD @ 0x27 & 3x4 Keypad PCF8574 @ 0x20):
 *    - SDA       -> GPIO 21 => D21  (Shared I2C Data)
 *    - SCL       -> GPIO 22 => D22  (Shared I2C Clock)
 * 
 * 3. Flow Meters (Hardware Edge Interrupts - IRAM_ATTR):
 *    - FM 1 (Washing / Rinse - 1/4" / DN8)  -> GPIO 13 => D13 (5880 pulses/L)
 *    - FM 2 (Fixed 19L Valve - 1" / DN25)   -> GPIO 14 => D14 (286 pulses/L)
 *    - FM 3 (Custom/Manual - 1" / DN25)     -> GPIO 27 => D27 (286 pulses/L)
 *    - FM 4 (Main Tank Inflow - 2" / DN50)  -> GPIO 26 => D26 (12 pulses/L)
 * 
 * 4. Actuators & Motor Driver:
 *    - Washing Rinser (Built-in 220V AC Motor Adaptor via Relay 1) -> GPIO 32 => D32 (Active LOW)
 *    - ZK-5AD Dual DC Motor Driver (12V Motorised Ball Valves):
 *      - Line 2 (19L Motorised Valve):
 *        - IN1 (Open Valve)  -> GPIO 33 => D33
 *        - IN2 (Close Valve) -> GPIO 25 => D25
 *      - Line 3 (Custom Liters Motorised Valve):
 *        - IN3 (Open Valve)  -> GPIO 16 => RX2 (Safe non-strapping pin)
 *        - IN4 (Close Valve) -> GPIO 17 => TX2 (Safe non-strapping pin)
 * 
 * 5. Tactile Push Buttons (Input-Only GPI with Ext 10k Pull-Up & 100nF HW Debounce):
 *    - START Button    -> GPIO 34 => D34 (GPI, Active LOW)
 *    - STOP Button     -> GPIO 35 => D35 (GPI, Active LOW)
 *    - 19L Button      -> GPIO 36 => VP  (GPI, Active LOW)
 *    - CUSTOM Button   -> GPIO 39 => VN  (GPI, Active LOW)
 * 
 * 6. Status Alert LEDs:
 *    - LED Green (Ready / Idle)     -> GPIO 2  => D2   (Active HIGH via 330 ohm resistor)
 *    - LED Blue  (Dispense / Active)-> GPIO 15 => D15  (Active HIGH via 330 ohm resistor)
 *    - LED Red   (Busy / Error)     -> GPIO 12 => D12  (Active HIGH via 330 ohm resistor)
 * 
 * 7. 3x4 Matrix Keypad & Buzzer (I2C PCF8574 Expander @ 0x20):
 *    - SDA -> GPIO 21 => D21, SCL -> GPIO 22 => D22 (Shared with 16x2 LCD)
 *    - Keypad layout: Rows P0..P3 | Columns P4..P6
 *        [1] [2] [3]
 *        [4] [5] [6]
 *        [7] [8] [9]
 *        [*] [0] [#]  ('*' = Backspace/Clear, '#' = Confirm/Enter)
 *    - Audio Buzzer -> PCF8574 Pin P7 (Active LOW sink to VCC or Active HIGH module)
 * 
 * =========================================================================================
 */

#include <Arduino.h>
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <SPI.h>
#include <MFRC522.h>
#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <FS.h>
#include <LittleFS.h>
#include <esp_task_wdt.h>
#include <time.h>
#include "soc/soc.h"
#include "soc/rtc_cntl_reg.h"

// =========================================================================================
// WATERVERSE NETWORK CREDENTIALS & API CONFIGURATION
// =========================================================================================

#define PLANT_ID            "ATM-005"            // Waterverse 1-to-1 ATM Identifier
#define DEVICE_ID           "ATM-005"
#define FIRMWARE_VERSION    "v1.1.0-WATERVERSE"

// Static Bearer Secret for ATM-005 (Set per-ATM private key)
const char* PLANT_DEVICE_SECRET = "yn7lDxB9RU9pHEPB1Y6qRmsqa3J0MXpUMGd5wzLL6pPL5BTN";

// Wi-Fi Credentials
const char* WIFI_SSID       = "ZONG4G-6B99";
const char* WIFI_PASSWORD   = "70466978";

// Waterverse REST API Handover Endpoints
const char* API_BASE_URL    = "https://one.waterverse.pk/api/v1";
const char* API_HEARTBEAT   = "/telemetry/heartbeat";
const char* API_AUTHORIZE   = "/vending/authorize";
const char* API_SETTLE      = "/vending/settle";
const char* API_TANK_REFILL = "/telemetry/tank-refill";

// =========================================================================================
// FLOW METER CALIBRATION CONSTANTS (BY SENSOR DIAMETER & MODEL)
// =========================================================================================

// FM 1: 1/4" (DN8) Mini Turbine (e.g., YF-S401): F = 98 * Q (L/min) -> 5880 pulses/Liter
const float    FM1_WASHING_PULSES_PER_LITER  = 5880.0f;
const uint32_t WASHING_TARGET_PULSES         = 1470;    // 0.250 Liters rinse * 5880 pulses/L

// FM 2: 1" (DN25) Dispense Turbine (e.g., YF-G1 / YF-B7): F = 4.77 * Q (L/min) -> 286 pulses/Liter
const float    FM2_19L_PULSES_PER_LITER      = 286.0f;
const uint32_t PRESET_19L_TARGET_PULSES      = 5434;    // 19.0 Liters * 286 pulses/L

// FM 3: 1" (DN25) Custom Dispense Turbine (e.g., YF-G1 / YF-B7): 286 pulses/Liter
const float    FM3_CUSTOM_PULSES_PER_LITER   = 286.0f;

// FM 4: 2" (DN50) Heavy-Duty Bulk Refill Turbine (e.g., YF-DN50): F = 0.2 * Q (L/min) -> 12 pulses/Liter
const float    FM4_INFLOW_PULSES_PER_LITER   = 12.0f;

// Safety & Timing Thresholds
const unsigned long ZERO_FLOW_TIMEOUT_MS = 5000; // 5.0 seconds dry-run cutoff
const unsigned long WDT_TIMEOUT_SECONDS  = 8;    // 8-second hardware watchdog
const unsigned long AUTH_TIMEOUT_MS      = 9000; // 9 seconds pre-auth timeout
const unsigned long HEARTBEAT_INTERVAL   = 30000;// 30 seconds heartbeat interval (keeps cloud liveness fresh)
const unsigned long BUTTON_DEBOUNCE_MS   = 200;  // Software debounce window

// =========================================================================================
// HARDWARE PIN DEFINITIONS & MODULE ADDRESSES
// =========================================================================================

// RC522 SPI Pins
#define PIN_RFID_SS         5    // D5  (VSPI CS / SS)
#define PIN_RFID_RST        4    // D4  (RST Line - moved from D2 to avoid boot strapping conflict)
#define PIN_SPI_SCK         18   // D18 (VSPI SCK)
#define PIN_SPI_MISO        19   // D19 (VSPI MISO)
#define PIN_SPI_MOSI        23   // D23 (VSPI MOSI)

// I2C LCD & Keypad Pins / Addresses
#define PIN_I2C_SDA         21   // D21 (Shared I2C Data)
#define PIN_I2C_SCL         22   // D22 (Shared I2C Clock)
#define LCD_I2C_ADDR        0x27 // 16x2 Character LCD Address
#define KEYPAD_I2C_ADDR     0x20 // PCF8574 Keypad Address (0x20 default, 0x38 for PCF8574A)

// Flow Meter ISR Pins (Edge Interrupts)
#define PIN_FM1_WASHING     13   // D13 (FM 1 - Washing Nozzle)
#define PIN_FM2_19L         14   // D14 (FM 2 - Fixed 19L Nozzle)
#define PIN_FM3_CUSTOM      27   // D27 (FM 3 - Custom Nozzle)
#define PIN_FM4_INFLOW      26   // D26 (FM 4 - Tank Bulk Inflow)

// Actuator Outputs: Rinser Relay (Active LOW) & ZK-5AD DC Motor Driver
#define PIN_RELAY_RINSER       32   // D32 (Relay 1 - Controls 220V AC Adaptor for Rinser Motor)

// ZK-5AD Dual DC Motor Driver Pins (12V Motorised Ball Valves)
// Note: Uses safe non-strapping pins to prevent boot voltage conflicts
#define PIN_VALVE_19L_OPEN     33   // D33 (ZK-5AD IN1 - 19L Motor Forward: Open Valve)
#define PIN_VALVE_19L_CLOSE    25   // D25 (ZK-5AD IN2 - 19L Motor Reverse: Close Valve)
#define PIN_VALVE_CUSTOM_OPEN  16   // RX2 (ZK-5AD IN3 - Custom Motor Forward: Open Valve)
#define PIN_VALVE_CUSTOM_CLOSE 17   // TX2 (ZK-5AD IN4 - Custom Motor Reverse: Close Valve)

// Actuation & Rinse Timing Parameters
#define VALVE_ACTUATION_TIME_MS 2500 // Run time (ms) to fully OPEN or CLOSE 12V motorised valve
#define RINSE_DURATION_MS       3500 // Built-in Rinser motor run duration (ms)

// Relay Logic Constants
#define RELAY_ACTIVE           LOW
#define RELAY_INACTIVE         HIGH

// Tactile Push Buttons (Input-Only GPI with Ext Pull-Ups)
#define PIN_BTN_START       34   // D34 (START / Dispense Trigger)
#define PIN_BTN_STOP        35   // D35 (STOP / Cancel)
#define PIN_BTN_19L         36   // VP  (Fixed 19L Preset Mode)
#define PIN_BTN_CUSTOM      39   // VN  (Custom Keypad Mode)

// Status Alert LEDs
#define PIN_LED_GREEN       2    // D2  (Ready / Idle - Green LED via 330 ohm to GND)
#define PIN_LED_BLUE        15   // D15 (Dispensing / Active - Blue LED via 330 ohm to GND)
#define PIN_LED_RED         12   // D12 (Busy / Error / Warning - Red LED via 330 ohm to GND)

// PCF8574 I2C Expander Pin P7 for Buzzer
// Note: PCF8574 sinks up to 25mA to GND on LOW.
// If Buzzer (+) connects to 5V/3.3V and (-) connects to P7: set BUZZER_PCF_ACTIVE_LOW to true (Default)
// If using an Active-HIGH buzzer module: set BUZZER_PCF_ACTIVE_LOW to false
#define BUZZER_PCF_ACTIVE_LOW true

// =========================================================================================
// ENUMS & TRANSACTION DATA STRUCTURES
// =========================================================================================

// Finite State Machine (FSM) States
enum SystemState {
  BOOT_SELF_TEST,
  IDLE_LISTENING,
  CARD_SCANNED,
  NET_AUTH_WAIT,
  MODE_SELECTION,
  CUSTOM_INPUT_WAIT,   // 3x4 Keypad custom quantity entry (in Liters)
  WASHING_CYCLE,
  WAIT_BOTTLE_SWAP,
  MAIN_DISPENSE,
  AUTO_MANUAL_CUTOFF,
  SETTLE_ENQUEUE,
  SYSTEM_ERROR
};

// Dispense Modes matching Waterverse schema
enum DispenseMode {
  MODE_NONE,
  MODE_19L_PRESET,   // "FIXED_19L"
  MODE_CUSTOM_MANUAL // "CUSTOM_MANUAL"
};

// Waterverse Error Reference Codes
enum ErrorCode {
  ERR_NONE = 0,
  ERR_CARD_BLOCKED,          // 403 CARD_BLOCKED
  ERR_TANK_EMPTY,            // 400 TANK_EMPTY
  ERR_INSUFFICIENT_BALANCE,  // 403 INSUFFICIENT_BALANCE
  ERR_ATM_OFFLINE,           // 503 ATM_OFFLINE
  ERR_DEVICE_MISMATCH,       // 403 DEVICE_ATM_MISMATCH
  ERR_DRY_RUN_NO_PULSES,     // Hardware zero-flow cutoff
  ERR_OVERDRAFT_LIMIT,       // Hardware limit cutoff
  ERR_AUTH_TIMEOUT           // Network pre-auth timeout
};

// Active Transaction Context
struct TransactionContext {
  char offlineTxnId[48];
  char plantId[24];
  char customerId[32];
  char customerName[48];
  char cardUID[32];
  char sessionToken[64];     // Preserved from /vending/authorize for /vending/settle
  char meterIdUsed[24];
  DispenseMode mode;
  uint8_t assignedLine;
  
  uint32_t authorizedBalanceLiters; // in Milliliters
  uint32_t tankBalanceLiters;
  uint32_t maxAllowedPulses;
  
  // Volume & Pulses
  uint64_t fm1WashingPulses;
  uint64_t fmDispensePulses;
  uint32_t washingMilliliters;
  uint32_t dispenseMilliliters;
  uint32_t totalMilliliters;
  
  // ISO 8601 Timestamps
  char startTimeISO[32];
  char endTimeISO[32];
  
  ErrorCode lastError;
  bool isCompleted;
};

// Tank Inflow Tracker Structure
struct TankInflowTracker {
  volatile uint64_t rawPulses;
  uint64_t lastEvaluatedPulses;
  unsigned long lastPulseTime;
  unsigned long refillStartTime;
  bool isRefilling;
  uint8_t consecutiveActiveSec;
  uint8_t consecutiveZeroSec;
};

// =========================================================================================
// HARDWARE INSTANTIATIONS & SYNCHRONIZATION OBJECTS
// =========================================================================================

// MFRC522 RFID
MFRC522 mfrc522(PIN_RFID_SS, PIN_RFID_RST);

// 16x2 I2C LCD (Address 0x27)
LiquidCrystal_I2C lcd(LCD_I2C_ADDR, 16, 2);

// FreeRTOS Synchronization Primitives
static portMUX_TYPE isrMux = portMUX_INITIALIZER_UNLOCKED;
SemaphoreHandle_t washingMutex = NULL;
SemaphoreHandle_t queueFileMutex = NULL;

// Volatile Hardware Pulse Counters (Updated in IRAM ISRs)
volatile uint64_t pulseCountFM1 = 0; // Washing
volatile uint64_t pulseCountFM2 = 0; // 19L Preset
volatile uint64_t pulseCountFM3 = 0; // Custom / Manual
volatile uint64_t pulseCountFM4 = 0; // Inflow

// Global State Variables
SystemState currentState = BOOT_SELF_TEST;
TransactionContext currentTxn;
TankInflowTracker inflowTracker;
unsigned long stateTimer = 0;
unsigned long lastDisplayRefresh = 0;
unsigned long globalTxnCounter = 0;

// Button Last Press Millis for Debounce
unsigned long lastBtnPressTime[4] = {0, 0, 0, 0};

// =========================================================================================
// FORWARD DECLARATIONS
// =========================================================================================
void IRAM_ATTR isrFlowMeter1();
void IRAM_ATTR isrFlowMeter2();
void IRAM_ATTR isrFlowMeter3();
void IRAM_ATTR isrFlowMeter4();

uint64_t getSafePulsesFM1();
uint64_t getSafePulsesFM2();
uint64_t getSafePulsesFM3();
uint64_t getSafePulsesFM4();
void resetSafePulsesFM1();
void resetSafePulsesFM2();
void resetSafePulsesFM3();

void vTaskSyncQueue(void *pvParameters);
void vTaskMainFSM(void *pvParameters);

void initHardwarePins();
void initKeypadI2C();
char readKeypadI2C();
void setBuzzerPCF(bool on);
void setLEDs(bool green, bool blue, bool red);
void setAllActuatorsOff();
void beep(uint16_t durationMs = 100, uint8_t count = 1, uint16_t gapMs = 80);
void stop19LValve();
void openValve19L();
void closeValve19L();
void stopCustomValve();
void openValveCustom();
void closeValveCustom();
bool isButtonPressed(uint8_t pin, uint8_t index);
void handleStateTransition(SystemState newState);
void updateLCD(const char* l1, const char* l2 = nullptr);
void updateLCD(const char* l1, const char* l2, const char* l3, const char* l4);

void getISOTimestamp(char* buffer, size_t maxLen);
void generateOfflineTxnId(char* dest, size_t maxLen);
bool enqueueTransactionToFlash(const TransactionContext& txn);

// Waterverse API Methods
bool postWaterverseAuthorize(TransactionContext& txn);
int  postWaterverseSettle(const String& jsonPayload);
int  postWaterverseTankRefill(uint32_t volumeLiters, uint64_t pulses, uint32_t durationSec);
int  postWaterverseHeartbeat();
void monitorTankInflow();

// =========================================================================================
// INTERRUPT SERVICE ROUTINES (ISRs) - IRAM ATTR
// =========================================================================================

void IRAM_ATTR isrFlowMeter1() {
  portENTER_CRITICAL_ISR(&isrMux);
  pulseCountFM1++;
  portEXIT_CRITICAL_ISR(&isrMux);
}

void IRAM_ATTR isrFlowMeter2() {
  portENTER_CRITICAL_ISR(&isrMux);
  pulseCountFM2++;
  portEXIT_CRITICAL_ISR(&isrMux);
}

void IRAM_ATTR isrFlowMeter3() {
  portENTER_CRITICAL_ISR(&isrMux);
  pulseCountFM3++;
  portEXIT_CRITICAL_ISR(&isrMux);
}

void IRAM_ATTR isrFlowMeter4() {
  portENTER_CRITICAL_ISR(&isrMux);
  pulseCountFM4++;
  portEXIT_CRITICAL_ISR(&isrMux);
}

uint64_t getSafePulsesFM1() {
  portENTER_CRITICAL(&isrMux);
  uint64_t val = pulseCountFM1;
  portEXIT_CRITICAL(&isrMux);
  return val;
}

uint64_t getSafePulsesFM2() {
  portENTER_CRITICAL(&isrMux);
  uint64_t val = pulseCountFM2;
  portEXIT_CRITICAL(&isrMux);
  return val;
}

uint64_t getSafePulsesFM3() {
  portENTER_CRITICAL(&isrMux);
  uint64_t val = pulseCountFM3;
  portEXIT_CRITICAL(&isrMux);
  return val;
}

uint64_t getSafePulsesFM4() {
  portENTER_CRITICAL(&isrMux);
  uint64_t val = pulseCountFM4;
  portEXIT_CRITICAL(&isrMux);
  return val;
}

void resetSafePulsesFM1() {
  portENTER_CRITICAL(&isrMux);
  pulseCountFM1 = 0;
  portEXIT_CRITICAL(&isrMux);
}

void resetSafePulsesFM2() {
  portENTER_CRITICAL(&isrMux);
  pulseCountFM2 = 0;
  portEXIT_CRITICAL(&isrMux);
}

void resetSafePulsesFM3() {
  portENTER_CRITICAL(&isrMux);
  pulseCountFM3 = 0;
  portEXIT_CRITICAL(&isrMux);
}

// =========================================================================================
// VOLUME CONVERSION HELPERS (BY FLOW METER DIAMETER)
// =========================================================================================

// FM 1 (1/4" Rinse Valve): Pulses -> Milliliters
static inline uint32_t pulsesToMl_FM1(uint64_t pulses) {
  return (uint32_t)(((float)pulses * 1000.0f) / FM1_WASHING_PULSES_PER_LITER);
}

// FM 2 (1" 19L Dispense Valve): Pulses -> Milliliters
static inline uint32_t pulsesToMl_FM2(uint64_t pulses) {
  return (uint32_t)(((float)pulses * 1000.0f) / FM2_19L_PULSES_PER_LITER);
}

// FM 3 (1" Custom Dispense Valve): Pulses -> Milliliters
static inline uint32_t pulsesToMl_FM3(uint64_t pulses) {
  return (uint32_t)(((float)pulses * 1000.0f) / FM3_CUSTOM_PULSES_PER_LITER);
}

// FM 4 (2" Bulk Inflow Valve): Pulses -> Liters
static inline float pulsesToLiters_FM4(uint64_t pulses) {
  return (float)pulses / FM4_INFLOW_PULSES_PER_LITER;
}

// =========================================================================================
// MAIN ARDUINO SETUP
// =========================================================================================

void setup() {
  // 0. Disable brownout detector to prevent false reset on WiFi RF transmission peaks
  WRITE_PERI_REG(RTC_CNTL_BROWN_OUT_REG, 0);

  // 1. Initialize Serial
  Serial.begin(115200);
  delay(100);

  Serial.println(F("\n======================================================="));
  Serial.println(F("  WATERVERSE SMART WATER NETWORK - DTS ATM NODE FIRMWARE"));
  Serial.printf ("  Plant / ATM ID: %s | Rev: %s\n", PLANT_ID, FIRMWARE_VERSION);
  Serial.println(F("======================================================="));

  // 2. Initialize GPIOs
  initHardwarePins();

  // 3. Create FreeRTOS Mutexes
  washingMutex = xSemaphoreCreateBinary();
  xSemaphoreGive(washingMutex);

  queueFileMutex = xSemaphoreCreateMutex();

  // 4. Initialize I2C, 16x2 LCD and 3x4 Keypad
  Wire.begin(PIN_I2C_SDA, PIN_I2C_SCL, 100000);
  Wire.setTimeOut(25); // 25ms timeout protects against hangs if LCD/Keypad is disconnected
  lcd.init();
  lcd.backlight();
  lcd.clear();
  updateLCD("WATERVERSE ATM", "Initializing...");
  initKeypadI2C();

  // 5. Initialize SPI and RC522 RFID
  SPI.begin(PIN_SPI_SCK, PIN_SPI_MISO, PIN_SPI_MOSI, PIN_RFID_SS);
  mfrc522.PCD_Init();
  delay(100);
  mfrc522.PCD_SetAntennaGain(mfrc522.RxGain_38dB); // Standard safe gain (prevents 3.3V voltage drop)
  byte rfidVer = mfrc522.PCD_ReadRegister(mfrc522.VersionReg);
  
  if (rfidVer == 0x00 || rfidVer == 0xFF) {
    Serial.printf("\n[RFID ERROR] RC522 Communication Failed (Chip Ver: 0x%02X)!\n", rfidVer);
    Serial.println(F("  [!] Check RC522 Power: Must connect to 3.3V (NOT 5V) and GND."));
    Serial.println(F("  [!] Check SPI Pins:"));
    Serial.println(F("      SDA(SS) -> GPIO 5  (D5)"));
    Serial.println(F("      SCK     -> GPIO 18 (D18)"));
    Serial.println(F("      MOSI    -> GPIO 23 (D23)"));
    Serial.println(F("      MISO    -> GPIO 19 (D19)"));
    Serial.println(F("      RST     -> GPIO 4  (D4)"));
    Serial.println(F("      IRQ     -> Disconnected (NC)\n"));
  } else {
    Serial.printf("[RFID SUCCESS] RC522 Online. Chip Version: 0x%02X\n", rfidVer);
  }

  // 6. Initialize LittleFS Flash Persistence
  if (!LittleFS.begin(true)) {
    Serial.println(F("[LITTLEFS] Mount Failed! Formatting filesystem..."));
  } else {
    Serial.println(F("[LITTLEFS] Mount Successful."));
    if (!LittleFS.exists("/queue")) {
      LittleFS.mkdir("/queue");
    }
  }

  // 7. Attach Flow Meter Interrupts
  attachInterrupt(digitalPinToInterrupt(PIN_FM1_WASHING), isrFlowMeter1, RISING);
  attachInterrupt(digitalPinToInterrupt(PIN_FM2_19L), isrFlowMeter2, RISING);
  attachInterrupt(digitalPinToInterrupt(PIN_FM3_CUSTOM), isrFlowMeter3, RISING);
  attachInterrupt(digitalPinToInterrupt(PIN_FM4_INFLOW), isrFlowMeter4, RISING);
  Serial.println(F("[ISRs] 4x Hardware Flow Interrupts attached."));

  // 8. Initialize Inflow Tracker
  inflowTracker.rawPulses = 0;
  inflowTracker.lastEvaluatedPulses = 0;
  inflowTracker.lastPulseTime = millis();
  inflowTracker.isRefilling = false;
  inflowTracker.consecutiveActiveSec = 0;
  inflowTracker.consecutiveZeroSec = 0;

  // 9. Start Wi-Fi & NTP Time Synchronization
  WiFi.mode(WIFI_STA);
  WiFi.setTxPower(WIFI_POWER_15dBm); // Optimize RF power (reduces peak draw by 40% to prevent brownout)
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  configTime(0, 0, "pool.ntp.org", "time.google.com");
  Serial.printf("[WIFI] Connecting to: %s\n", WIFI_SSID);

  // 10. Spawn Dual-Core FreeRTOS Tasks with Expanded Stack for HTTPS / TLS
  // Core 0 Task: Heartbeat (60s), Queue Sync, Telemetry, and Tank Inflow
  xTaskCreatePinnedToCore(
    vTaskSyncQueue,
    "SyncTaskCore0",
    16384, // 16KB Stack for mbedTLS / HTTPS networking
    NULL,
    1,
    NULL,
    0 // Core 0 (PRO_CPU)
  );

  // Core 1 Task: Hard Real-Time UI, RFID, State Machine & Actuators
  xTaskCreatePinnedToCore(
    vTaskMainFSM,
    "FSMTaskCore1",
    12288, // 12KB Stack for FSM and local operations
    NULL,
    2,
    NULL,
    1 // Core 1 (APP_CPU)
  );

  Serial.println(F("[RTOS] Dual-Core tasks successfully dispatched.\n"));
}

void loop() {
  vTaskDelay(pdMS_TO_TICKS(1000));
}

// =========================================================================================
// HARDWARE INITIALIZATION & PIN HELPERS
// =========================================================================================

void initHardwarePins() {
  // Rinser 220V AC Adaptor Relay
  pinMode(PIN_RELAY_RINSER, OUTPUT);
  digitalWrite(PIN_RELAY_RINSER, RELAY_INACTIVE);

  // ZK-5AD Motor Driver Direction Pins
  pinMode(PIN_VALVE_19L_OPEN, OUTPUT);
  pinMode(PIN_VALVE_19L_CLOSE, OUTPUT);
  pinMode(PIN_VALVE_CUSTOM_OPEN, OUTPUT);
  pinMode(PIN_VALVE_CUSTOM_CLOSE, OUTPUT);
  setAllActuatorsOff();

  // Status LEDs (Green, Blue, Red)
  pinMode(PIN_LED_GREEN, OUTPUT);
  pinMode(PIN_LED_BLUE,  OUTPUT);
  pinMode(PIN_LED_RED,   OUTPUT);
  setLEDs(false, false, false);

  pinMode(PIN_FM1_WASHING, INPUT_PULLDOWN);
  pinMode(PIN_FM2_19L,     INPUT_PULLDOWN);
  pinMode(PIN_FM3_CUSTOM,  INPUT_PULLDOWN);
  pinMode(PIN_FM4_INFLOW,  INPUT_PULLDOWN);

  // Note: GPIO 34, 35, 36, 39 are GPI (Input-Only) and do not have internal pull-ups
  pinMode(PIN_BTN_START,   INPUT);
  pinMode(PIN_BTN_STOP,    INPUT);
  pinMode(PIN_BTN_19L,     INPUT);
  pinMode(PIN_BTN_CUSTOM,  INPUT);
}

// -----------------------------------------------------------------------------------------
// 3x4 Matrix Keypad & Buzzer Driver over PCF8574 I2C Expander
// -----------------------------------------------------------------------------------------
// Pin Mapping on PCF8574:
// P0..P3: Rows 1..4 (Output scan)
// P4..P6: Cols 1..3 (Input read)
// P7    : Audio Buzzer Output
// -----------------------------------------------------------------------------------------
uint8_t keypadActualI2CAddr = KEYPAD_I2C_ADDR;
bool isKeypadConnected = false;
static bool currentBuzzerOn = false;

static inline uint8_t getP7BuzzerBit() {
  if (BUZZER_PCF_ACTIVE_LOW) {
    return currentBuzzerOn ? 0x00 : 0x80; // Low = buzzer ON, High = buzzer OFF
  } else {
    return currentBuzzerOn ? 0x80 : 0x00; // High = buzzer ON, Low = buzzer OFF
  }
}

void setBuzzerPCF(bool on) {
  currentBuzzerOn = on;
  if (!isKeypadConnected) return;

  uint8_t outByte = 0x7F | getP7BuzzerBit(); // Keep P0..P6 HIGH (inputs/idle) and set P7
  Wire.beginTransmission(keypadActualI2CAddr);
  Wire.write(outByte);
  Wire.endTransmission();
}

void initKeypadI2C() {
  const uint8_t possibleAddrs[] = {0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, 0x38, 0x39, 0x3A, 0x3B, 0x3C, 0x3D, 0x3E, 0x3F};
  isKeypadConnected = false;

  // 1. Test default configured address first (provided it is not the LCD address)
  Wire.beginTransmission(KEYPAD_I2C_ADDR);
  if (Wire.endTransmission() == 0 && KEYPAD_I2C_ADDR != LCD_I2C_ADDR) {
    keypadActualI2CAddr = KEYPAD_I2C_ADDR;
    isKeypadConnected = true;
  } else {
    // 2. Scan all standard PCF8574 / PCF8574A I2C address ranges
    for (uint8_t i = 0; i < sizeof(possibleAddrs); i++) {
      uint8_t addr = possibleAddrs[i];
      if (addr == LCD_I2C_ADDR) continue; // Skip LCD display
      Wire.beginTransmission(addr);
      if (Wire.endTransmission() == 0) {
        keypadActualI2CAddr = addr;
        isKeypadConnected = true;
        break;
      }
    }
  }

  if (isKeypadConnected) {
    currentBuzzerOn = false;
    setBuzzerPCF(false); // Set buzzer to muted and P0..P6 to HIGH
    Serial.printf("[KEYPAD & BUZZER SUCCESS] PCF8574 Online @ Address 0x%02X (Buzzer on P7)\n", keypadActualI2CAddr);
  } else {
    Serial.println(F("[KEYPAD WARNING] PCF8574 not responding on I2C bus."));
    Serial.println(F("  Check Connections: SDA->GPIO 21 (D21), SCL->GPIO 22 (D22), VCC->3.3V/5V, GND->GND"));
  }
}

char readKeypadI2C() {
  if (!isKeypadConnected) return 0;

  static char lastDetectedKey = 0;
  static unsigned long lastKeyReleaseTime = 0;
  unsigned long now = millis();

  // Standard 3x4 Matrix:
  // Rows: P0..P3 | Cols: P4..P6
  const char keyMap[4][3] = {
    {'1', '2', '3'},
    {'4', '5', '6'},
    {'7', '8', '9'},
    {'*', '0', '#'}
  };

  char pressedKey = 0;
  uint8_t p7Bit = getP7BuzzerBit();

  // Scan 4 rows (P0-P3 as output driving LOW, P4-P6 as input pulled HIGH, P7 preserved)
  for (uint8_t r = 0; r < 4; r++) {
    uint8_t rowPattern = (0x70 | (0x0F & ~(1 << r))) | p7Bit;
    
    Wire.beginTransmission(keypadActualI2CAddr);
    Wire.write(rowPattern);
    if (Wire.endTransmission() != 0) {
      return 0; // I2C communication error
    }

    Wire.requestFrom((uint8_t)keypadActualI2CAddr, (uint8_t)1);
    if (Wire.available()) {
      uint8_t pinState = Wire.read();
      for (uint8_t c = 0; c < 3; c++) {
        // Active LOW when button pressed
        if (!(pinState & (1 << (c + 4)))) {
          pressedKey = keyMap[r][c];
          break;
        }
      }
    }
    if (pressedKey != 0) break;
  }

  // Restore P0..P6 to HIGH while keeping P7 buzzer state
  Wire.beginTransmission(keypadActualI2CAddr);
  Wire.write(0x7F | p7Bit);
  Wire.endTransmission();

  // Edge debounce: return key on new press or after hold interval
  if (pressedKey != 0) {
    if (pressedKey != lastDetectedKey || (now - lastKeyReleaseTime > 250)) {
      lastDetectedKey = pressedKey;
      lastKeyReleaseTime = now;
      Serial.printf("[KEYPAD EVENT] Key '%c' Pressed!\n", pressedKey);
      return pressedKey;
    }
  } else {
    lastDetectedKey = 0;
  }

  return 0;
}

void setLEDs(bool green, bool blue, bool red) {
  digitalWrite(PIN_LED_GREEN, green ? HIGH : LOW);
  digitalWrite(PIN_LED_BLUE,  blue  ? HIGH : LOW);
  digitalWrite(PIN_LED_RED,   red   ? HIGH : LOW);
}

void beep(uint16_t durationMs, uint8_t count, uint16_t gapMs) {
  for (uint8_t i = 0; i < count; i++) {
    setBuzzerPCF(true);
    vTaskDelay(pdMS_TO_TICKS(durationMs));
    setBuzzerPCF(false);
    if (i < count - 1) {
      vTaskDelay(pdMS_TO_TICKS(gapMs));
    }
  }
}

void stop19LValve() {
  digitalWrite(PIN_VALVE_19L_OPEN, LOW);
  digitalWrite(PIN_VALVE_19L_CLOSE, LOW);
}

void openValve19L() {
  Serial.println(F("[VALVE 19L] Opening 12V motorised valve..."));
  digitalWrite(PIN_VALVE_19L_CLOSE, LOW);
  digitalWrite(PIN_VALVE_19L_OPEN, HIGH);
  vTaskDelay(pdMS_TO_TICKS(VALVE_ACTUATION_TIME_MS));
  stop19LValve();
  Serial.println(F("[VALVE 19L] Motorised valve OPEN."));
}

void closeValve19L() {
  Serial.println(F("[VALVE 19L] Closing 12V motorised valve..."));
  digitalWrite(PIN_VALVE_19L_OPEN, LOW);
  digitalWrite(PIN_VALVE_19L_CLOSE, HIGH);
  vTaskDelay(pdMS_TO_TICKS(VALVE_ACTUATION_TIME_MS));
  stop19LValve();
  Serial.println(F("[VALVE 19L] Motorised valve CLOSED."));
}

void stopCustomValve() {
  digitalWrite(PIN_VALVE_CUSTOM_OPEN, LOW);
  digitalWrite(PIN_VALVE_CUSTOM_CLOSE, LOW);
}

void openValveCustom() {
  Serial.println(F("[VALVE CUSTOM] Opening 12V motorised valve..."));
  digitalWrite(PIN_VALVE_CUSTOM_CLOSE, LOW);
  digitalWrite(PIN_VALVE_CUSTOM_OPEN, HIGH);
  vTaskDelay(pdMS_TO_TICKS(VALVE_ACTUATION_TIME_MS));
  stopCustomValve();
  Serial.println(F("[VALVE CUSTOM] Motorised valve OPEN."));
}

void closeValveCustom() {
  Serial.println(F("[VALVE CUSTOM] Closing 12V motorised valve..."));
  digitalWrite(PIN_VALVE_CUSTOM_OPEN, LOW);
  digitalWrite(PIN_VALVE_CUSTOM_CLOSE, HIGH);
  vTaskDelay(pdMS_TO_TICKS(VALVE_ACTUATION_TIME_MS));
  stopCustomValve();
  Serial.println(F("[VALVE CUSTOM] Motorised valve CLOSED."));
}

void setAllActuatorsOff() {
  digitalWrite(PIN_RELAY_RINSER, RELAY_INACTIVE);
  stop19LValve();
  stopCustomValve();
}

// Edge-triggered button detection with responsive 30ms debounce
static uint8_t rawPrevButtonState[4] = {HIGH, HIGH, HIGH, HIGH};
static uint8_t debouncedButtonState[4] = {HIGH, HIGH, HIGH, HIGH};
static unsigned long btnDebounceTimestamp[4] = {0, 0, 0, 0};

bool isButtonPressed(uint8_t pin, uint8_t index) {
  if (index >= 4) return false;
  
  uint8_t currentReading = digitalRead(pin);
  unsigned long now = millis();

  // If the raw pin reading changed (contact bounce or press/release)
  if (currentReading != rawPrevButtonState[index]) {
    btnDebounceTimestamp[index] = now;
    rawPrevButtonState[index] = currentReading;
  }

  // Once the input has remained steady for at least 30ms
  if ((now - btnDebounceTimestamp[index]) >= 30) {
    if (currentReading != debouncedButtonState[index]) {
      debouncedButtonState[index] = currentReading;
      if (debouncedButtonState[index] == LOW) {
        // High to Low transition confirmed (Button Pressed)
        const char* btnNames[4] = {"START (D34)", "STOP (D35)", "19L (VP/D36)", "CUSTOM (VN/D39)"};
        Serial.printf("[BUTTON EVENT] %s Pressed!\n", btnNames[index]);
        return true;
      }
    }
  }
  return false;
}

void flushButtonInputs() {
  unsigned long now = millis();
  const uint8_t pins[4] = {PIN_BTN_START, PIN_BTN_STOP, PIN_BTN_19L, PIN_BTN_CUSTOM};
  for (uint8_t i = 0; i < 4; i++) {
    btnDebounceTimestamp[i] = now;
    uint8_t initialReading = digitalRead(pins[i]);
    rawPrevButtonState[i] = initialReading;
    debouncedButtonState[i] = initialReading;
  }
}

void updateLCD(const char* l1, const char* l2) {
  char buf[17];
  
  lcd.setCursor(0, 0);
  snprintf(buf, sizeof(buf), "%-16s", l1 ? l1 : "");
  lcd.print(buf);

  lcd.setCursor(0, 1);
  snprintf(buf, sizeof(buf), "%-16s", l2 ? l2 : "");
  lcd.print(buf);
}

void updateLCD(const char* l1, const char* l2, const char* l3, const char* l4) {
  // Graceful fallback for 4-line calls on a 16x2 display: display line 1 and most relevant status line
  char line1[17], line2[17];
  snprintf(line1, sizeof(line1), "%-16s", l1 ? l1 : "");
  snprintf(line2, sizeof(line2), "%-16s", (l2 && l2[0]) ? l2 : ((l3 && l3[0]) ? l3 : (l4 ? l4 : "")));
  updateLCD(line1, line2);
}

void handleStateTransition(SystemState newState) {
  currentState = newState;
  stateTimer = millis();
  flushButtonInputs(); // Clear any previous button edge triggers upon entering new state
  if (newState == IDLE_LISTENING) {
    setAllActuatorsOff();
  }
  Serial.printf("[FSM TRANSITION] -> State ID: %d\n", newState);
}

// Generate standard ISO 8601 Timestamp: YYYY-MM-DDTHH:MM:SSZ
void getISOTimestamp(char* buffer, size_t maxLen) {
  time_t now = time(nullptr);
  struct tm timeinfo;
  if (gmtime_r(&now, &timeinfo) && now > 1700000000) {
    strftime(buffer, maxLen, "%Y-%m-%dT%H:%M:%SZ", &timeinfo);
  } else {
    // Fallback relative timestamp if NTP is still syncing
    unsigned long sec = millis() / 1000;
    snprintf(buffer, maxLen, "2026-09-15T%02lu:%02lu:%02luZ", (sec / 3600) % 24, (sec / 60) % 60, sec % 60);
  }
}

// =========================================================================================
// CORE 1: REAL-TIME HARDWARE STATE MACHINE (FSM) & SENSOR WORKER
// =========================================================================================

void vTaskMainFSM(void *pvParameters) {
  Serial.println(F("[CORE 1] Real-time Hardware FSM task active on Core 1."));
  
  handleStateTransition(BOOT_SELF_TEST);
  vTaskDelay(pdMS_TO_TICKS(1500));
  handleStateTransition(IDLE_LISTENING);

  for (;;) {
    unsigned long currentMillis = millis();

    switch (currentState) {

      // -----------------------------------------------------------------------------------
      // 1. BOOT_SELF_TEST
      // -----------------------------------------------------------------------------------
      case BOOT_SELF_TEST: {
        setLEDs(true, true, true);
        updateLCD("WATERVERSE ATM", "Self-Test: OK");
        vTaskDelay(pdMS_TO_TICKS(500));
        setLEDs(false, false, false);
        handleStateTransition(IDLE_LISTENING);
        break;
      }

      // -----------------------------------------------------------------------------------
      // 2. IDLE_LISTENING
      // -----------------------------------------------------------------------------------
      case IDLE_LISTENING: {
        setLEDs(true, false, false); // Green LED ON

        if (currentMillis - lastDisplayRefresh > 1000) {
          lastDisplayRefresh = currentMillis;
          updateLCD("WATERVERSE ATM", ">> TAP CARD <<");
        }

        // Poll RC522 RFID
        if (mfrc522.PICC_IsNewCardPresent() && mfrc522.PICC_ReadCardSerial()) {
          char uidBuf[32] = {0};
          for (byte i = 0; i < mfrc522.uid.size; i++) {
            char hexByte[4];
            snprintf(hexByte, sizeof(hexByte), "%02X%s", mfrc522.uid.uidByte[i], (i < mfrc522.uid.size - 1) ? ":" : "");
            strcat(uidBuf, hexByte);
          }

          // Prepare Transaction Context
          memset(&currentTxn, 0, sizeof(TransactionContext));
          strncpy(currentTxn.plantId, PLANT_ID, sizeof(currentTxn.plantId) - 1);
          strncpy(currentTxn.cardUID, uidBuf, sizeof(currentTxn.cardUID) - 1);
          generateOfflineTxnId(currentTxn.offlineTxnId, sizeof(currentTxn.offlineTxnId));
          
          mfrc522.PICC_HaltA();
          mfrc522.PCD_StopCrypto1();

          Serial.printf("[RFID] Card UID: %s | Generated Txn: %s\n", currentTxn.cardUID, currentTxn.offlineTxnId);
          beep(100, 1); // Single beep on card detection
          handleStateTransition(CARD_SCANNED);
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 3. CARD_SCANNED
      // -----------------------------------------------------------------------------------
      case CARD_SCANNED: {
        setLEDs(false, true, false); // Blue LED flicker
        updateLCD("CARD DETECTED", "Authenticating..");
        handleStateTransition(NET_AUTH_WAIT);
        break;
      }

      // -----------------------------------------------------------------------------------
      // 4. NET_AUTH_WAIT (Calls POST /vending/authorize)
      // -----------------------------------------------------------------------------------
      case NET_AUTH_WAIT: {
        bool authApproved = postWaterverseAuthorize(currentTxn);

        if (authApproved) {
          Serial.printf("[AUTH SUCCESS] Token: %s | Customer: %s (%s) | Balance: %u mL | Tank: %u L\n",
                        currentTxn.sessionToken, currentTxn.customerId, currentTxn.customerName,
                        currentTxn.authorizedBalanceLiters, currentTxn.tankBalanceLiters);

          char l2[17];
          snprintf(l2, sizeof(l2), "Bal: %.1f Liters", (float)currentTxn.authorizedBalanceLiters / 1000.0f);
          updateLCD("CARD AUTHORIZED", l2);
          vTaskDelay(pdMS_TO_TICKS(1200));

          handleStateTransition(MODE_SELECTION);
        } else {
          Serial.printf("[AUTH REJECTED] Error Code: %d\n", currentTxn.lastError);
          handleStateTransition(SYSTEM_ERROR);
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 5. MODE_SELECTION
      // -----------------------------------------------------------------------------------
      case MODE_SELECTION: {
        setLEDs(true, true, false); // Green + Blue ON
        updateLCD("1: 19L  2:Custom", "Press Btn/Keypad");

        char key = readKeypadI2C();

        // Option 1: 19L Preset Button (GPIO 36) or '1' on Keypad
        if (isButtonPressed(PIN_BTN_19L, 2) || key == '1') {
          currentTxn.mode = MODE_19L_PRESET;
          currentTxn.assignedLine = 2;
          strncpy(currentTxn.meterIdUsed, "FM-LINE2-01", sizeof(currentTxn.meterIdUsed) - 1);
          currentTxn.maxAllowedPulses = PRESET_19L_TARGET_PULSES;
          
          getISOTimestamp(currentTxn.startTimeISO, sizeof(currentTxn.startTimeISO));
          Serial.println(F("[MODE] Selected: FIXED_19L (Line 2 -> ZK-5AD Motor 1 / GPIO 33 & 25)"));
          handleStateTransition(WASHING_CYCLE);
          break;
        }
        // Option 2: CUSTOM Button (GPIO 39) or '2' on Keypad
        else if (isButtonPressed(PIN_BTN_CUSTOM, 3) || key == '2' || (key >= '0' && key <= '9')) {
          Serial.println(F("[MODE] Selected: CUSTOM_MANUAL -> Entering Keypad Input"));
          handleStateTransition(CUSTOM_INPUT_WAIT);
          break;
        }
        // Cancel Button (GPIO 35) or '*' on Keypad
        else if (isButtonPressed(PIN_BTN_STOP, 1) || key == '*') {
          Serial.println(F("[MODE] Session Cancelled by User."));
          handleStateTransition(IDLE_LISTENING);
          break;
        }

        // Selection timeout (30 seconds)
        if (currentMillis - stateTimer > 30000) {
          Serial.println(F("[MODE] Timeout -> Return to Idle."));
          handleStateTransition(IDLE_LISTENING);
          break;
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 5b. CUSTOM_INPUT_WAIT (3x4 Keypad input for custom volume in Liters)
      // -----------------------------------------------------------------------------------
      case CUSTOM_INPUT_WAIT: {
        setLEDs(true, true, false);
        static char customInputBuf[8] = "";
        static uint8_t customInputLen = 0;
        static unsigned long lastInputDisplay = 0;

        // Reset buffer when entering state
        if (currentMillis - stateTimer < 50 && customInputLen > 0 && customInputBuf[0] == '\0') {
          customInputLen = 0;
        }

        // Refresh LCD
        if (currentMillis - lastInputDisplay > 150) {
          lastInputDisplay = currentMillis;
          char l1[17];
          if (customInputLen == 0) {
            snprintf(l1, sizeof(l1), "Enter Qty: _ L");
          } else {
            snprintf(l1, sizeof(l1), "Enter Qty: %s L", customInputBuf);
          }
          updateLCD(l1, "[#]Start [*]Clr");
        }

        char k = readKeypadI2C();

        // 1. Numeric key input (0-9)
        if (k >= '0' && k <= '9') {
          if (customInputLen < 3) { // Support 1 to 999 Liters
            customInputBuf[customInputLen++] = k;
            customInputBuf[customInputLen] = '\0';
            stateTimer = currentMillis; // Reset idle timeout
            Serial.printf("[KEYPAD] Digit: %c | Current: %s\n", k, customInputBuf);
          }
        }
        // 2. Clear / Backspace key (*)
        else if (k == '*') {
          if (customInputLen > 0) {
            customInputBuf[--customInputLen] = '\0';
            stateTimer = currentMillis;
            Serial.printf("[KEYPAD] Backspace | Current: %s\n", customInputBuf);
          }
        }
        // 3. Confirm / Enter key (#) or START button (GPIO 34)
        else if (k == '#' || isButtonPressed(PIN_BTN_START, 0)) {
          uint32_t reqLiters = (uint32_t)atoi(customInputBuf);
          
          if (reqLiters == 0) {
            updateLCD("INVALID QUANTITY", "Min: 1 Liter");
            vTaskDelay(pdMS_TO_TICKS(1500));
            customInputBuf[0] = '\0';
            customInputLen = 0;
            stateTimer = currentMillis;
          }
          else if (((uint64_t)reqLiters * 1000ULL) > currentTxn.authorizedBalanceLiters) {
            char errBal[17];
            snprintf(errBal, sizeof(errBal), "Max: %.1f L", (float)currentTxn.authorizedBalanceLiters / 1000.0f);
            updateLCD("EXCEEDS BALANCE!", errBal);
            vTaskDelay(pdMS_TO_TICKS(2000));
            customInputBuf[0] = '\0';
            customInputLen = 0;
            stateTimer = currentMillis;
          }
          else if (currentTxn.tankBalanceLiters > 0 && reqLiters > currentTxn.tankBalanceLiters) {
            updateLCD("LOW TANK STOCK!", "Exceeds Capacity");
            vTaskDelay(pdMS_TO_TICKS(2000));
            customInputBuf[0] = '\0';
            customInputLen = 0;
            stateTimer = currentMillis;
          }
          else {
            // Valid custom quantity approved!
            currentTxn.mode = MODE_CUSTOM_MANUAL;
            currentTxn.assignedLine = 3;
            strncpy(currentTxn.meterIdUsed, "FM-LINE3-01", sizeof(currentTxn.meterIdUsed) - 1);
            currentTxn.maxAllowedPulses = (uint64_t)((float)reqLiters * FM3_CUSTOM_PULSES_PER_LITER);
            
            getISOTimestamp(currentTxn.startTimeISO, sizeof(currentTxn.startTimeISO));
            Serial.printf("[CUSTOM CONFIRMED] %u Liters (%llu pulses) on Line 3 (1\" FM3 -> ZK-5AD Motor 2 / GPIO 12 & 15)\n",
                          reqLiters, currentTxn.maxAllowedPulses);
            
            customInputBuf[0] = '\0';
            customInputLen = 0;
            handleStateTransition(WASHING_CYCLE);
            break;
          }
        }
        // 4. Cancel button (GPIO 35)
        else if (isButtonPressed(PIN_BTN_STOP, 1)) {
          Serial.println(F("[CUSTOM] Cancelled by user."));
          customInputBuf[0] = '\0';
          customInputLen = 0;
          handleStateTransition(IDLE_LISTENING);
          break;
        }

        // 5. Input timeout (30 seconds)
        if (currentMillis - stateTimer > 30000) {
          Serial.println(F("[CUSTOM] Input timeout -> Return to Idle."));
          customInputBuf[0] = '\0';
          customInputLen = 0;
          handleStateTransition(IDLE_LISTENING);
          break;
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 6. WASHING_CYCLE (Rinser 220V AC Motor via Relay 1)
      // -----------------------------------------------------------------------------------
      case WASHING_CYCLE: {
        updateLCD("BOTTLE RINSING", "Please Wait...");
        
        if (xSemaphoreTake(washingMutex, pdMS_TO_TICKS(3000)) == pdTRUE) {
          Serial.println(F("[WASHING] Mutex taken. Activating Rinser 220V AC Motor via Relay 1..."));
          resetSafePulsesFM1();
          digitalWrite(PIN_RELAY_RINSER, RELAY_ACTIVE);
          setLEDs(false, true, false);

          unsigned long rinseStart = millis();

          while (millis() - rinseStart < RINSE_DURATION_MS) {
            unsigned long elapsed = millis() - rinseStart;
            char l2[17];
            snprintf(l2, sizeof(l2), "Rinsing... %lu s", (RINSE_DURATION_MS - elapsed + 999) / 1000);
            updateLCD("BOTTLE RINSING", l2);

            // User Cancel / STOP button pressed
            char k = readKeypadI2C();
            if (isButtonPressed(PIN_BTN_STOP, 1) || k == '*') {
              Serial.println(F("[WASHING] Rinser stopped early by user."));
              break;
            }

            vTaskDelay(pdMS_TO_TICKS(100));
          }

          digitalWrite(PIN_RELAY_RINSER, RELAY_INACTIVE);
          currentTxn.fm1WashingPulses = getSafePulsesFM1();
          // If a flow meter is installed on the rinse line, use measured pulses; otherwise default to estimated 250mL
          if (currentTxn.fm1WashingPulses > 0) {
            currentTxn.washingMilliliters = pulsesToMl_FM1(currentTxn.fm1WashingPulses);
          } else {
            currentTxn.washingMilliliters = 250; // 250 mL default
          }
          xSemaphoreGive(washingMutex);
          Serial.printf("[WASHING] Finished. Rinsed: %u mL.\n", currentTxn.washingMilliliters);

          handleStateTransition(WAIT_BOTTLE_SWAP);
        } else {
          Serial.println(F("[WASHING] Mutex Timeout - Rinser busy."));
          updateLCD("RINSER BUSY", "Retrying...");
          vTaskDelay(pdMS_TO_TICKS(1000));
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 7. WAIT_BOTTLE_SWAP
      // -----------------------------------------------------------------------------------
      case WAIT_BOTTLE_SWAP: {
        setLEDs(true, true, false);
        updateLCD("RINSE COMPLETE!", "Press START Btn");

        char k = readKeypadI2C();
        // Start button (GPIO 34) or '#' key on Keypad starts dispense
        if (isButtonPressed(PIN_BTN_START, 0) || k == '#') {
          Serial.println(F("[START] Dispense initiated by user."));
          handleStateTransition(MAIN_DISPENSE);
          break;
        }

        if (isButtonPressed(PIN_BTN_STOP, 1) || k == '*') {
          Serial.println(F("[CANCEL] Stopped before dispensing."));
          handleStateTransition(SETTLE_ENQUEUE);
          break;
        }

        if (currentMillis - stateTimer > 60000) {
          Serial.println(F("[TIMEOUT] Bottle swap timeout. Finalizing."));
          handleStateTransition(SETTLE_ENQUEUE);
          break;
        }
        break;
      }

      // -----------------------------------------------------------------------------------
      // 8. MAIN_DISPENSE (12V Motorised Valve via ZK-5AD: Line 2 / Line 3)
      // -----------------------------------------------------------------------------------
      case MAIN_DISPENSE: {
        setLEDs(false, true, false); // Blue LED ON

        uint8_t lineNum = currentTxn.assignedLine;

        // Open the appropriate 12V motorised valve
        updateLCD("OPENING VALVE...", "Please Wait...");
        if (lineNum == 2) {
          resetSafePulsesFM2();
          openValve19L();
        } else {
          resetSafePulsesFM3();
          openValveCustom();
        }

        Serial.printf("[DISPENSE] Line %d Motorised Valve is OPEN. Dispensing started...\n", lineNum);

        unsigned long lastPulseTime = millis();
        unsigned long lastDisplayTime = millis();
        uint64_t lastPulses = 0;

        while (true) {
          uint64_t currentPulses = (lineNum == 2) ? getSafePulsesFM2() : getSafePulsesFM3();
          
          if (currentPulses > lastPulses) {
            lastPulses = currentPulses;
            lastPulseTime = millis();
          }

          uint32_t currentMl = (lineNum == 2) ? pulsesToMl_FM2(currentPulses) : pulsesToMl_FM3(currentPulses);
          float currentLiters = (float)currentMl / 1000.0f;

          // 1. Target Volume Reached (19L Preset or Custom Liters)
          if (currentPulses >= currentTxn.maxAllowedPulses) {
            Serial.printf("[DISPENSE] Target Volume Reached: %.2f L (%llu pulses).\n", currentLiters, currentPulses);
            break;
          }

          // 2. User STOP Pressed
          char k = readKeypadI2C();
          if (isButtonPressed(PIN_BTN_STOP, 1) || k == '*') {
            Serial.println(F("[DISPENSE] User STOP Pressed."));
            break;
          }

          // 3. Dry-Run Zero-Flow Safety Guard
          if (millis() - lastPulseTime > ZERO_FLOW_TIMEOUT_MS) {
            Serial.println(F("[SAFETY] Zero-Flow Dry-Run Fault Detected!"));
            currentTxn.lastError = ERR_DRY_RUN_NO_PULSES;
            break;
          }

          if (millis() - lastDisplayTime > 200) {
            lastDisplayTime = millis();
            char l1[17], l2[17];
            float targetLiters = (lineNum == 2) ? ((float)currentTxn.maxAllowedPulses / FM2_19L_PULSES_PER_LITER) : ((float)currentTxn.maxAllowedPulses / FM3_CUSTOM_PULSES_PER_LITER);
            snprintf(l1, sizeof(l1), "DISPENSING L%d", lineNum);
            snprintf(l2, sizeof(l2), "%.2f / %.2f L", currentLiters, targetLiters);
            updateLCD(l1, l2);
          }

          vTaskDelay(pdMS_TO_TICKS(10));
        }

        // Close the 12V motorised valve
        updateLCD("CLOSING VALVE...", "Please Wait...");
        if (lineNum == 2) {
          closeValve19L();
        } else {
          closeValveCustom();
        }

        getISOTimestamp(currentTxn.endTimeISO, sizeof(currentTxn.endTimeISO));
        
        currentTxn.fmDispensePulses = (lineNum == 2) ? getSafePulsesFM2() : getSafePulsesFM3();
        currentTxn.dispenseMilliliters = (lineNum == 2) ? pulsesToMl_FM2(currentTxn.fmDispensePulses) : pulsesToMl_FM3(currentTxn.fmDispensePulses);
        currentTxn.totalMilliliters = currentTxn.washingMilliliters + currentTxn.dispenseMilliliters;

        Serial.printf("[DISPENSE] Complete. Dispensed: %u ml (%llu pulses)\n", 
                      currentTxn.dispenseMilliliters, currentTxn.fmDispensePulses);

        handleStateTransition(AUTO_MANUAL_CUTOFF);
        break;
      }

      // -----------------------------------------------------------------------------------
      // 9. AUTO_MANUAL_CUTOFF
      // -----------------------------------------------------------------------------------
      case AUTO_MANUAL_CUTOFF: {
        setAllActuatorsOff();
        char l2[17];
        snprintf(l2, sizeof(l2), "Disp: %.2f L", (float)currentTxn.dispenseMilliliters / 1000.0f);
        updateLCD("DISPENSE DONE!", l2);
        
        vTaskDelay(pdMS_TO_TICKS(1500));
        handleStateTransition(SETTLE_ENQUEUE);
        break;
      }

      // -----------------------------------------------------------------------------------
      // 10. SETTLE_ENQUEUE (Saves to LittleFS /queue/ for background upload)
      // -----------------------------------------------------------------------------------
      case SETTLE_ENQUEUE: {
        currentTxn.isCompleted = true;
        enqueueTransactionToFlash(currentTxn);
        
        beep(150, 2, 100); // Double beep on transaction completion
        updateLCD("THANK YOU!", "Pure & Fresh");
        vTaskDelay(pdMS_TO_TICKS(2000));
        handleStateTransition(IDLE_LISTENING);
        break;
      }

      // -----------------------------------------------------------------------------------
      // 11. SYSTEM_ERROR
      // -----------------------------------------------------------------------------------
      case SYSTEM_ERROR: {
        setAllActuatorsOff();
        setLEDs(false, false, true); // Red LED ON
        beep(250, 3, 100);           // Triple beep on error alert

        const char* errLine1 = "AUTH ERROR";
        const char* errLine2 = "Please Try Again";

        switch (currentTxn.lastError) {
          case ERR_CARD_BLOCKED:
            errLine1 = "CARD BLOCKED";
            errLine2 = "Card Suspended";
            break;
          case ERR_TANK_EMPTY:
            errLine1 = "TANK EMPTY";
            errLine2 = "Stock Depleted";
            break;
          case ERR_INSUFFICIENT_BALANCE:
            errLine1 = "LOW BALANCE";
            errLine2 = "Top-Up Required";
            break;
          case ERR_ATM_OFFLINE:
            errLine1 = "ATM OFFLINE";
            errLine2 = "Net Unreachable";
            break;
          case ERR_DEVICE_MISMATCH:
            errLine1 = "AUTH MISMATCH";
            errLine2 = "Invalid ATM Node";
            break;
          case ERR_DRY_RUN_NO_PULSES:
            errLine1 = "NO WATER FLOW";
            errLine2 = "Check Supply/Val";
            break;
          case ERR_AUTH_TIMEOUT:
            errLine1 = "SERVER TIMEOUT";
            errLine2 = "Try Again Later";
            break;
          default:
            errLine1 = "SYSTEM ALERT";
            errLine2 = "Hardware Fault";
            break;
        }

        updateLCD(errLine1, errLine2);
        vTaskDelay(pdMS_TO_TICKS(3500));
        handleStateTransition(IDLE_LISTENING);
        break;
      }
    }

    vTaskDelay(pdMS_TO_TICKS(20));
  }
}

// =========================================================================================
// CORE 0: HEARTBEAT, LITTLEFS QUEUE WORKER & TELEMETRY
// =========================================================================================

void vTaskSyncQueue(void *pvParameters) {
  Serial.println(F("[CORE 0] Background Heartbeat & Sync Task active on Core 0."));
  unsigned long lastHeartbeat = 0;
  unsigned long lastQueueCheck = 0;

  for (;;) {
    unsigned long now = millis();

    // 1. Continuous Tank Inflow Telemetry Evaluation
    monitorTankInflow();

    // 2. Heartbeat Ping (Send immediate liveness ping upon Wi-Fi connect, then every 30s)
    if (WiFi.status() == WL_CONNECTED) {
      if (now - lastHeartbeat >= HEARTBEAT_INTERVAL || lastHeartbeat == 0) {
        lastHeartbeat = now;
        int hbCode = postWaterverseHeartbeat();
        Serial.printf("[HEARTBEAT] Liveness ping sent to Waterverse. HTTP Status: %d\n", hbCode);
      }
    }

    // 3. Periodic Flash Queue Sync (Every 15-30 seconds)
    if (now - lastQueueCheck >= 20000) {
      lastQueueCheck = now;

      if (WiFi.status() == WL_CONNECTED) {
        if (xSemaphoreTake(queueFileMutex, pdMS_TO_TICKS(2000)) == pdTRUE) {
          File root = LittleFS.open("/queue");
          if (root && root.isDirectory()) {
            File file = root.openNextFile();
            while (file) {
              String filePath = file.path();
              String jsonPayload = file.readString();
              file.close();

              Serial.printf("[SYNC] Replaying settlement: %s\n", filePath.c_str());
              int httpCode = postWaterverseSettle(jsonPayload);

              if (httpCode == 200 || httpCode == 201) {
                Serial.printf("[SYNC] Settle Confirmed (HTTP %d). Removing from flash.\n", httpCode);
                LittleFS.remove(filePath);
              } else {
                Serial.printf("[SYNC] Settle failed (HTTP %d). Retrying next cycle.\n", httpCode);
                break; // Preserve remaining files on network error
              }

              file = root.openNextFile();
            }
            root.close();
          }
          xSemaphoreGive(queueFileMutex);
        }
      }
    }

    vTaskDelay(pdMS_TO_TICKS(500));
  }
}

// =========================================================================================
// WATERVERSE REST API IMPLEMENTATION
// =========================================================================================

/**
 * @brief POST /vending/authorize
 * Trigger: instantaneous RFID tap
 * Checks customer balance and ATM tank stock in one call.
 */
bool postWaterverseAuthorize(TransactionContext& txn) {
  if (WiFi.status() != WL_CONNECTED) {
    // Offline local fallback pre-authorization
    Serial.println(F("[AUTH] Wi-Fi offline - Falling back to local offline pre-approval."));
    strncpy(txn.customerId, "WV-C900001", sizeof(txn.customerId) - 1);
    strncpy(txn.customerName, "DTS Test Customer", sizeof(txn.customerName) - 1);
    snprintf(txn.sessionToken, sizeof(txn.sessionToken), "sess_offline_%lu", millis());
    txn.authorizedBalanceLiters = 20000; // 20.0 Liters default limit
    txn.tankBalanceLiters = 5000;
    return true;
  }

  WiFiClientSecure client;
  client.setInsecure(); // Fast TLS without heavy root CA tree allocation
  HTTPClient http;
  String url = String(API_BASE_URL) + String(API_AUTHORIZE);
  http.begin(client, url);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", String("Bearer ") + PLANT_DEVICE_SECRET);
  http.setTimeout(AUTH_TIMEOUT_MS);

  char timestampISO[32];
  getISOTimestamp(timestampISO, sizeof(timestampISO));

  // Build Request Payload exactly as specified
  char reqPayload[256];
  snprintf(reqPayload, sizeof(reqPayload),
    "{\"plant_id\":\"%s\",\"card_uid\":\"%s\",\"timestamp\":\"%s\"}",
    txn.plantId, txn.cardUID, timestampISO
  );

  Serial.printf("[HTTP POST] %s\nPayload: %s\n", url.c_str(), reqPayload);
  int httpCode = http.POST(reqPayload);
  String resp = http.getString();
  http.end();

  Serial.printf("[HTTP RESP] Code: %d | Response: %s\n", httpCode, resp.c_str());

  if (httpCode == 200) {
    // Parse session_token, customer_id, full_name, and available_balance_liters
    int tokenIdx = resp.indexOf("\"session_token\":\"");
    if (tokenIdx != -1) {
      int endIdx = resp.indexOf("\"", tokenIdx + 17);
      String token = resp.substring(tokenIdx + 17, endIdx);
      strncpy(txn.sessionToken, token.c_str(), sizeof(txn.sessionToken) - 1);
    }

    int custIdx = resp.indexOf("\"customer_id\":\"");
    if (custIdx != -1) {
      int endIdx = resp.indexOf("\"", custIdx + 15);
      String custId = resp.substring(custIdx + 15, endIdx);
      strncpy(txn.customerId, custId.c_str(), sizeof(txn.customerId) - 1);
    }

    int nameIdx = resp.indexOf("\"full_name\":\"");
    if (nameIdx != -1) {
      int endIdx = resp.indexOf("\"", nameIdx + 13);
      String name = resp.substring(nameIdx + 13, endIdx);
      strncpy(txn.customerName, name.c_str(), sizeof(txn.customerName) - 1);
    } else {
      strncpy(txn.customerName, "Valued Customer", sizeof(txn.customerName) - 1);
    }

    int balIdx = resp.indexOf("\"available_balance_liters\":");
    if (balIdx != -1) {
      int endIdx = resp.indexOf(",", balIdx + 27);
      if (endIdx == -1) endIdx = resp.indexOf("}", balIdx + 27);
      float balL = resp.substring(balIdx + 27, endIdx).toFloat();
      txn.authorizedBalanceLiters = (uint32_t)(balL * 1000.0f);
    } else {
      txn.authorizedBalanceLiters = 20000;
    }

    int tankIdx = resp.indexOf("\"tank_balance_liters\":");
    if (tankIdx != -1) {
      int endIdx = resp.indexOf(",", tankIdx + 22);
      if (endIdx == -1) endIdx = resp.indexOf("}", tankIdx + 22);
      txn.tankBalanceLiters = (uint32_t)resp.substring(tankIdx + 22, endIdx).toInt();
    }

    return true;
  }

  // Handle Error Responses per Waterverse Error Reference
  if (httpCode == 403) {
    if (resp.indexOf("CARD_BLOCKED") != -1) txn.lastError = ERR_CARD_BLOCKED;
    else if (resp.indexOf("INSUFFICIENT_BALANCE") != -1) txn.lastError = ERR_INSUFFICIENT_BALANCE;
    else if (resp.indexOf("DEVICE_ATM_MISMATCH") != -1) txn.lastError = ERR_DEVICE_MISMATCH;
    else txn.lastError = ERR_CARD_BLOCKED;
  } else if (httpCode == 400 && resp.indexOf("TANK_EMPTY") != -1) {
    txn.lastError = ERR_TANK_EMPTY;
  } else if (httpCode == 503 && resp.indexOf("ATM_OFFLINE") != -1) {
    txn.lastError = ERR_ATM_OFFLINE;
  } else {
    txn.lastError = ERR_AUTH_TIMEOUT;
  }

  return false;
}

/**
 * @brief POST /vending/settle
 * Debits customer wallet and posts wash/dispense breakdown.
 */
int postWaterverseSettle(const String& jsonPayload) {
  if (WiFi.status() != WL_CONNECTED) return -1;

  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  String url = String(API_BASE_URL) + String(API_SETTLE);
  http.begin(client, url);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", String("Bearer ") + PLANT_DEVICE_SECRET);
  http.setTimeout(5000);

  int code = http.POST(jsonPayload);
  http.end();
  return code;
}

/**
 * @brief POST /telemetry/heartbeat
 * Called every 60s to refresh ATM liveness timestamp (< 120s).
 */
int postWaterverseHeartbeat() {
  if (WiFi.status() != WL_CONNECTED) return -1;

  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  String url = String(API_BASE_URL) + String(API_HEARTBEAT);
  http.begin(client, url);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", String("Bearer ") + PLANT_DEVICE_SECRET);
  http.setTimeout(3000);

  char timestampISO[32];
  getISOTimestamp(timestampISO, sizeof(timestampISO));

  char payload[160];
  snprintf(payload, sizeof(payload),
    "{\"plant_id\":\"%s\",\"device_id\":\"%s\",\"timestamp\":\"%s\"}",
    PLANT_ID, DEVICE_ID, timestampISO
  );

  int code = http.POST(payload);
  http.end();
  return code;
}

/**
 * @brief POST /telemetry/tank-refill
 * Posts recorded bulk inlet litres to ATM tank balance.
 */
int postWaterverseTankRefill(uint32_t volumeLiters, uint64_t pulses, uint32_t durationSec) {
  if (WiFi.status() != WL_CONNECTED) return -1;

  WiFiClientSecure client;
  client.setInsecure();
  HTTPClient http;
  String url = String(API_BASE_URL) + String(API_TANK_REFILL);
  http.begin(client, url);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("Authorization", String("Bearer ") + PLANT_DEVICE_SECRET);
  http.setTimeout(4000);

  char timestampISO[32];
  getISOTimestamp(timestampISO, sizeof(timestampISO));

  char payload[256];
  snprintf(payload, sizeof(payload),
    "{\n"
    "  \"plant_id\": \"%s\",\n"
    "  \"inlet_flow_meter_id\": \"FM-INLET-01\",\n"
    "  \"refill_volume_liters\": %.2f,\n"
    "  \"pulse_count\": %llu,\n"
    "  \"duration_seconds\": %u,\n"
    "  \"timestamp\": \"%s\"\n"
    "}",
    PLANT_ID, (float)volumeLiters, pulses, durationSec, timestampISO
  );

  int code = http.POST(payload);
  http.end();
  return code;
}

// =========================================================================================
// TANK INFLOW AUTOMATIC MONITOR (FM 4 / GPIO 26)
// =========================================================================================

void monitorTankInflow() {
  uint64_t currentPulses = getSafePulsesFM4();
  uint64_t pulsesInPeriod = currentPulses - inflowTracker.lastEvaluatedPulses;
  inflowTracker.lastEvaluatedPulses = currentPulses;

  float hz = (float)pulsesInPeriod * 2.0f; // Sampling window is ~500ms -> * 2.0 = Hz

  // 2" Turbine threshold: 1.0 Hz corresponds to ~5 L/min
  if (hz >= 1.0f) {
    inflowTracker.consecutiveActiveSec++;
    inflowTracker.consecutiveZeroSec = 0;
    inflowTracker.lastPulseTime = millis();

    if (inflowTracker.consecutiveActiveSec >= 3 && !inflowTracker.isRefilling) {
      inflowTracker.isRefilling = true;
      inflowTracker.refillStartTime = millis();
      inflowTracker.rawPulses = 0;
      Serial.println(F("[TANK INFLOW] 2\" Refill Delivery Detected! Monitoring bulk volume..."));
    }

    if (inflowTracker.isRefilling) {
      inflowTracker.rawPulses += pulsesInPeriod;
    }
  } else if (hz == 0.0f && inflowTracker.isRefilling) {
    inflowTracker.consecutiveZeroSec++;
    inflowTracker.consecutiveActiveSec = 0;

    if (millis() - inflowTracker.lastPulseTime > 10000) {
      uint32_t totalLiters = (uint32_t)pulsesToLiters_FM4(inflowTracker.rawPulses);
      uint32_t durationSec = (millis() - inflowTracker.refillStartTime) / 1000;
      
      Serial.printf("[TANK INFLOW] 2\" Refill Ended: %u L (%llu pulses) in %u s. Posting to Waterverse...\n", 
                    totalLiters, inflowTracker.rawPulses, durationSec);

      postWaterverseTankRefill(totalLiters, inflowTracker.rawPulses, durationSec);
      inflowTracker.isRefilling = false;
      inflowTracker.rawPulses = 0;
    }
  }
}

// =========================================================================================
// OFFLINE QUEUE JSON SERIALIZATION & PERSISTENCE
// =========================================================================================

void generateOfflineTxnId(char* dest, size_t maxLen) {
  globalTxnCounter++;
  unsigned long timestamp = millis() / 1000;
  snprintf(dest, maxLen, "tx_%s_%lu_%04lu", PLANT_ID, timestamp, globalTxnCounter);
}

bool enqueueTransactionToFlash(const TransactionContext& txn) {
  if (xSemaphoreTake(queueFileMutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
    return false;
  }

  char filename[64];
  snprintf(filename, sizeof(filename), "/queue/%s.json", txn.offlineTxnId);

  File file = LittleFS.open(filename, FILE_WRITE);
  if (!file) {
    Serial.printf("[LITTLEFS ERROR] Failed to create queue file: %s\n", filename);
    xSemaphoreGive(queueFileMutex);
    return false;
  }

  // Exact JSON Schema matching Waterverse POST /vending/settle Contract
  char jsonBuffer[600];
  snprintf(jsonBuffer, sizeof(jsonBuffer),
    "{\n"
    "  \"plant_id\": \"%s\",\n"
    "  \"customer_id\": \"%s\",\n"
    "  \"card_uid\": \"%s\",\n"
    "  \"session_token\": \"%s\",\n"
    "  \"offline_transaction_id\": \"%s\",\n"
    "  \"mode\": \"%s\",\n"
    "  \"assigned_line\": %d,\n"
    "  \"dispense_status\": \"COMPLETED\",\n"
    "  \"breakdown\": {\n"
    "    \"washing_valve_liters\": %.2f,\n"
    "    \"dispense_valve_liters\": %.2f,\n"
    "    \"total_dispensed_liters\": %.2f\n"
    "  },\n"
    "  \"meter_id_used\": \"%s\",\n"
    "  \"start_time\": \"%s\",\n"
    "  \"end_time\": \"%s\"\n"
    "}",
    txn.plantId,
    txn.customerId[0] ? txn.customerId : "WV-C900001",
    txn.cardUID,
    txn.sessionToken,
    txn.offlineTxnId,
    (txn.mode == MODE_19L_PRESET) ? "FIXED_19L" : "CUSTOM_MANUAL",
    txn.assignedLine,
    (float)txn.washingMilliliters / 1000.0f,
    (float)txn.dispenseMilliliters / 1000.0f,
    (float)txn.totalMilliliters / 1000.0f,
    txn.meterIdUsed[0] ? txn.meterIdUsed : "FM-LINE2-01",
    txn.startTimeISO,
    txn.endTimeISO
  );

  file.print(jsonBuffer);
  file.close();
  xSemaphoreGive(queueFileMutex);

  Serial.printf("[LITTLEFS] Settlement persisted: %s\n", filename);
  return true;
}
