# Standby — Minimal Fullscreen Clock

A minimal black fullscreen clock inspired by the reference image: two large dark digital panels, bright white digits, a thin center split, and subtle blue accents.

## Run
1. Extract the ZIP.
2. Open `standby_focus_clock/index.html` in Chrome or Edge.
3. Press `⛶` for fullscreen.
4. Click `Focus` to open the timer and daily task list.
5. Click `▦` to open the calendar.
6. Click `⌁` to hide controls for a clean, clock-only screen. Press `Esc` to restore controls.

## Included
- Live 12-hour clock with AM/PM, seconds, weekday, full date and local timezone
- Fullscreen and minimal clock-only mode
- Focus timer: 25 / 45 / 60 minute sessions and 5-minute break
- Pause, reset, completed-session counter and optional auto-break
- Daily task list saved in browser local storage
- Calendar with month navigation and selected day
- Ambient noise toggle and screen-awake request (browser/device support required)

## Notes
- Tailwind CSS is included via CDN, but the minimalist clock styling is in `style.css`. Internet is needed to load the CDN/fonts.
- Browser Screen Wake Lock support varies. Windows sleep settings may still turn off the display.
- Tasks and preferences remain on this browser via local storage; there is no backend.
