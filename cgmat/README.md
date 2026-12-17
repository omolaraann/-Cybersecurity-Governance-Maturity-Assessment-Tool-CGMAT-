# CGMAT: Cybersecurity Governance Maturity Assessment Tool

CGMAT is a web-based self-assessment tool for Nigerian banks. Users answer questions across ten security modules, and the tool scores each one, calculates an overall compliance percentage, and lists the gaps to close. Each module is referenced to the Central Bank of Nigeria (CBN) Risk-Based Cybersecurity Framework (2024) and ISO/IEC 27001:2022.

## Features

- Guided assessment across ten modules
- Automatic module scores and an overall score, measured against a 95% target
- Gap analysis with recommended actions, each showing its CBN and ISO/IEC 27001 reference
- Dashboard with radar, donut, bar and pie charts
- Report export to PDF through the browser's print dialog
- Runs entirely in the browser: answers are not sent to a server or saved, and are cleared when the page is refreshed

## Assessment modules

1. Red Teaming & Testing Cadence
2. Network Security
3. Vulnerability Management
4. Threat Intelligence
5. API Security
6. Patch Management
7. Endpoint Antivirus Coverage
8. Cloud Security
9. Security Reporting Cadence
10. Identity & Access Hygiene

## Scoring

Each module is scored from 0 to 100% against its targets. The overall score is the average of the ten modules, equally weighted.

| Overall score | Rating |
| --- | --- |
| Below 50% | Critical - Immediate Action Required |
| 50% to below 70% | Weak - Significant Gaps |
| 70% to below 85% | Developing - Partial Compliance |
| 85% to below 95% | Approaching Target - Minor Gaps |
| 95% and above | Compliant - Meets CBN / ISO Target |

## Run it locally

Requires [Node.js](https://nodejs.org/) 22.13 or later (LTS recommended).

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in a browser.

To create a production build in the `dist` folder, run `npm run build`.

## Built with

React, Vite and Recharts.

## Disclaimer

CGMAT is an academic research prototype. It is not affiliated with, endorsed by or certified by the Central Bank of Nigeria or ISO. Its results are indicative and do not replace a formal audit, certification or regulatory assessment.

## Author

K. Omolara Animashawun, M.Sc. Information Technology (Cybersecurity), Miva Open University
