# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-10

### Added

- Viber bot integration: a send-only notification channel (`communication`, cloud): Gladys messages reach the user's Viber account (`contact_schema` receiver id).
- Scene action "Send a Viber message", "Test the connection" action and "Viber bot" dashboard widget.
- Documentation in English, French, German and Spanish, and a cover image.

### Removed

- The template's demonstration devices, weather driver, scene trigger, actions and widget.

[Unreleased]: https://github.com/gboulvin/gladys-viber/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-viber/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-viber/releases/tag/v1.1.0
