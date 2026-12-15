<p align="center">
  <img src="Logo.png" alt="IoTron logo" width="180">
</p>

<h1 align="center">IoTron</h1>

<p align="center">
  Build circuits, write Arduino code and watch it run, all in your browser — or install it as a PWA.
</p>

<p align="center">
  <a href="https://iotron.omkumarpandey.com.np/"><strong>Live App</strong></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#pwa--offline-support">PWA &amp; Offline</a> ·
  <a href="#features">Features</a> ·
  <a href="#components">Components</a> ·
  <a href="#limitations">Limitations</a>
</p>

---

## Live Demo

Try IoTron live at **[https://iotron.omkumarpandey.com.np/](https://iotron.omkumarpandey.com.np/)**.

## About

IoTron is a browser-based Arduino Uno circuit simulator for students, teachers and hobbyists. You place virtual parts, wire them pin to pin, and run your sketch. The compiled firmware runs on an emulated ATmega328P, so parts respond to what your code and wiring actually do.

> **Status:** early version, under active development.

## PWA & Offline Support

IoTron is a full **Progressive Web App (PWA)** and can be installed directly on desktop (Chrome, Edge) and mobile (Android, iOS) as **IoTron**:

- **Installable app:** Click **Install App** in the top menu bar (or use your browser's install prompt) to launch IoTron in its own standalone window.
- **Offline-ready Service Worker (`sw.js`):** Precaches the app shell (`index.html`, `offline.html`, `manifest.webmanifest`, `Logo.png`, and `icons/`) along with runtime libraries (`lucide` and `avr8js`) using stale-while-revalidate caching.
- **Offline experience:** When offline, IoTron displays a WhatsApp Web–style **"You are offline"** status banner with `Logo.png` and automatically reconnects when your network returns. Uncached offline navigations fall back to `offline.html`.
- **What works offline:** Designing circuits, wiring, editing code, `localStorage` autosave, JSON import/export, and running precompiled `.hex` firmware all work without an internet connection. Compiling new Arduino sketches requires internet access (`hexi.wokwi.com`).
- **Seamless updates:** When a new version is deployed, IoTron notifies you with a non-intrusive **Update** toast.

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

Use the live app directly at **[https://iotron.omkumarpandey.com.np/](https://iotron.omkumarpandey.com.np/)**, or run it locally:

```bash
git clone https://github.com/ompandey07/iotron.git
cd iotron
python3 -m http.server 8000
```

Open <http://localhost:8000> in a modern browser (Service Workers work on `localhost` and HTTPS).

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

- **Frontend:** plain HTML, CSS, JavaScript and SVG in `index.html`
- **PWA:** `manifest.webmanifest`, `sw.js`, `offline.html`, and `icons/`
- **Emulator:** [AVR8js](https://github.com/wokwi/avr8js) 0.21.1 (MIT licence), loaded from jsDelivr
- **Compiler:** the Wokwi build service at `hexi.wokwi.com`, which receives your sketch

If the compile service is unavailable or you are offline, export a binary from Arduino IDE (**Sketch → Export Compiled Binary**) and load it through **File → Import / load .hex**.

## Project structure

```
iotron/
├── index.html             # Main application & PWA UI
├── manifest.webmanifest   # PWA manifest (IoTron)
├── sw.js                  # Service worker for offline & caching
├── offline.html           # Offline fallback page
├── Logo.png               # Project logo
├── icons/                 # Generated PWA & Apple touch icons
├── CNAME                  # Custom domain configuration
├── robots.txt             # Search engine directives
├── LICENSE                # MIT License
├── CONTRIBUTING.md        # Contribution guidelines
├── SECURITY.md            # Security policy
├── CODE_OF_CONDUCT.md     # Community code of conduct
└── README.md
```

## Limitations

- Arduino Uno only
- Simplified electrical model: no real current, voltage drop or heat
- No breadboard, I2C or SPI devices
- Real motors, pumps, lamps and relay coils need proper driver circuits
- Simulation results do not replace testing on real hardware

## Roadmap

- [x] Progressive Web App (PWA) & offline support
- [ ] Self-hosted Arduino CLI compile server
- [ ] Breadboard support
- [ ] I2C and SPI devices (OLED, BMP280, RFID)
- [ ] More boards (Nano, Mega, ESP32)

## Contributing

Contributions, bug reports and ideas are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) or open an issue on [GitHub Issues](https://github.com/ompandey07/iotron/issues). Please include your sketch, your exported circuit JSON, and the steps to reproduce the problem.

## License

This project is licensed under the [MIT License](LICENSE).

## Trademarks

IoTron is an independent project and is not affiliated with or endorsed by Arduino or Wokwi.
