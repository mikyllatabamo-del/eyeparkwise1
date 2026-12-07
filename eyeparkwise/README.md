# EyeParkWise - Thesis 2026

AI-powered illegal parking detection and monitoring system for San Diego Street, Sampaloc, Manila.

## Folder structure

```
EYEPARKWISE - THESIS 2026/
├── index.html                      Login page (entry point)
├── EYEPARKWISE_DESIGN_SYSTEM.md    Canonical visual spec - read before building any page
├── README.md
├── pages/                          One HTML file per app page
│   ├── dashboard.html
│   ├── violation-log.html
│   └── system-settings.html
├── assets/
│   └── eyeparkwise-logo.svg         Universal brand mark and favicon
├── css/
│   ├── shared.css                  Tokens, surfaces, sidebar, buttons, status (load first on app pages)
│   ├── login.css                   Login page only
│   ├── dashboard.css               Dashboard and shared incident table styles
│   ├── violation-log.css           Violation Log page only
│   └── system-settings.css         System Settings page only
├── js/
│   ├── login.js                    Login page + demo login
│   ├── dashboard.js                Dashboard page + CONFIG / demo data
│   ├── violation-log.js             Violation Log page + demo filters/evidence viewer
│   └── system-settings.js           Local demo settings and configuration controls
└── assets/
    ├── images/
    └── icons/
```

## Adding a new page (e.g. Live Monitor)

1. `pages/live-monitor.html`: link `../css/shared.css`, then `../css/live-monitor.css`; script `../js/live-monitor.js`.
2. `css/live-monitor.css` and `js/live-monitor.js` hold only that page's styles/behavior.
3. In `js/dashboard.js`, set `CONFIG.routes.liveMonitor = 'live-monitor.html'` to enable the sidebar link.

System Settings changes are stored in browser local storage for the current demo only. Camera tests and enforcement actions require a connected backend.

## Running

Open `index.html` in a browser (or use VS Code Live Server). Login is a demo flow: any valid email and a password of 6+ characters.
