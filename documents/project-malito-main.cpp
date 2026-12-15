#include <Arduino.h>

#define BLYNK_TEMPLATE_ID    "TMPL2INIBAFSP"
#define BLYNK_TEMPLATE_NAME  "Project Malito"
#define BLYNK_AUTH_TOKEN     "YOUR_BLYNK_AUTH_TOKEN"

#include <WiFi.h>
#include <BlynkSimpleEsp32.h>
#include <LiquidCrystal_I2C.h>
#include <DHT.h>

const char* ssid     = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";

#define SOIL_PIN        34
#define TDS_PIN         35
#define DHT_PIN         32
#define DHT_TYPE        DHT11
#define TRIG_RESERVOIR  4
#define ECHO_RESERVOIR  15
#define TRIG_FARMTANK   18
#define ECHO_FARMTANK   19
#define PUMP_PIN        26
#define VALVE_PIN       25
#define FLOW_PUMP       5
#define FLOW_FIELD      17
#define GREEN_LED       13
#define RED_LED         14
#define BUZZER_PIN      27
#define RESERVOIR_DEPTH 23
#define FARMTANK_DEPTH  17

LiquidCrystal_I2C lcd(0x27, 16, 2);
DHT dht(DHT_PIN, DHT_TYPE);
BlynkTimer timer;

bool autoMode    = false;
bool drainMode   = false;
int  cropProfile = 0;
int  lcdScreen   = 0;

int cropThresholds[] = {20, 35, 50, 65, 75};
String cropNames[] = {"CACTUS", "MAIZE", "BEANS", "TOMATO", "SPINACH"};

volatile int flowPulsesPump = 0;
volatile int flowPulsesField = 0;
float totalWaterUsed = 0.0;
float pumpFlowRate = 0.0;
float fieldFlowRate = 0.0;

bool sensorOK_Reservoir = false;
bool sensorOK_FarmTank = false;
bool sensorOK_Soil = false;
bool sensorOK_DHT = false;
bool sensorOK_PumpFlow = false;
bool sensorOK_FieldFlow = false;
bool sensorOK_TDS = false;

void IRAM_ATTR pumpFlowISR() {
    flowPulsesPump++;
}

void IRAM_ATTR fieldFlowISR() {
    flowPulsesField++;
}

float getDistance(int trigPin, int echoPin) {
    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    long duration = pulseIn(echoPin, HIGH, 30000);

    return duration * 0.034 / 2.0;
}

int getTankLevel(int trigPin, int echoPin, int depth) {
    float distance = getDistance(trigPin, echoPin);

    if (distance <= 0 || distance > depth) return 0;

    int level = map((int)distance, depth, 0, 0, 100);

    return constrain(level, 0, 100);
}

void calculateFlowRates() {
    pumpFlowRate = (flowPulsesPump / 7.5);
    fieldFlowRate = (flowPulsesField / 7.5);

    totalWaterUsed += (fieldFlowRate / 60.0);

    flowPulsesPump = 0;
    flowPulsesField = 0;
}

void checkSensorHealth() {
    float resDist = getDistance(TRIG_RESERVOIR, ECHO_RESERVOIR);
    sensorOK_Reservoir = (resDist > 0 && resDist < 400);

    float farmDist = getDistance(TRIG_FARMTANK, ECHO_FARMTANK);
    sensorOK_FarmTank = (farmDist > 0 && farmDist < 400);

    int soilRaw = analogRead(SOIL_PIN);
    sensorOK_Soil = (soilRaw > 10 && soilRaw < 4090);

    float temp = dht.readTemperature();
    float hum = dht.readHumidity();
    sensorOK_DHT = !(isnan(temp) || isnan(hum));

    sensorOK_PumpFlow = !(digitalRead(PUMP_PIN) == HIGH && flowPulsesPump == 0);
    sensorOK_FieldFlow = !(digitalRead(VALVE_PIN) == HIGH && flowPulsesField == 0);

    int tdsRaw = analogRead(TDS_PIN);
    sensorOK_TDS = (tdsRaw > 10 && tdsRaw < 4090);
}

