# Day 091 - AI Regex Tester UI

A simple, powerful developer tool that leverages Artificial Intelligence to translate natural language into Javascript-compatible Regular Expressions, and provides live, real-time highlighting for testing.

## Features
- **Natural Language to Regex:** Just describe what you want to match in plain English.
- **Live Highlighting:** Test string matches are highlighted instantly in the browser.
- **Detailed Explanation:** The AI breaks down the generated Regex so you can learn how it works.
- **Premium Aesthetics:** Dark mode, glassmorphism, and responsive design.

## Setup
1. Clone this repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file and add your `OPENAI_API_KEY`:
   ```
   OPENAI_API_KEY=your_sk_key_here
   ```
4. Run `npm start` to launch the server on port 3000.
5. Open your browser to `http://localhost:3000`.

## Testing
Run `npm test` to execute the Jest test suite.

---

### White-Hat Educational Disclaimer
*This project is built for educational and productivity purposes as part of a 365-day AI project challenge. It is designed to assist developers in writing correct, secure Regular Expressions. The generated regex patterns should still be reviewed to prevent ReDoS (Regular Expression Denial of Service) vulnerabilities.*
