# Changelog

All notable changes to this project are documented here.

## [Unreleased]

### Fixed

- Test text is now HTML-escaped before it reaches the highlight backdrop, so markup typed into the tester (for example an `img` tag with an `onerror` attribute) is shown as plain text instead of being injected into the page. Matches are still highlighted, and zero-width patterns no longer risk a stuck highlight loop.

## [0.1.0] - 2026-12-27

Initial public release, published on 2026-12-27.

Repository history, stated honestly:

- Repository created on GitHub: 2026-08-01.
- Earliest commit committer date in this repository: 2022-04-15, commit b076988, "Setup Node.js Express server for Regex API". This date predates the GitHub repository creation date and is recorded here as it appears in the commit history, not as the release date.

### Added

- Express server with `POST /api/generate-regex` endpoint.
- Vanilla JavaScript frontend with live match highlighting.
- OpenAI powered regex generation with a plain English explanation.
- Professional README, contributing guide, and community templates.
