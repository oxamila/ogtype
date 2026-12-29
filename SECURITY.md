# Security Policy

## Supported versions

`ogtype` is pre-1.0. Security fixes are made on the latest release on `main`.

## Reporting a vulnerability

Please do **not** open a public issue for a security problem.

Use GitHub's private vulnerability reporting:

1. Open the repository's **Security** tab.
2. Click **Report a vulnerability**.
3. Include the affected version, steps to reproduce, impact, and any suggested fix.

This keeps the report private until a fix is available. Do not include personal data, npm tokens, or other secrets in reports, logs, or screenshots.

## Scope

In scope:

- The Blood application (`main.blood`, `engine.blood`, `texts.blood`) and its tests.
- The npm launcher (`bin/ogtype.js`) and release scripts.
- GitHub Actions workflows and repository configuration.

Out of scope:

- Vulnerabilities in the Blood compiler or standard library themselves. Report those to [anomalyco/blood](https://github.com/anomalyco/blood/security).
- Vulnerabilities in the terminal emulator or operating system.
- Denial of service caused by extremely large terminal dimensions or malformed terminal input from a trusted local user.

## Repository security practices

- `main` is protected: force pushes and deletions are blocked, pull requests and code-owner review are required for contributors, and only the maintainer can merge.
- GitHub Actions run with read-only default permissions; the release job requests only the permissions it needs (`id-token: write` for npm provenance).
- No npm runtime dependencies are bundled.
- Secrets such as `NPM_TOKEN` live only in GitHub Actions secrets and are never committed.
- Dependency updates for GitHub Actions are grouped through Dependabot.
- Release publishing uses `npm publish --provenance` from GitHub Actions.
- The `NPM_TOKEN` secret must be a classic npm Automation token or a granular token with publish access and 2FA bypass enabled; npm rejects CI publishes from tokens that require interactive 2FA.

## What `ogtype` does not collect

`ogtype` is a local terminal program. It does not include telemetry, analytics, network calls, accounts, or updaters. Arrow keys and typed text stay in memory for the current session and are not written to disk.
