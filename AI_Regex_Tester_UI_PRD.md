# Product Requirements Document (PRD)

**Project Title:** Day 091 - AI Regex Tester UI
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Web Developers, Students.

## 1. Executive Summary & Objective
Regex is notoriously difficult to write and test. The "AI Regex Tester UI" is a simple Vanilla JS frontend where the user types plain English (e.g., "Match all valid email addresses"), the backend uses an LLM to generate the Regex, and the frontend instantly highlights matching text in a sample textbox using JavaScript.

## 2. Core Features & Capabilities
- **NL to Regex:** Converts natural language to strict JavaScript regex syntax (`/pattern/flags`).
- **Live Highlighting:** As the user types sample text, matching strings are highlighted in real-time (like Regex101).
- **Explanation Panel:** The AI breaks down the generated Regex, explaining what `(?=.*)` or `[a-z]` means in human terms.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js (Express backend).
- **Paradigm:** REST API fetching.
- **Dependencies (Backend):** `express`, `openai`, `dotenv`.
- **Dependencies (Frontend):** None (Vanilla DOM manipulation).

### 3.1 Required Directory Structure
```text
Day_091_AI_Regex_Tester_UI/
├── Day_091_AI_Regex_Tester_UI_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer Tool" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Node.js Express server for Regex API`.
  - **Commit 2:** Message: `Create Vanilla JS frontend for live highlighting`.
  - **Commit 3:** Message: `Integrate LLM prompt for Regex generation and explanation`.

## 5. Security & Edge Cases
- **ReDoS Vulnerability:** The generated regex will be executed in the user's browser. While the browser sandbox protects the server, a bad regex could freeze the user's tab. The UI should have a warning about catastrophic backtracking if the regex contains overlapping nested quantifiers.
