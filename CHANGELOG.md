# Changelog

All notable changes to `sunbrook-partner-sdk` are recorded in this file.

## [1.4.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v1.2.0...v1.4.0) (2024-09-05)

### Features

* Document exponential backoff and decorrelated jitter helper for v1.2.0 ([#30](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/30)) ([9e31ce9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ce909af1db8ffd3c8647e1419452f7ec62a6))
* Add workspace API Extractor runner and .api.md drift check CLI ([#36](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/36)) ([9e31b31](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b3153524c068e79d480065c60c095f66e7ee))
* Add pre-parse webhook payload byte-cap guard helper ([#47](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/47)) ([9e31576](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e315766aee01eda274ce699b60df8d24f42ba97))
* Add client-side burst RPM limiter and rate-limit header parser for webhooks ([#52](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/52)) ([9e31d74](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d7490b8515096f85d8a3721368c1a0a9561e))
* Add webhook payload-cap and burst-limiter test suites ([#53](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/53)) ([9e31222](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312224a13744ba0738da54f186f996ef19a6ca))
* Add Express raw-body webhook verification snippet and handler walkthrough ([#58](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/58)) ([9e31be0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31be03c7f309fb6a2953f335becba9e13045a0))
* feat(events): add resumable SSE stream client (v1.3.0) ([#66](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/66)) ([9e3102f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3102f2ddc143f4991688823bd6c9aa39d71127))

### Bug Fixes

* Add deterministic virtualClock helper for CI backoff and retry tests ([#54](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/54)) ([9e31900](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31900409bf42def9f81b901f92532997de648f))
* Add shared Zod primitives for ISO timestamps with offsets and opaque cursor tokens ([#68](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/68)) ([9e310a6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310a69fd32472f959c8d8b1f70a569392129bc))
* Discover all workspace packages in scripts/api-extractor and verify ordering ([#79](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/79)) ([9e31170](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311704379abd47157884507b9ef9483b193902))
* Fix trailing-delimiter and leading-whitespace edge cases in X12 ISA parser ([#80](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/80)) ([9e31bf0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31bf07b49da62397cc764b6afcfbd819f99964))

### Maintenance & Testing

* Add settlement batch webhook schema reference and validation tests ([#42](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/42)) ([9e31533](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31533850cd29464d9bd99a2415bfb73e3b7029))
* Document link-checker retry flags and rate-limited host exclusions in docs guide ([#43](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/43)) ([9e3155a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3155ac8e18a4a638dea8cb7decb6728ee6de2d))
* Add EDI-856 HL hierarchy guide and SOPI/SOTPI sample payloads ([#44](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/44)) ([9e31bf7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31bf7c0d6d259bbcfe5b708204ad1f52af73ac))
* Add public commerce-backend issue triage workflow and EDI-856 repro checklist ([#61](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/61)) ([9e31af2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31af2fc476284d84951818f7f1df134a421adf))

### Dependencies

* build(deps): bump pg from 8.12.0 to 8.13.3 ([#33](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/33)) ([9e31159](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31159bffcb6687bb00e42d8f3972d2af87492a))
* build(deps): bump fastify from 5.0.0 to 5.2.1 ([#39](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/39)) ([9e31b33](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b334b13f4a45ab77fb41d2906d2090da9cad))
* build(deps): bump undici from 6.19.8 to 6.21.1 ([#45](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/45)) ([9e312fe](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312fedbe347a17797e6eb28c4d3760fa2fcb42))
* build(deps): bump zod from 3.23.8 to 3.24.2 ([#49](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/49)) ([9e3152a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3152a8187ff68471a30e2e4f386d3ae3276a2e))
* build(deps-dev): bump vitest from 2.0.5 to 2.1.8 ([#56](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/56)) ([9e31836](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31836ba3f5294ef5606097cb9cb079d12d0b1a))
* ci(deps): bump actions/setup-node from 4.0.4 to 4.2.0 ([#59](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/59)) ([9e31673](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31673edebd965b486c44bce6459466465a2944))
* build(deps): bump ioredis from 5.4.1 to 5.5.0 ([#62](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/62)) ([9e31203](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31203a3a994d185115e7aab20b7cdf226f4685))
* build(deps): bump pino from 9.6.0 to 9.6.1 ([#67](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/67)) ([9e316d5](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e316d50b7b1888bd5a4080069ba2d56b48a2c98))
* build(deps-dev): bump tsup from 8.3.6 to 8.3.7 ([#70](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/70)) ([9e31085](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310853783fb354cd966810a603cc7216a37b6f))
* build(deps-dev): bump typescript from 5.7.3 to 5.7.4 ([#72](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/72)) ([9e310be](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310beb244f8771b058b0d3d43eb97733aef2da))
* ci(deps): bump actions/checkout from 4.2.2 to 4.2.3 ([#77](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/77)) ([9e312a4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312a43bed69838e107629b2375d76fd8ddd38b))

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
