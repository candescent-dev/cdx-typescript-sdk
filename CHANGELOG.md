# Changelog

All notable changes to the Candescent Digital Insight TypeScript SDK will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2026-12-03

_Updated for auto-generated SDK sync on 2026-11-25._

### Version alignment

| Package | Version |
|---------|---------|
| TypeScript SDK (`@cdx-forge/di-typescript-sdk`) | **1.3.0** |
| OpenAPI spec (`openapi/candescent-di-api.yaml`) | **1.11.1** |

### Changed

- Regenerated TypeScript SDK for OpenAPI spec v1.8.0 → v1.11.1.
- Bumped TypeScript SDK version **1.2.0** → **1.3.0**.
- Operations: **+7** / **-7**
- API tags: **+0** / **-0**

### Added API operations

- `createUserListJobV1`
- `getEStatementAccountPreferencesV1`
- `getEStatementsAccountsReportV1`
- `getUserListJobV1`
- `updateEStatementAccountPreferencesV1`
- `updateEStatementUserPreferencesV1`
- `uploadExperienceGroupParticipantsV3`

### Removed API operations

- `createUserListV1`
- `getDisclosuresByAccountId`
- `getEstatementsReport`
- `getUserListStatusV1`
- `updateStatementDeliveryPreference`
- `updateUserEStatementPreferencesV2`
- `uploadUserListFileV3`

---

## [1.2.0] - 2026-08-11

_Updated for auto-generated SDK sync on 2026-07-21._

### Version alignment

| Package | Version |
|---------|---------|
| TypeScript SDK (`@cdx-forge/di-typescript-sdk`) | **1.2.0** |
| OpenAPI spec (`openapi/candescent-di-api.yaml`) | **1.8.0** |

### Changed
- Regenerated TypeScript SDK for OpenAPI spec v1.6.0 → v1.8.0.
- Operations: **+17** / **-8**
- API tags: **+4** / **-3**

### Added API tags

- `MX Platform`
- `Real Time`
- `Reporting`
- `SSO`

### Removed API tags

- `Data`
- `Users`
- `Widgets`

### Added API operations

- `createAccessTokenV1`
- `createAccessTokenV2`
- `deleteMxPlatformProxyV1`
- `deleteMxRealTimeProxyV1`
- `deleteMxSsoProxyV1`
- `generateAuthorizationCodeV1`
- `getInstitutionUserV2`
- `getMXReportingProxyV1`
- `getMxPlatformProxyV1`
- `getMxRealTimeProxyV1`
- `getMxSsoProxyV1`
- `postMxPlatformProxyV1`
- `postMxRealTimeProxyV1`
- `postMxSsoProxyV1`
- `putMxPlatformProxyV1`
- `putMxRealTimeProxyV1`
- `revokeAccessTokenV2`

### Removed API operations

- `createLegacyTokenV1`
- `createTokenV1`
- `downloadTransactionLogsV1`
- `getAuthorizationCodeV1`
- `getMxUserV1`
- `getMxWidgetUrlV1`
- `listMxUsersV1`
- `revokeTokenV1`

---

## [1.0.0] - 2026-06-17

### Version alignment

| Package | Version |
|---------|---------|
| TypeScript SDK (`@cdx-forge/di-typescript-sdk`) | **1.0.0** |
| OpenAPI spec ([`candescent-dev/openapi`](https://github.com/candescent-dev/openapi/tree/v1.6.0)) | **1.6.0** |

### Added
- Initial release of the TypeScript SDK (`@cdx-forge/di-typescript-sdk`)
- 99 API operations across 12 service areas
- Dual V1/V2 OAuth token routing with automatic token caching and refresh
- XML-to-JSON transparent response conversion
- Per-status typed error hierarchy (`AuthenticationError`, `NotFoundError`, `RateLimitError`, etc.)
- Automatic retry with exponential backoff on 408, 429, 500, 502, 503, 504
- `PageIterator` async-iterable pagination helper (supports all 4 API pagination patterns)
- Parameter validation with mutual exclusivity checks (`hostUserId` vs `loginId`)
- Operation registry for structured API metadata
- `CandescentClient.fromEnv()` — zero-config setup from environment variables
- Standalone `operations.ts` functions for serverless / Lambda deployments
- 21 runnable examples covering all operations
- `.env.example` credentials template
- `npm-publish.yaml` — publishes to npm when a version tag is pushed
- `sync-public-repo.yaml` — mirrors built SDK to public distribution repository

### Fixed
- Null-safety on subscriptions API array parsing
- `Retry-After` HTTP-date header parsing falls back to exponential backoff instead of `NaN` delay
- `institutionId` and `baseUrl` access in `PasswordGrantProvider` subclass (`protected` visibility)
- `409 Conflict` removed from auto-retry list (not a transient error)
- Content-type header correctly set to `application/json` after XML-to-JSON conversion

---
