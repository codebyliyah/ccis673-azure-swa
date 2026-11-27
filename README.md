# Cloud OS Static Web App (CCIS-673 Assignment 6.1)

## Purpose
This three-page static website demonstrates deploying a site to **Azure Static Web Apps (Free plan)** via GitHub Actions and compares cloud-managed hosting (PaaS) against running a local web server on a personal operating system. All content uses synthetic/public lab data.

## Folder Layout
```text
ccis673-azure-swa/
├── README.md
├── staticwebapp.config.json
├── index.html          # Page 1: Project Introduction & interactive filter
├── progress.html       # Page 2: Project / Assignment Progress
├── architecture.html   # Page 3: Cloud OS Architecture & Security Notes
├── 404.html            # Custom Not Found page
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Local Test Steps
1. Open a terminal in the `ccis673-azure-swa/` folder.
2. Start a local static server:
   ```bash
   python3 -m http.server 8000
   ```
3. Visit `http://localhost:8000` in your browser and verify:
   - Navigation links between **Overview**, **Progress**, and **Cloud OS Architecture**.
   - The interactive category filter buttons on `index.html`.
   - `http://localhost:8000/404.html` renders the custom Not Found page.
