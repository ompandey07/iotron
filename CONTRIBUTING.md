# Contributing to IoTron

Thank you for your interest in contributing to **IoTron**!

## Reporting Bugs

Before opening a new issue, please check [existing issues](https://github.com/ompandey07/iotron/issues). When filing a bug report, include:

- A clear description of the problem and expected behavior
- Steps to reproduce
- Your Arduino sketch and exported circuit (`circuit.json`), if applicable
- Browser, OS, and whether you are running online, offline, or as an installed PWA

## Local Development

IoTron is a static web application with zero build steps:

```bash
git clone https://github.com/ompandey07/iotron.git
cd iotron
python3 -m http.server 8000
```

Open <http://localhost:8000> in your browser.

### Testing PWA & Offline Mode

1. Open DevTools → **Application** → **Service Workers** and verify `sw.js` is active.
2. In DevTools → **Network**, toggle **Offline** to verify the in-app offline banner and `offline.html` fallback.
3. If you modify cached shell assets, bump the cache version constants (`SHELL_CACHE` / `RUNTIME_CACHE`) in `sw.js`.

## Pull Requests

1. Fork the repository and create a new branch from `main`.
2. Keep changes focused and well-tested in a local browser.
3. Ensure `manifest.webmanifest` remains valid JSON and `sw.js` has no syntax errors.
4. Open a Pull Request describing what you changed and why.
