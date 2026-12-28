# CALC\*ON

A running total calculator that understands feet, inches and metric. Add up measurements, get square footage, and convert as you go. The converter runs on two scroll wheels, or tap a number and type it.

---

<p align="center">
  <img src="assets/calc-dark.PNG" width="30%" />
  <img src="assets/calc-light.PNG" width="30%" />
  <img src="assets/calc-gray.PNG" width="30%" />
</p>

<p align="center">
  <img src="assets/length.PNG" width="18%" />
  <img src="assets/pixels.PNG" width="18%" />
  <img src="assets/volume.PNG" width="18%" />
  <img src="assets/weight.PNG" width="18%" />
  <img src="assets/temp.PNG" width="18%" />
</p>

---

## Features

**Calculator**
- **Units** — `12 FT 6 IN + 3 FT 8 IN`, or mix systems: `8 FT + 30 CM`
- **Area and volume** — `12 FT 6 IN × 10 FT` gives 125 sq ft; multiply by a height for cubic feet
- **Adding rooms** — `12 FT × 10 FT + 8 FT × 5 FT` gives 160 sq ft
- **IMP / MET** — converts the result in place, with the other system always shown underneath
- **Metric stays in the unit you typed** — `244 CM` shows 244 cm. Press M, CM or MM on a result to see it in that unit, or FT / IN in Imperial
- **Tap the result** to change its format: 194 1/2" → 16' 2 1/2" → 16.21 ft
- Fraction slider in 1/32" steps, which also adds to a finished result
- Memory bank — the last 8 results, with their units; tap to recall
- Plain numbers work like any running total calculator, left to right

**Converter**
- **Length** — inches or feet-inches ↔ mm, cm or m
- **Pixels** — width × height in inches, cm or pixels at adjustable PPI (tap for presets, hold to step by 1), with total size and megapixels
- **Volume** — fl oz, cups or gallons ↔ ml or liters
- **Weight** — oz or lb ↔ g or kg
- **Temp** — °F ↔ °C, with air, reference, and cook presets
- Spin a wheel, tap + / −, or tap a number to type it
- **Swap** moves your number to the other side: 10 in → cm becomes 10 cm → in. On Pixels it trades width and height
- **Use in calculator** drops the converted value into your sum

Conversions are exact. **≈** means an inch fraction was rounded to the nearest 1/32".

**Design**
- Three color themes: Light, Gray (blueprint blue) and Dark
- Settings page (the gear) with keyboard shortcuts and acknowledgements
- Remembers your theme, units and memory bank on your device
- Opens with no signal — after one visit online, the app is saved on your device and updates itself when you're back in range
- One HTML page, a font and a small offline helper — no framework, no build step
- Responsive — full width on mobile, centered column on desktop

---

## Keyboard Shortcuts

### Anywhere
| Key | Action |
|-----|--------|
| `Shift + C` | Toggle between Calculator and Converter |
| `W` | Cycle themes: Light, Gray, Dark |
| `,` or `?` | Open or close Settings (`Esc` also closes it) |
| `Cmd/Ctrl + C` | Copy the result, or the side you used last |

### Calculator
| Key | Action |
|-----|--------|
| `0–9`, `.` | Number input |
| `=` or `+` | Plus |
| `-` | Minus |
| `X` or `*` | Multiply |
| `/` | Divide |
| `%` | Percent |
| `Enter` | Equals |
| `'` / `"` | Feet / inches |
| `U` | Add a unit; press again for the next one (IN, FT or CM, MM, M) |
| `[` / `]` | Fraction down / up 1/32" |
| `F` | Change how the result is shown |
| `A` | Make the result an area, when offered |
| `I` / `M` | Switch to Imperial / Metric |
| `R` | Recall the last result; press again for older ones |
| `Backspace` or `Delete` | Delete last digit |
| `C`, `Z` or `Esc` | Clear all (memory is kept) |

### Converter
| Key | Action |
|-----|--------|
| `←` / `→` | Previous / next converter |
| `↑` / `↓` | Turn the wheel you used last (`Shift` for bigger steps) |
| `L` / `R` | Type into the left / right side |
| `0–9`, `.` | Type into the side you used last |
| `'` / `"` | Feet / inches (Length) |
| `-` | Plus or minus (Temp) |
| `U` | Next unit for that side |
| `[` / `]` | PPI down / up (Pixels) |
| `S` | Swap sides, or width and height on Pixels |
| `Enter` | Finish typing; press again to use it in the calculator |
| `Backspace` | Delete last digit |
| `C`, `Z` or `Esc` | Zero both wheels |

---

## Add to iPhone Home Screen

One of the best ways to use Calc\*on is straight from your iPhone home screen. It eliminates the browser UI entirely — no address bar, no tabs — and just gives you the app full screen, exactly as it was designed to be used.

1. Open Calc\*on in **Safari** on your iPhone
2. Tap the **Share** button (the box with the arrow pointing up) at the bottom of the screen
3. Scroll down and tap **"Add to Home Screen"**
4. Give it a name and tap **Add**

It'll sit on your home screen like any other app. Great for quick lookups on the job.

Open it once from the home screen icon while you have signal. After that it works offline.

---

## Built with

- Vanilla JS — no framework
- [Geist](https://fonts.google.com/specimen/Geist), bundled in `fonts/` under the SIL Open Font License
- Service worker (`sw.js`) for offline use
- Scroll wheels drawn on canvas: a knurled metal drum with engraved marks, lit per pixel, with spin physics
- Settings gear from [Phosphor Icons](https://phosphoricons.com), under the MIT License (`icons/`)
- Vibration API for haptic feedback on supported devices (Android Chrome)

---

## License

This project is licensed under the [GNU General Public License v3.0](https://www.gnu.org/licenses/gpl-3.0.en.html).  
You are free to use, modify, and distribute this software under the same license terms.

---

## Author

Christopher Cunningham  
[github.com/christophcunningham](https://github.com/christophcunningham)
