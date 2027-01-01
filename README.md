# AI Regex Tester UI: Natural Language to JavaScript Regex

A small developer tool that turns a plain English description into a JavaScript regular expression, explains the pattern, and highlights matches in sample text as you type.

![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D18-green.svg)
![Release](https://img.shields.io/badge/release-v0.1.0-orange.svg)

![Screenshot](docs/screenshot.png)

Screenshot of the real interface in `src/public/index.html`, rendered locally.

## Features

- Natural language to regex through the OpenAI API, returning a pattern and a plain English explanation.
- Live match highlighting in the browser using vanilla JavaScript, with no frontend framework. Test text is HTML-escaped before highlighting, so markup pasted into the tester cannot inject elements into the page.
- Express backend with a single `POST /api/generate-regex` endpoint.
- Clear API errors when the prompt is missing or the OpenAI key is not configured.
- Dark, responsive interface served as static files from `src/public`.

## Installation

Requires Node.js 18 or newer and an OpenAI API key.

```bash
git clone https://github.com/muhammadrauf786/AI-Regex-Tester-UI.git
cd AI-Regex-Tester-UI
npm install
```

Create a `.env` file in the project root:

```text
OPENAI_API_KEY=your_key_here
PORT=3000
```

## Usage

```bash
npm start
```

Open `http://localhost:3000`, describe the pattern you want, for example "match all valid email addresses", then paste sample text to see matches highlighted.

API example:

```bash
curl -X POST http://localhost:3000/api/generate-regex \
  -H "Content-Type: application/json" \
  -d '{"prompt":"match a date in YYYY-MM-DD format"}'
```

The response is JSON with `regex` and `explanation` fields.

## Configuration

| Variable | Required | Purpose |
|---|---|---|
| `OPENAI_API_KEY` | Yes, for generation | OpenAI API access. Never commit a real key. |
| `PORT` | No | Server port, defaults to 3000. |

## Testing

```bash
npm test
```

The Jest suite in `tests/test.js` checks the missing prompt error and static file serving. `supertest` is listed as a dev dependency, so `npm ci && npm test` works on a fresh clone. Checked 28 December 2026, 2 passed.

## Limitations

- Generated patterns must be reviewed before production use. A poorly formed pattern can cause catastrophic backtracking (ReDoS) and freeze a browser tab.
- Generation depends on the OpenAI API and the model configured in `src/index.js`.
- This is a learning and productivity tool, not a hosted service. There is no live demo deployment.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).

Maintained by Muhammad Rauf.

## Article

Read the full introduction: [AI Regex Generator and Tester](https://muhammadrauf.com/ai-regex-generator-tester/)
