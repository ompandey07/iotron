<p align="center">
  <img src="Logo.png" alt="IoTron logo" width="180">
</p>

<h1 align="center">IoTron</h1>

<p align="center">
  Build circuits, write Arduino code and watch it run, all in your browser.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#features">Features</a> ·
  <a href="#components">Components</a> ·
  <a href="#limitations">Limitations</a>
</p>

---

## About

IoTron is a browser-based Arduino Uno circuit simulator for students, teachers and hobbyists. You place virtual parts, wire them pin to pin, and run your sketch. The compiled firmware runs on an emulated ATmega328P, so parts respond to what your code and wiring actually do.

> **Status:** early version, under active development.

## Features

**Circuit workspace**
- Click two pins to connect them, with selectable wire colours
- Drag parts with grid snapping, zoom and pan
- Inspector showing each part’s board connections, with duplicate and delete
- Warnings for unconnected pins, a direct 5V to GND short and an LED without a resistor
- Undo

**Code and debugging**
- Editor with line numbers, syntax colouring and compile error line marking
- Serial monitor with input
- Serial plotter
- Live pin monitor (HIGH, LOW, PWM %)
- Compiler output panel

**Projects**
- Autosave in your browser, plus manual save and load
- Export and import circuits as JSON
- Run a precompiled `.hex` file
- Dark and light themes

## Quick start

```bash
git clone https://github.com/ompandey07/iotron.git
cd iotron
python -m http.server 8000
```

Open <http://localhost:8000> in a modern desktop browser. An internet connection is required.

1. Choose an example from the toolbar.
2. Press **Compile and run** (`Ctrl+Enter`).
3. Use the sliders and on-screen buttons to change the inputs.

## Components

| Group | Parts |
|---|---|
| Outputs | LED, RGB LED, lamp, buzzer, 7-segment display, LCD 16x2 (parallel) |
| Motion | Servo, DC motor, fan, water pump, relay |
| Sensors | LM35, LDR, MQ-2 gas, soil moisture, rain, water level, sound, flame, PIR, IR obstacle, touch, HC-SR04 |
| Controls | Push button, toggle switch, potentiometer, resistor |

## Examples

LED blink, button and LED, traffic light, potentiometer dimmer, RGB colour mixer, switch and lamp, relay and lamp, LM35 temperature, gas alarm, automatic irrigation, servo control, ultrasonic alarm, 7-segment counter and LCD message.

## Keyboard shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+Enter` | Compile and run |
| `Ctrl+S` | Save project |
| `Ctrl+Z` | Undo |
| `Ctrl+D` | Duplicate selected part |
| `Delete` | Delete selected part |
| `Esc` | Cancel the current wire |

## How it works

```
Sketch → Compile service → HEX firmware → AVR8js emulator ⇄ Virtual circuit
```

- **Frontend:** plain HTML, CSS, JavaScript and SVG in a single `index.html`
- **Emulator:** [AVR8js](https://github.com/wokwi/avr8js) 0.20.1 (MIT licence), loaded from jsDelivr
- **Compiler:** the Wokwi build service at `hexi.wokwi.com`, which receives your sketch

If the compile service is unavailable, export a binary from Arduino IDE (**Sketch → Export Compiled Binary**) and load it through **File → Run .hex file**.

## Project structure

```
iotron/
├── index.html   # The whole application
├── Logo.png     # Project logo
└── README.md
```

## Limitations

- Arduino Uno only
- Simplified electrical model: no real current, voltage drop or heat
- No breadboard, I2C or SPI devices
- Real motors, pumps, lamps and relay coils need proper driver circuits
- Simulation results do not replace testing on real hardware

## Roadmap

- [ ] Self-hosted Arduino CLI compile server
- [ ] Breadboard support
- [ ] I2C and SPI devices (OLED, BMP280, RFID)
- [ ] More boards (Nano, Mega, ESP32)

## Contributing

Bug reports and ideas are welcome through [GitHub Issues](https://github.com/ompandey07/iotron/issues). Please include your sketch, your exported circuit and the steps to reproduce the problem.

## Trademarks

IoTron is an independent project and is not affiliated with or endorsed by Arduino or Wokwi.