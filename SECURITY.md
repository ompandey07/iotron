# Security Policy

## Scope

IoTron runs circuit simulation client-side in your browser using AVR8js. When compiling Arduino sketches online, sketch source code is sent over HTTPS to the external Wokwi build service (`https://hexi.wokwi.com/build`). Avoid putting secrets or sensitive credentials inside Arduino sketches.

## Reporting a Vulnerability

If you discover a security issue in IoTron (such as XSS in circuit/sketch import or a Service Worker caching issue):

1. **Do not** open a public GitHub issue with exploit details.
2. Contact the maintainer directly via [https://omkumarpandey.com.np/](https://omkumarpandey.com.np/) or open a private security advisory on GitHub if enabled.
3. Include steps to reproduce and the potential impact so we can address it promptly.