void updateLCD() {
    lcd.clear();

    switch (lcdScreen) {
        case 0:
            lcd.setCursor(0, 0);
            lcd.print("PROJECT MALITO");

            lcd.setCursor(0, 1);
            lcd.print(autoMode ? "MODE: AUTO" : "MODE: MANUAL");
            break;

        case 1: {
            int res = getTankLevel(TRIG_RESERVOIR, ECHO_RESERVOIR, RESERVOIR_DEPTH);
            int farm = getTankLevel(TRIG_FARMTANK, ECHO_FARMTANK, FARMTANK_DEPTH);

            lcd.setCursor(0, 0);
            lcd.print("RES:");
            lcd.print(sensorOK_Reservoir ? String(res) + "%" : "ERR");

            lcd.setCursor(8, 0);
            lcd.print("FARM:");
            lcd.print(sensorOK_FarmTank ? String(farm) + "%" : "ERR");

            lcd.setCursor(0, 1);
            lcd.print("TANK LEVELS");
            break;
        }

        case 2: {
            int soilPct = map(analogRead(SOIL_PIN), 3200, 1200, 0, 100);
            soilPct = constrain(soilPct, 0, 100);

            lcd.setCursor(0, 0);
            lcd.print("SOIL:");
            lcd.print(sensorOK_Soil ? String(soilPct) + "%" : "ERR");

            lcd.setCursor(0, 1);
            lcd.print("CROP:");
            lcd.print(cropNames[cropProfile]);
            break;
        }

        case 3: {
            float temp = dht.readTemperature();
            float hum = dht.readHumidity();

            lcd.setCursor(0, 0);
            lcd.print("TEMP:");
            lcd.print(sensorOK_DHT ? String(temp, 1) + "C" : "ERR");

            lcd.setCursor(0, 1);
            lcd.print("HUM:");
            lcd.print(sensorOK_DHT ? String(hum, 1) + "%" : "ERR");
            break;
        }

        case 4:
            lcd.setCursor(0, 0);
            lcd.print("PUMP:");
            lcd.print(digitalRead(PUMP_PIN) ? "ON " : "OFF");

            lcd.setCursor(0, 1);
            lcd.print("VALVE:");
            lcd.print(digitalRead(VALVE_PIN) ? "OPEN  " : "CLOSED");
            break;

        case 5: {
            int ok = 0;

            if (sensorOK_Reservoir) ok++;
            if (sensorOK_FarmTank) ok++;
            if (sensorOK_Soil) ok++;
            if (sensorOK_DHT) ok++;
            if (sensorOK_PumpFlow) ok++;
            if (sensorOK_FieldFlow) ok++;
            if (sensorOK_TDS) ok++;

            lcd.setCursor(0, 0);
            lcd.print("SENSORS:");
            lcd.print(ok);
            lcd.print("/7 OK");

            lcd.setCursor(0, 1);

            if (!sensorOK_Reservoir) lcd.print("FAULT:RESERVOIR");
            else if (!sensorOK_FarmTank) lcd.print("FAULT:FARMTANK ");
            else if (!sensorOK_Soil) lcd.print("FAULT:SOIL     ");
            else if (!sensorOK_DHT) lcd.print("FAULT:DHT11    ");
            else if (!sensorOK_PumpFlow) lcd.print("FAULT:PUMPFLOW ");
            else if (!sensorOK_FieldFlow) lcd.print("FAULT:FIELDFLOW");
            else if (!sensorOK_TDS) lcd.print("FAULT:TDS      ");
            else lcd.print("ALL SENSORS OK!");

            break;
        }

        case 6:
            lcd.setCursor(0, 0);
            lcd.print("CROP THRESHOLD");

            lcd.setCursor(0, 1);
            lcd.print(cropNames[cropProfile]);
            lcd.print(":");
            lcd.print(cropThresholds[cropProfile]);
            lcd.print("%");
            break;

        case 7: {
            int rawTDS = analogRead(TDS_PIN);
            float tdsPPM = rawTDS * (3.3 / 4095.0) * 1000;

            lcd.setCursor(0, 0);
            lcd.print("WATER QUALITY");

            lcd.setCursor(0, 1);
            lcd.print("TDS:");
            lcd.print(sensorOK_TDS ? String(tdsPPM, 0) + "ppm" : "ERR");
            break;
        }

        case 8:
            lcd.setCursor(0, 0);
            lcd.print("PUMP FLOW RATE");

            lcd.setCursor(0, 1);
            lcd.print(String(pumpFlowRate, 1));
            lcd.print(" L/min");
            break;

        case 9:
            lcd.setCursor(0, 0);
            lcd.print("TOTAL WATER");

            lcd.setCursor(0, 1);
            lcd.print(String(totalWaterUsed, 2));
            lcd.print(" Litres");
            break;
    }

    lcdScreen = (lcdScreen + 1) % 10;
}

void sendSensorData() {
    int resLevel = getTankLevel(TRIG_RESERVOIR, ECHO_RESERVOIR, RESERVOIR_DEPTH);
    int farmLevel = getTankLevel(TRIG_FARMTANK, ECHO_FARMTANK, FARMTANK_DEPTH);

    int rawSoil = analogRead(SOIL_PIN);
    int soilPct = map(rawSoil, 3200, 1200, 0, 100);
    soilPct = constrain(soilPct, 0, 100);

    float temp = dht.readTemperature();
    float hum = dht.readHumidity();

    Blynk.virtualWrite(V5, resLevel);
    Blynk.virtualWrite(V6, farmLevel);
    Blynk.virtualWrite(V7, soilPct);
    Blynk.virtualWrite(V8, temp);
    Blynk.virtualWrite(V9, hum);

    if (resLevel < 10 || farmLevel < 10) {
        digitalWrite(RED_LED, HIGH);
        digitalWrite(GREEN_LED, LOW);
        digitalWrite(BUZZER_PIN, HIGH);

        Blynk.logEvent("critical_alert", "CRITICAL: Tank nearly empty!");
    }
    else if (resLevel < 30 || farmLevel < 30) {
        digitalWrite(RED_LED, HIGH);
        digitalWrite(GREEN_LED, LOW);
        digitalWrite(BUZZER_PIN, LOW);
    }
    else {
        digitalWrite(GREEN_LED, HIGH);
        digitalWrite(RED_LED, LOW);
        digitalWrite(BUZZER_PIN, LOW);
    }

    if (drainMode) {
        digitalWrite(PUMP_PIN, LOW);
        digitalWrite(VALVE_PIN, HIGH);
        return;
    }

    if (autoMode) {
        int threshold = cropThresholds[cropProfile];

        if (farmLevel < 30 && resLevel > 10)
            digitalWrite(PUMP_PIN, HIGH);
        else if (farmLevel >= 80)
            digitalWrite(PUMP_PIN, LOW);

        if (soilPct < threshold && farmLevel > 15)
            digitalWrite(VALVE_PIN, HIGH);
        else if (soilPct >= threshold + 10)
            digitalWrite(VALVE_PIN, LOW);

        if (resLevel < 10) {
            digitalWrite(PUMP_PIN, LOW);
            digitalWrite(VALVE_PIN, LOW);
        }
    }
}

