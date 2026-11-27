---
title: A standalone LTE smartwatch, from PCB to maps server
subtitle: A custom 4-layer ESP32 + LTE board, LVGL firmware, AirPods music, and offline OpenStreetMap maps from a self-hosted server.
timestamp: 1803859200000
wip: true
---

I wanted a watch that works on its own: calls home over LTE, knows where it is, plays music to my
AirPods, and shows real maps, without a phone in my pocket and without depending on anyone's
cloud. Nothing on the market does all of that on hardware I control, so I'm building it: the
circuit board, the firmware, a companion app, and the server it talks to.

![The watch home screen showing the time, weather and step count](/posts/esp32-smartwatch/watch-face.webp)
*The home screen on the Waveshare devkit, showing the time, the weather, steps, and the state of the link to the provider and its internet connection.*

I lead the whole project and architected it: I chose every part, designed how the watch, its
providers and the server fit together, and made the calls on protocol, power and RF trade-offs. AI
coding agents (Claude Code and Codex) do much of the implementation under that direction. They write
firmware against the specs I give them and script the board's placement, routing and DFM audits. I review
their work, test it on the devkits, and send it back when it's wrong. Part of my job is
[evaluating these agents](/about), so I know where to trust them and where not to.

The firmware is [open source on GitHub](https://github.com/ebrahim37/esp32-smartwatch). The
KiCad project will follow once the first boards are back and working.

## Where it's at

- **Firmware: done on devkits.** Every app (maps, music, weather, steps, compass, alarms,
  timers, calculator, notifications) runs on a Waveshare ESP32-S3 AMOLED devkit standing in for the watch.
- **Connectivity: done on devkits.** The devkit has no LTE, so either a second ESP32 or an iPhone app
  stands in for the modem. AirPods playback is tested end to end on AirPods 4.
- **PCB: fully routed, passes JLCPCB's DFM check.** It's out for an independent design review before I
  order assembled boards.
- **Next:** order the boards, bring them up, port the firmware from the devkit HAL to the real
  board, and design a thin 3D-printed case.

## The board

The watch is a single 36 × 44 mm, 4-layer, 1.0 mm PCB with corners concentric with the display, meant to
fit a case of about 37 × 45 × 13 mm. It's designed in KiCad and will be fully assembled by JLCPCB, so every part
(down to each 0402 resistor and capacitor) is picked from LCSC's catalogue and carries its part number.

- **ESP32-PICO-MINI-02U.** The devkit is an ESP32-S3, but the final watch uses a classic ESP32 because
  the S3 has no Bluetooth Classic, and AirPods need A2DP.
- **Quectel EG916Q-GL** for LTE Cat 1 and GNSS, behind a 1.8 V ↔ 3.3 V level translator. EasyEDA has no
  footprint for it, so I built its 126-pad LGA footprint from Quectel's own land pattern. It replaced
  the EG912U-GL in rev C without rerouting, because the two pad patterns match to within 0.15 mm.
- **AXP2101 power management**, the same PMIC as the devkit, so its bring-up registers are already known.
  The modem peaks around 1.2 A while transmitting, within the 2 A each rail can supply.
- **RF:** 50 Ω impedance-controlled feeds to U.FL connectors for LTE and GNSS, and a W.FL antenna
  on the ESP32 for Bluetooth and Wi-Fi. The antennas are trimmed coax inside the case, tuned to the
  1.7–2.1 GHz LTE bands shared by Canada, the US and Europe.
- **A 9-axis IMU** (BNO055) for a real magnetometer heading, an I/O expander, a USB-UART bridge for
  flashing over USB-C with ESD protection, a microSD slot, a nano-SIM slot, and connectors for the
  battery, vibration motor and a 368 × 448 AMOLED touch display.

Fitting all that in 36 × 44 mm means about 100 vias sit inside SMD pads (epoxy-filled and capped), the
inner power layer is split into several planes joined by tracks, and the microSD socket sits under the
battery. Everything is laid out so the board drops into the case and the back opens to reach the SIM.

## The firmware

The firmware is C++ on ESP-IDF, with an LVGL 9 interface on the 410 × 502 AMOLED. Board-specific code
(display, touch, PMIC, IMU, motor) lives behind a small HAL, and the app logic sits in a
hardware-independent core with host unit tests built under AddressSanitizer and UBSan. Moving to the
custom board should mostly mean writing a new HAL.

![The app launcher, a grid of round app icons](/posts/esp32-smartwatch/apps.webp)
*The launcher: music, maps, weather, timer, stopwatch, alarms, lock, compass and alerts.*

The watch talks to its "provider" (the companion ESP32 for now, the built-in modem later, or an
iPhone) over **SWP**, a versioned binary protocol I designed on top of encrypted, MITM-protected BLE.
SWP uses CRC-checked framing that resynchronises after corruption, length-validated payloads, chunked
bulk transfers, and heartbeats that tell the watch to back off while audio is streaming. Audio comes
first in scheduling: music sync pauses during playback, and map transfers keep fewer frames in flight
while A2DP is streaming.

Features so far:

- **Music:** syncs a library from my self-hosted Navidrome server to microSD and plays it to
  AirPods over Bluetooth A2DP, with AVRCP controls.
- **Maps:** pan and zoom tiles, place search, and routes for walking, cycling or driving,
  with areas prefetched for offline use.
- **Notifications** pushed through my self-hosted ntfy server, plus voice memos, weather,
  a step counter, compass, calculator, alarms, timers and a stopwatch.
- **An iPhone companion app** in Objective-C++, built entirely on Linux with no Mac or Xcode
  install and sideloaded through LiveContainer. iOS won't reliably find a custom BLE peripheral in
  the background, so with a phone the roles swap: the watch advertises, and the phone connects and
  pairs with a 6-digit code.

![The Now Playing screen with playback controls and an up-next queue](/posts/esp32-smartwatch/now-playing.webp)
*Now Playing, with seek, shuffle, repeat, volume and the up-next queue.*

![The weather screen with hourly and 7-day forecasts](/posts/esp32-smartwatch/weather.webp)
*Weather, with hourly and 7-day forecasts, fetched through my server.*

![The settings screen showing the phone connected](/posts/esp32-smartwatch/settings.webp)
*Settings, here connected to the iPhone app instead of the ESP32 companion.*

![A passcode entry keypad on the watch](/posts/esp32-smartwatch/passcode.webp)
*The watch can be locked with a passcode.*

## The maps server

Maps can't come straight from openstreetmap.org: its tile servers forbid bulk downloads, and a
256-pixel PNG is far too big to push over BLE. So the watch's maps come from a companion server in
Rust (Axum) that I self-host with Podman:

![A dark map of residential streets on the watch](/posts/esp32-smartwatch/maps.webp)
*Tiles from my server, recoloured for the AMOLED. The map opens centred on my location from the phone, so I scrolled a few blocks away before taking this photo to avoid publishing where I live.*

- On demand, it picks the smallest [Geofabrik](https://download.geofabrik.de/) extract around the
  watch, clips a 100 km area with osmium, and builds OSRM routing graphs, a search index and vector
  tiles with Planetiler, then hot-swaps the tile server and router onto the new area.
- Tiles are recoloured for a dark AMOLED theme, quantised to a 16-colour palette, and sent in my own
  4-bit, zlib-compressed format at about 6 KB per tile. They're batched so prefetching an entire area
  costs one HTTPS request.
- It also proxies weather from Open-Meteo and place search from Photon/Overpass, so API credentials
  stay on the server instead of the watch.

The deployment is part of my [infra-template](https://github.com/ebrahim37/infra-template/tree/main/vps1/services/rootless/watch) repo,
next to everything else I host.

I'll update this post when the boards arrive.
