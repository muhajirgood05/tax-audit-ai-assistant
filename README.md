# 🇮🇩 Tax Audit AI Assistant

AI-powered assistant for Indonesian government tax auditors. Built with Vue.js and Xiaomi MiMo API.

## Features

- 📄 **Clerical Automation** — Auto-draft audit letters, summarize documents, classify files
- 📊 **Data Analysis** — Detect anomalies in taxpayer financial data (CSV/Excel)
- 📈 **Visual Reports** — Generate charts and dashboards from audit data
- 🔒 **AI Safety** — Input sanitization, audit logging, role-based access

## Tech Stack

- **Frontend:** Vue 3 + Vite + Chart.js + SheetJS (xlsx)
- **AI Backend:** Xiaomi MiMo API (OpenAI-compatible)
- **Language:** JavaScript/TypeScript

## Quick Start

```bash
cd tax-audit-ai-assistant
npm install
npm run dev
```

Set your MiMo API key in `.env`:
```
VITE_MIMO_API_KEY=your-api-key-here
VITE_MIMO_BASE_URL=https://api.xiaomimimo.com/v1
```

## Project Structure

```
tax-audit-ai-assistant/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── FileUpload.vue        # CSV/Excel upload
│   │   ├── DataTable.vue         # Display parsed data
│   │   ├── ChartDashboard.vue    # Visual reports
│   │   ├── AiChat.vue            # Chat with AI assistant
│   │   └── AuditSummary.vue      # AI-generated summaries
│   ├── services/
│   │   ├── mimo.js               # MiMo API client
│   │   └── parser.js             # Excel/CSV parser
│   ├── views/
│   │   ├── HomeView.vue
│   │   ├── AnalysisView.vue
│   │   └── ReportView.vue
│   ├── App.vue
│   ├── main.js
│   └── router.js
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Screenshots

_Coming soon_

## Author

**Ahmad Muhajir** — Tax Auditor (PNS) | S1 Accounting & Information Systems | S2 Candidate IT/AI Stockholm University

- GitHub: [@muhajirgood05](https://github.com/muhajirgood05)
- LinkedIn: [ahmad-muhajir-a64506221](https://www.linkedin.com/in/ahmad-muhajir-a64506221/)

## License

MIT