BLYNK_WRITE(V0) {
    if (!autoMode && !drainMode) {
        int val = param.asInt();

        digitalWrite(PUMP_PIN, val);

        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("MANUAL PUMP     ");

        lcd.setCursor(0, 1);
        lcd.print(val ? "PUMP: ON        " : "PUMP: OFF       ");
    }
    else {
        Blynk.virtualWrite(V0, 0);

        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("SWITCH TO       ");

        lcd.setCursor(0, 1);
        lcd.print("MANUAL FIRST!   ");
    }
}

BLYNK_WRITE(V1) {
    if (!autoMode && !drainMode) {
        int val = param.asInt();

        digitalWrite(VALVE_PIN, val);

        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("MANUAL VALVE    ");

        lcd.setCursor(0, 1);
        lcd.print(val ? "VALVE: OPEN     " : "VALVE: CLOSED   ");
    }
    else {
        Blynk.virtualWrite(V1, 0);

        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("SWITCH TO       ");

        lcd.setCursor(0, 1);
        lcd.print("MANUAL FIRST!   ");
    }
}

BLYNK_WRITE(V2) {
    autoMode = param.asInt();

    if (!autoMode) {
        digitalWrite(PUMP_PIN, LOW);
        digitalWrite(VALVE_PIN, LOW);

        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("MANUAL MODE ON  ");

        lcd.setCursor(0, 1);
        lcd.print("YOU ARE IN CTRL ");
    }
    else {
        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print("AUTO MODE ON    ");

        lcd.setCursor(0, 1);
        lcd.print("SYSTEM IN CTRL  ");
    }
}

BLYNK_WRITE(V3) {
    cropProfile = param.asInt();
}

BLYNK_WRITE(V4) {
    drainMode = param.asInt();

    if (!drainMode) {
        digitalWrite(PUMP_PIN, LOW);
        digitalWrite(VALVE_PIN, LOW);
    }
}

void setup() {
    Serial.begin(115200);

    pinMode(PUMP_PIN, OUTPUT);
    pinMode(VALVE_PIN, OUTPUT);
    pinMode(GREEN_LED, OUTPUT);
    pinMode(RED_LED, OUTPUT);
    pinMode(BUZZER_PIN, OUTPUT);

    pinMode(TRIG_RESERVOIR, OUTPUT);
    pinMode(TRIG_FARMTANK, OUTPUT);
    pinMode(ECHO_RESERVOIR, INPUT);
    pinMode(ECHO_FARMTANK, INPUT);

    pinMode(FLOW_PUMP, INPUT_PULLUP);
    pinMode(FLOW_FIELD, INPUT_PULLUP);

    digitalWrite(PUMP_PIN, LOW);
    digitalWrite(VALVE_PIN, LOW);
    digitalWrite(GREEN_LED, LOW);
    digitalWrite(RED_LED, LOW);
    digitalWrite(BUZZER_PIN, LOW);

    attachInterrupt(digitalPinToInterrupt(FLOW_PUMP), pumpFlowISR, RISING);
    attachInterrupt(digitalPinToInterrupt(FLOW_FIELD), fieldFlowISR, RISING);

    lcd.init();
    lcd.backlight();

    lcd.setCursor(0, 0);
    lcd.print("PROJECT MALITO");

    lcd.setCursor(0, 1);
    lcd.print("STARTING...");

    delay(2000);

    dht.begin();

    Blynk.begin(BLYNK_AUTH_TOKEN, ssid, password);

    timer.setInterval(2000L, sendSensorData);
    timer.setInterval(3000L, updateLCD);
    timer.setInterval(5000L, checkSensorHealth);
    timer.setInterval(1000L, calculateFlowRates);

    lcd.clear();

    lcd.setCursor(0, 0);
    lcd.print("MALITO ONLINE");

    lcd.setCursor(0, 1);
    lcd.print("ALL SYSTEMS GO!");

    Serial.println("PROJECT MALITO READY!");
}

void loop() {
    Blynk.run();
    timer.run();
}
