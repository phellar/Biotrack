# BIOTrack

BIOTrack is a biometric attendance system for tracking employee attendance with fingerprint scanners. It is a React dashboard that talks to DigitalPersona fingerprint readers through the DigitalPersona WebSDK.

> **Status:** early development. The dashboard and fingerprint test page work. The Employees and Attendance pages are placeholders, and Reports and Settings are in the sidebar but have no pages yet. Dashboard figures come from mock data in `src/data/MockData.js`.

## Features

- **Dashboard:** attendance stats and a recent-attendance table.
- **Fingerprint test** (`/fingerprint-test`): lists connected readers, starts and stops capture, shows the captured fingerprint image and sample quality, and keeps an event log.
- **Employees** and **Attendance:** planned.

## Tech stack

- React 19 and React Router 7
- Vite 8
- Tailwind CSS 4
- React Icons
- DigitalPersona WebSDK (`@digitalpersona/websdk`, `@digitalpersona/fingerprint`)

## Requirements

- Node.js 20 or later, and npm
- To capture fingerprints: Windows with a DigitalPersona (HID U.are.U) reader and the **DigitalPersona Lite Client** installed and running. The browser SDK talks to the reader through that client.

## Getting started

```bash
git clone https://github.com/phellar/Biotrack.git
cd Biotrack
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

To check that a scanner works, plug it in, open `/fingerprint-test`, choose the reader and start capture.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Starts the dev server                |
| `npm run build`   | Builds for production into `dist/`   |
| `npm run preview` | Serves the production build locally  |
| `npm run lint`    | Runs ESLint                          |

## Project structure

```
public/
  vendor/            DigitalPersona browser SDK scripts, loaded from index.html
src/
  Components/        Header, Sidebar, StatCard, AttendanceTable, DashboardWelcome
  Layouts/           DashboardLayout (sidebar + header around each page)
  Pages/             Dashboard, Employee, Attendance, FingerprintTest
  data/MockData.js   Sample stats and attendance rows
  App.jsx            Routes
  main.jsx           Entry point
```

## License

Apache License 2.0. See [LICENSE](LICENSE).
