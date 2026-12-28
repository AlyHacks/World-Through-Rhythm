
#include <esp_now.h>
#include <WiFi.h>
#include "esp_wifi.h"

const int BUZZER_PIN = D8;
//function given for linear, exponential, and logarithmic
float received_minimum = 1000000.0;
float d = 0.0;
bool lastReceived = false;
float beat = 0.0;


int linearFunction(int d) {
  beat = 2*(100-d)-1;
  if (beat < 0) {
    beat = 0;
  }
  return beat;
}


int exponentialFunction(int d) {
  beat = 2*pow(2, (100-d)/10.0)-1;
  if (beat < 0) {
    beat = 0;
  }
  return beat;
}

int logarithmicFunction(int d) {
  beat = 2*log(100-d)-1;
  if (beat < 0) {
    beat = 0;
  }
  return beat;
}


void OnDataRecv(const esp_now_recv_info *info, const uint8_t *incomingData, int len) {
  if (len == sizeof(float)) {
    float newMinimum;
    memcpy(&newMinimum, incomingData, sizeof(newMinimum));
    received_minimum = newMinimum;
    lastReceived = millis();

  }
  beat = received_minimum/1000.0;

}

void setup() {

  Serial.begin(115200);

  pinMode(BUZZER_PIN, OUTPUT);
  digitalWrite(BUZZER_PIN, LOW);

  WiFi.mode(WIFI_STA);
  esp_wifi_set_ps(WIFI_PS_NONE);
  esp_wifi_set_channel(1, WIFI_SECOND_CHAN_NONE);

  if (esp_now_init() != ESP_OK) {
    Serial.println("ESP-NOW initialization failed.");
    return;
  }

  esp_now_register_recv_cb(OnDataRecv);
}

void playTone(){

    int frequency = linearFunction(beat)/1000.0; // Adjust the frequency based on the distance (d)
    digitalWrite(BUZZER_PIN, HIGH);
    delay(frequency);
    digitalWrite(BUZZER_PIN, LOW);

}

void loop() {

  Serial.println(received_minimum);
  digitalWrite(BUZZER_PIN, HIGH);

  playTone();
  


}
