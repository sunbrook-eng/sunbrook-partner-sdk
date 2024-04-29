# Changelog

All notable changes to `sunbrook-partner-sdk` are recorded in this file.

## [1.2.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v1.1.0...v1.2.0) (2024-04-29)

### Features

* Add webhook retry-header test suite and sample delivery harness ([#17](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/17)) ([9e317ac](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317ac306297ae59d7619e396edc872cc9e4dd9))
* Add edi-kit X12 850 and 856 getting-started guide and runnable snippet ([#22](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/22)) ([9e314c7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e314c7a9fe39e0d140954de45aaa7fc9e2970a6))
* feat(core): add exponential backoff and decorrelated jitter retry helper ([#27](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/27)) ([9e31e29](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e291826b0f38040375329d6285940d581b6d))

### Bug Fixes

* Wire AbortSignal.timeout into SunbrookHttpClient and map AbortError to SunbrookTimeoutError ([#15](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/15)) ([9e3111d](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3111d31a508afe866de46ae8e616647fbbd51f))

### Maintenance & Testing

* Document local webhook delivery-id deduplication and retention patterns ([#26](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/26)) ([9e31e70](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e70f8bc66f1a0a8c0f0de1464f41fc42cc4c))

### Dependencies

* ci(deps): bump actions/checkout from 4.1.7 to 4.2.2 ([#16](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/16)) ([9e31acf](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31acfccd2910ba528c55eb4ab5f208a20a5136))
* build(deps): bump yaml from 2.5.1 to 2.7.0 ([#20](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/20)) ([9e31278](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31278b90693ce7f80e52f2fadb28d68f55e766))
* build(deps-dev): bump eslint from 9.12.0 to 9.19.0 ([#24](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/24)) ([9e31a9e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a9ead2f6d3ca333a4947002cd5951f976ee5))
* build(deps): bump jose from 5.8.0 to 5.9.6 ([#28](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/28)) ([9e31678](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31678085e36b9bebae010dd62c5d032d5b8af8))

## [1.1.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v1.0.0...v1.1.0) (2024-03-14)

### Features

* feat(core): add SunbrookError base class and HTTP/validation error subclasses ([#4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/4)) ([9e31ffd](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ffd79cad86bc59764b04b5f98d0ede80abb5))
* feat(edi-kit): add core X12 ISA/GS/ST envelope tokenizer and 850/856 parsers ([#11](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/11)) ([9e31ec9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ec92b5dc2bfdf254ebfe4d5bc7d10a1c9ce7))

### Bug Fixes

* Normalize webhook header lookup casing across Node and Fetch ([#7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/7)) ([9e31fc7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31fc7c023702a22d96f855eca659a1a132ebaf))

### Dependencies

* build(deps): bump pino from 9.3.2 to 9.6.0 ([#5](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/5)) ([9e31711](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31711b42862035157724ce0e186b567c060d29))
* build(deps-dev): bump tsup from 8.2.4 to 8.3.6 ([#8](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/8)) ([9e31303](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313034140daa80ab3d9c2e6d7b9ac3c09193c6))
* build(deps-dev): bump typescript from 5.5.4 to 5.7.3 ([#12](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/12)) ([9e31d90](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d90a920ec5e63b8de8b4e24477a2728de64b))

## [1.0.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v0.9.0...v1.0.0) (2024-02-01)

### Maintenance

* Routine dependency and packaging synchronization.
