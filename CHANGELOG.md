# Changelog

All notable changes to `sunbrook-partner-sdk` are recorded in this file.

## [2.4.2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.4.1...v2.4.2) (2026-05-07)

### Features

* Add Vitest mock webhook signer snippet and partner testing guide ([#422](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/422)) ([9e31fd2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31fd2c07955f4fc3f55a96ffeecce2163af98c))
* Unwrap nested invalid_union errors in SunbrookValidationError ([#429](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/429)) ([9e31c90](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c90755fb623d5ec536b0778ebdb3086369e4))
* Add HTTP 503 reconnect-floor and storm-spread tests ([#443](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/443)) ([9e31ff9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ff9719a50f82f823f2b93b0ee1a44e41fa32))
* Add encrypted PKCS#8 client-certificate tests, PEM whitespace edge cases, and key management guide ([#454](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/454)) ([9e31ea9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ea97bf88193851c84807e7e97f8a4d253843))
* Add Express and Fastify raw-body HMAC-SHA512 webhook examples and triage guide ([#467](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/467)) ([9e311ab](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311abd8e64ebc628f88b4e79aff7811cab05dd))

### Bug Fixes

* Respect custom UNA release character across EDIFACT segment, element, and component splitting ([#419](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/419)) ([9e3173f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3173f8d8fbab7e4c1b93349f1b8614e94fce75))
* Preserve indexed field paths and cap redacted summary messages in SunbrookValidationError ([#423](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/423)) ([9e31000](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310008972a0365804b251b08500feb46180be1))
* Enforce minimum jittered backoff floor on events HTTP 503 reconnects ([#437](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/437)) ([9e31304](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31304365e92df6ccb507dd257f1e8044c99c2b))
* Support encrypted PKCS#8 PEM keys, Buffer passphrases, and clean decrypt errors in partner-mtls ([#446](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/446)) ([9e3173d](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3173df278fa99f4c243a290229db08c3b74705))
* Scope fresh AbortController per case in events replay suites ([#458](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/458)) ([9e31b05](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b05a443d303f6b6691f7121ddda211075ba8))
* Verify dist/index.d.ts outputs before invoking API Extractor in CI ([#471](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/471)) ([9e31d49](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d49dc6d09b750f9ce00694ffb3e98464032c))
* Fix UTF-8 multi-byte character truncation in webhook payload preview logs (v2.4.2) ([#474](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/474)) ([9e314e3](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e314e3c35c4a918db06f132255217d9612546b8))

### Maintenance & Testing

* Add EDI-856 ISA16 composite sample interchanges and GS1 GTIN/SSCC barcode guide ([#414](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/414)) ([9e312be](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312be96d14f286c1323809e03fe99dd04e0ee2))
* Normalize POSIX paths in EDI-856 sample verifier script and manifest ([#434](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/434)) ([9e31e58](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e5865c5e2593ccdc10f7c49bc4971a93d75c))
* Inject explicit clockFn into vitestMockSigner snippet and freeze Vitest system time ([#444](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/444)) ([9e31e6c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e6c88f864298fc5ec3cc558e5dfff0580d75))

### Dependencies

* build(deps): bump zod from 3.24.5 to 3.24.6 ([#407](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/407)) ([9e31074](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310742bf20c1eed4a04f1c08820d51e9eeafcc))
* build(deps-dev): bump vitest from 2.1.11 to 2.1.12 ([#420](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/420)) ([9e31cc5](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31cc5ebfdcefa0c2e9500e4d88a3e434ebc5fa))
* ci(deps): bump actions/setup-node from 4.2.3 to 4.2.4 ([#430](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/430)) ([9e31c1f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c1f88b3c8440cc692fc0dc5135ece5ace87f))
* build(deps): bump ioredis from 5.5.3 to 5.5.4 ([#442](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/442)) ([9e319f1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e319f1b8dcae6bb56c34cd1d7b26afd77067e3d))
* build(deps): bump fastify from 5.3.5 to 5.3.6 ([#449](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/449)) ([9e317d6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317d6ce79ae7fec7719928263775ef585c7acc))
* build(deps): bump undici from 7.3.3 to 7.3.4 ([#459](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/459)) ([9e31c15](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c1506cf464fafd1fdc4889d20ba57c07661f))

## [2.4.1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.4.0...v2.4.1) (2026-02-28)

### Features

* Add EventBatcher flush-window and 1 MB batch-cap tests ([#399](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/399)) ([9e317be](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317bef5ad20897f52cadbad4ff5e597c76b0f7))

### Bug Fixes

* Clear flush timer and wake immediately on AbortSignal in EventBatcher ([#394](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/394)) ([9e3166b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3166ba8c75cad0cbae11903a90e7931ac79094))
* Rewrite EDIFACT release-character scanner as single-pass state machine ([#395](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/395)) ([9e31c44](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c44674798b40648473f5aa5474455bd25adc))
* Propagate ISA16 sub-element separator through X12 856 composite parser ([#404](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/404)) ([9e311fe](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311fe08fd167631141f3069173a9a99d024cc8))
* Normalize .api.md output in scripts/api-extractor to stop drift noise ([#405](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/405)) ([9e31357](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313578a8749c9e04f9e10c0e9c90c0136a2908))

### Dependencies

* build(deps): bump undici from 7.3.2 to 7.3.3 ([#393](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/393)) ([9e317f4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317f40dfa5bdbbd2293ebdf8d2ee52ad70c4d2))

## [2.4.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.3.1...v2.4.0) (2026-02-05)

### Features

* Add status-code retention diagnostics and failed-delivery summary tests ([#333](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/333)) ([9e31ed9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ed91c425b378720f87075142c3644f5a3ea8))
* Add HTTP CONNECT proxy SNI and URL redaction tests for partner-mtls ([#336](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/336)) ([9e317e1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317e184d3ff79e3b1947f072d9e646afb09dc0))
* Add padShortCodes option for GTIN-8, UPC-A, and EAN-13 in parseGtin14() ([#337](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/337)) ([9e315a2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e315a28ca48518a0a039f74affccd3a3df5bd47))
* Add WebCrypto SubtleCrypto HMAC-SHA256 verification adapter for Cloudflare Workers and Edge runtimes ([#349](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/349)) ([9e313df](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313df8fa73285522df551ab186a0ee71c04a34))
* Add SubtleCrypto HMAC-SHA512 webhook verifier and Edge runtime tests ([#358](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/358)) ([9e311bd](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311bd82abe19b0ee7f737b84da1d216db5c4de))
* feat(core): add AsyncBatchResult and batched async iterable helper for v2.4.0 ([#378](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/378)) ([9e31d5c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d5c8fd410e56e425c4c97db858b5b88bf1aa))
* Add dual-secret HMAC-SHA512/SHA256 webhook middleware, header canonicalizer, and key-rollover tests ([#379](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/379)) ([9e319dc](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e319dce6d1b93b46b23a2818777f06d1217ce83))
* Add EventBatcher streaming iterator in events (v2.4.0) ([#380](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/380)) ([9e310e5](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310e53ac7775bb2c1398db1e4ee0bf07775a36))

### Bug Fixes

* Isolate undici MockAgent per test file in packages/core ([#335](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/335)) ([9e31b82](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b82eab24144a5f082f081fc7b6bae25237d9))
* Bound test buffer allocation in webhook retention stress suite ([#357](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/357)) ([9e313a6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313a6fc68b111084394a33d7b2b913caeffaf5))
* Run Edge WebCrypto CI smoke check in isolated node:vm context ([#359](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/359)) ([9e310df](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310df3a92bce3e4bf7b633e106575d82885159))
* Slice Uint8Array views with non-zero byteOffset in WebCrypto verifier ([#371](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/371)) ([9e31c2b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c2b2f4bffc75508b396097277d5dd1236b45))
* Slice non-zero byteOffset Uint8Array in WebCrypto HMAC-SHA512 ([#382](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/382)) ([9e3128e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3128e2c6b941f157e2afdb04c14c7b8b8b5c89))

### Maintenance & Testing

* Add Cloudflare Workers WebCrypto webhook verification snippet and Edge guide (v2.3.2) ([#356](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/356)) ([9e315b6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e315b63185ec3ab3b393d57f4b008afff89a07c))
* Add settlement webhook replay tests and partner reconciliation reference ([#374](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/374)) ([9e31174](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3117456814624c122c9101f72a561fa411751d))

### Dependencies

* build(deps-dev): bump typescript from 5.7.6 to 5.7.7 ([#341](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/341)) ([9e310b6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e310b6c62912279a748dded52d8cee69105cac9))
* ci(deps): bump actions/checkout from 4.2.5 to 4.2.6 ([#351](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/351)) ([9e31d27](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d276a6c43fb4deb8b14d0bebde4c8611499b))
* build(deps): bump yaml from 2.7.3 to 2.7.4 ([#360](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/360)) ([9e31d43](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d43fffed6fbb8b1abce13cad73cb8f73ffc2))
* build(deps-dev): bump eslint from 9.19.3 to 9.19.4 ([#361](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/361)) ([9e312cd](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312cd17df0caf7e76efe42e2dd233d59d6c004))
* build(deps): bump jose from 5.9.9 to 5.9.10 ([#364](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/364)) ([9e31a3e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a3e03f0cbc64bd94d3e03acb8475c787c428))
* build(deps): bump pg from 8.13.6 to 8.13.7 ([#375](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/375)) ([9e31d7d](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d7dd847f68b726ca598581c9cd56b53fffab))
* build(deps): bump fastify from 5.3.4 to 5.3.5 ([#381](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/381)) ([9e31c08](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c08e673b0375a92282558f479459fd99ae67))

## [2.3.1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.3.0...v2.3.1) (2025-11-19)

### Features

* Add HMAC-SHA512 and HMAC-SHA256 webhook verifier example app ([#312](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/312)) ([9e318bb](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e318bbc1bb54b1b51b18855eebc7973fb62d1ed))
* Add GTIN-14 Mod-10 check-digit validator and GS1-128 AI 01 helper ([#313](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/313)) ([9e3127b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3127b39f36e9e0cf908bd820ae298dcf7e668a))
* Add client-certificate mTLS verification matrix and SAN/EKU test suite ([#314](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/314)) ([9e31be3](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31be3b33d2c8eb7e822b0f86ad9bae1fa00c0c))

### Bug Fixes

* Cancel backoff timer and detach AbortSignal listener cleanly in sleepWithBackoff() ([#307](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/307)) ([9e313da](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313da4fb5586cde60fe6942a74aba18bc6915f))
* Parse X12 810 TDS implied-decimal totals with exact integer minor-unit math ([#319](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/319)) ([9e3170d](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3170d53201c4146dcab73d2beee30456085025))
* Guard HMAC-SHA512 digest byte length before crypto.timingSafeEqual and add negative webhook tests ([#327](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/327)) ([9e312bd](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312bdcfe8a482b08939ae9ee9d57dcd1b77370))
* Preserve target gateway TLS SNI servername through HTTP CONNECT egress proxies in partner-mtls ([#328](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/328)) ([9e31ebc](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ebc73ac2a5e94035b0c4ac758921c9c5906a))

### Maintenance & Testing

* Add GTIN-14 check-digit and X12 810 invoice snippet to edi-kit guides ([#322](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/322)) ([9e3186c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3186c928ce127da13a679bd0642099018a0e41))

### Dependencies

* build(deps): bump ioredis from 5.5.2 to 5.5.3 ([#303](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/303)) ([9e31313](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31313823384abf7d9a5f1927085c2185874fb3))
* build(deps): bump pino from 9.6.3 to 9.6.4 ([#318](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/318)) ([9e31d6f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d6f53640cd96c11055e03bf5eaace3a26712))
* build(deps-dev): bump tsup from 8.3.9 to 8.3.10 ([#329](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/329)) ([9e31a01](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a01385cd59ef9cc4f7d77213d3759e8aa837))

## [2.3.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.2.4...v2.3.0) (2025-10-22)

### Features

* Add StreamSlotGuard helper in packages/events for concurrent SSE cap and burst RPM ([#298](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/298)) ([9e314ae](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e314ae1057a09785ab7b349eca29ea6fcc626e5))
* Implement X12 810 invoice line-item parser (BIG, IT1, TDS, TXI, ITD, ISS) for v2.3.0 ([#300](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/300)) ([9e317e0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317e05830a33a5f570edd6ea78b0e20f2e6a1e))

### Bug Fixes

* Fix X12 splitter property test seed and distinct delimiters ([#290](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/290)) ([9e31b75](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b75c0b7cd133c63e97981df0a805d556675a))

### Maintenance & Testing

* Document isolatedDeclarations TSDoc tag conventions in docs contributing guide ([#286](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/286)) ([9e31f6f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31f6febccc13264d49e938952f2aa4289e44a6))

### Dependencies

* build(deps): bump undici from 7.3.1 to 7.3.2 ([#281](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/281)) ([9e31bce](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31bce15253baebdb10eb26c95c3e54ad33e91e))
* build(deps): bump zod from 3.24.4 to 3.24.5 ([#284](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/284)) ([9e31a78](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a780cba9a6d7446acbe0eb1fca0ac30fd832))
* build(deps-dev): bump vitest from 2.1.10 to 2.1.11 ([#291](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/291)) ([9e31417](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3141735794701c9f7af3022daa06bc4dd603b2))
* ci(deps): bump actions/setup-node from 4.2.2 to 4.2.3 ([#297](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/297)) ([9e31560](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31560fbf850844fe74491c225d47ac181f9a4b))

## [2.2.4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.2.2...v2.2.4) (2025-09-10)

### Features

* Add graceful client-cert reloader and agent drain in partner-mtls ([#256](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/256)) ([9e31bce](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31bce8a7b190383ee20e4d47117b810a9902d8))
* Add deterministic Retry-After HTTP-date and retry-jitter matrix tests ([#263](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/263)) ([9e318e5](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e318e591a140fb90cefae851c43e8017a310ce5))
* Debounce Kubernetes Secret symlink swaps in ReloadableMtlsAgent watcher ([#269](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/269)) ([9e31fa4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31fa49bf04c3bf16a2285b1c738a5731443d44))
* Add ReloadableMtlsAgent leaf-renewal tests and Kubernetes symlink guide ([#271](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/271)) ([9e31a2b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a2bd277014d2409e2af66692ef0cfac1a758))
* Add proxy clock-skew and capped-backoff edge cases to webhook retry tests ([#274](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/274)) ([9e31700](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317005e4bc83d984a9355edc0c4fd30206b823))
* Add explicit return types across packages/edi-kit for TS 5.6 isolatedDeclarations ([#276](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/276)) ([9e31a3c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a3c1b8d7398b8af5c49c9541f440525920d0))
* Add explicit return types in partner-mtls for TS 5.6 isolatedDeclarations ([#277](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/277)) ([9e31d0e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d0eaa60899734ab7a0e0f95d2a1453881a53))
* Add explicit return and schema annotations in packages/core for TS 5.6 isolatedDeclarations ([#278](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/278)) ([9e31def](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31def9a2ff32d6a739ed27660886809bcabe79))
* Enforce TS 5.6 isolatedDeclarations preflight in API Extractor CLI ([#279](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/279)) ([9e31c66](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c665b12cf66b57f198568975504e15ec3e3e))

### Maintenance & Testing

* Document Retry-After HTTP-date proxy handling in core backoff guide ([#257](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/257)) ([9e31b9c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b9cb7117e315a09ee7bdf78b15aba420de04))

### Dependencies

* build(deps-dev): bump eslint from 9.19.2 to 9.19.3 ([#251](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/251)) ([9e31c80](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c80397364905a8e2a7fcf2eeca74bba207b1))
* build(deps): bump jose from 5.9.8 to 5.9.9 ([#258](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/258)) ([9e317cc](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317cc9744fb4e5cbae9fcc5596d94d991c9890))
* build(deps): bump pg from 8.13.5 to 8.13.6 ([#264](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/264)) ([9e31057](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3105739c05a5c5ebd5ee77726b7dca97e2f202))
* build(deps): bump fastify from 5.3.3 to 5.3.4 ([#272](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/272)) ([9e31b84](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b848451963d19f8fdfc702bc1ef2641100ba))

## [2.2.2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.2.1...v2.2.2) (2025-07-29)

### Features

* Export SunbrookErrorCode union and isSunbrookError/isRetryableError type guards ([#230](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/230)) ([9e319b3](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e319b39a8aad6447efda22164af29ae011f092c))
* Add DLQ checkpoint retention TTL and failed-batch replay tests ([#249](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/249)) ([9e312fa](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312faae6cf9ddb89e934b291756a9d50130f47))

### Bug Fixes

* Flush trailing partial batch checkpoint in replayDeadLetters() ([#238](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/238)) ([9e31011](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31011b76dd1772d1a32e0f424d36c2f6c07def))
* Parse HTTP-date Retry-After headers with clock-skew diff and jitter ([#248](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/248)) ([9e31e91](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e9116777e73776d9733515dacfabddfd7a32))

### Maintenance & Testing

* Add webhook diagnostic guides, event replay retention docs, and cross-package SDK retry reference ([#241](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/241)) ([9e31590](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31590eb6c652bc6a1155ed4a982320d12b5c67))

### Dependencies

* build(deps-dev): bump typescript from 5.7.5 to 5.7.6 ([#231](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/231)) ([9e31de9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31de928fda72b1bb9aeca53a56df5da79c7148))
* ci(deps): bump actions/checkout from 4.2.4 to 4.2.5 ([#234](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/234)) ([9e31860](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31860990be866d4b07c07a8c72db9fe94b02a1))
* build(deps): bump yaml from 2.7.2 to 2.7.3 ([#244](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/244)) ([9e31e2f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e2f7bb36bb4b20e2c2bd00424c623d3375d4))

## [2.2.1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.1.3...v2.2.1) (2025-06-18)

### Features

* Add intermediate CA fullchain and custom CA client-certificate tests ([#183](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/183)) ([9e3114f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3114f3bec22aa5b4de84b9ccacf049a40fb6e2))
* feat(core): add createCursorPageSchema and iterateCursorPages for v2.2.0 ([#201](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/201)) ([9e313d2](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313d288851d9b38a330c9bb7b4cd69f1d953ae))
* Add offset-to-cursor pagination migration examples for v2.2.0 ([#203](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/203)) ([9e314c7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e314c74434255cba0d1e6da4233917be62661d0))
* Add cursor pagination and replay-window test cases for events v2.2.0 ([#206](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/206)) ([9e31e4a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e4acef94bc6387158028bbc52429c7246fdd))
* Add streaming dead-letter webhook replay helper in packages/events (v2.2.1) ([#224](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/224)) ([9e31583](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31583b01dcd90914eac2687a1787d4e6684c41))

### Bug Fixes

* Stabilize SSE loopback test harness with explicit frame flush barrier ([#214](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/214)) ([9e31842](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3184243839ee0fc5824d61be6fd5a17e3c0523))
* Drain TLS sockets cleanly in partner-mtls loopback tests ([#221](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/221)) ([9e31ef9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ef98034daac5dc53644255b24e9bb3553b40))

### Maintenance & Testing

* Document storage-agnostic settlement batch webhook deduplication and retention ([#189](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/189)) ([9e31088](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31088035b0af171b9cdf11b6e01386b28d4b57))
* Document EDI-856 carrier routing, N1 GLN parties, and MAN*GM/MAN*CP SSCC qualifiers ([#193](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/193)) ([9e31e5d](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e5dbcb1301229933794f94e509b58924aba3))

### Dependencies

* build(deps): bump fastify from 5.3.2 to 5.3.3 ([#184](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/184)) ([9e31b91](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b910b2d9bc70bb9342728abd90d64b23d1db))
* build(deps): bump undici from 7.3.0 to 7.3.1 ([#190](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/190)) ([9e31b5b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b5bd2c52a1e557046903c053c3e7c3f145d6))
* build(deps): bump zod from 3.24.3 to 3.24.4 ([#194](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/194)) ([9e31092](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3109205ee71b579f82af455128d80403324004))
* build(deps-dev): bump vitest from 2.1.9 to 2.1.10 ([#198](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/198)) ([9e318c0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e318c0ba379dd5d84b16362f3b892baacf9210a))
* ci(deps): bump actions/setup-node from 4.2.1 to 4.2.2 ([#205](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/205)) ([9e31528](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31528e9d2f7045054884edb03d39b904906554))
* build(deps): bump ioredis from 5.5.1 to 5.5.2 ([#211](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/211)) ([9e31a1b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31a1b2fd3852396e90996d1bf6b784bab44122))
* build(deps): bump pino from 9.6.2 to 9.6.3 ([#215](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/215)) ([9e31146](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311466ead6c52650fdeae753dba7326a7f6bcc))
* build(deps-dev): bump tsup from 8.3.8 to 8.3.9 ([#223](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/223)) ([9e31bea](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31beaec8fea4d447e3b89eaa5965dbf78a895d))

## [2.1.3](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.1.1...v2.1.3) (2025-03-26)

### Features

* Bump default webhook payload cap to 512 KB and tighten Content-Length validation ([#166](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/166)) ([9e31712](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31712d3aa8c1d4cbcbce5cbbf7b56c519e4167))
* Update webhook payload-cap tests and docs for 512 KB ceiling ([#167](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/167)) ([9e31b6e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31b6e6fb31b51991a6eedf3cffe38c02eb79b8))
* Add extractPalletLotInfo() GS1-128 pallet-lot and expiration extraction helper ([#180](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/180)) ([9e31e51](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e51807d0607cdc9cdcb4fe0f00f8c77fc247))

### Maintenance & Testing

* Add EDI-856 and SSCC-18 string-safe partner sample payloads and pallet guide ([#160](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/160)) ([9e31def](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31deff8aa4a0a5eca4a598d90feba8f9af9e7a))
* Replace wall-clock sleeps with virtual timestamps in BurstLimiter tests ([#178](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/178)) ([9e31ad9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ad9693ca0e830f8ce60ec2b8aa498ed0f1a2))

### Dependencies

* build(deps-dev): bump eslint from 9.19.1 to 9.19.2 ([#163](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/163)) ([9e313df](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e313dfcc206b987c0de6b66c12034e3a8a4a415))
* build(deps): bump jose from 5.9.7 to 5.9.8 ([#169](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/169)) ([9e31164](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3116490b076cebe7030aad1e91227735e63492))
* build(deps): bump pg from 8.13.4 to 8.13.5 ([#175](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/175)) ([9e31ad7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ad7442bed867e24c745ce48171eb049cd43f))

## [2.1.1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.1.0...v2.1.1) (2025-02-14)

### Features

* Add TLS 1.3 client-certificate loopback test harness and onboarding guide for partner-mtls ([#142](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/142)) ([9e31efb](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31efb59164152cd4c51d539abf67888b78342e))
* Add bounded ring-buffer eviction tests and retention sizing notes ([#145](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/145)) ([9e31c04](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c044fd8d2611a8e5117e4f31c956cea4209d))

### Bug Fixes

* Capture raw Buffer before JSON parsing in Express and Next.js webhook HMAC-SHA256 examples ([#156](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/156)) ([9e31136](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311361a150898a0cb3aaa9942b802be41bbe79))
* Use req.arrayBuffer() raw Buffer in Next.js App Router webhook snippet (v2.1.1) ([#157](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/157)) ([9e31f27](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31f273e697919a014269bd23aa3d1c97d7320f))

### Maintenance & Testing

* Use ephemeral port 0 in partner-mtls loopback TLS test harness ([#146](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/146)) ([9e31d8a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d8a15cd07c8f5e70bab7914a7955cc3d74ba))

### Dependencies

* build(deps-dev): bump tsup from 8.3.7 to 8.3.8 ([#135](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/135)) ([9e3105e](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3105e965b139ef925d1e2930aba24333ea4beb))
* build(deps-dev): bump typescript from 5.7.4 to 5.7.5 ([#139](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/139)) ([9e317e3](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317e34394785e32438c7e8a9e9299eb6318964))
* ci(deps): bump actions/checkout from 4.2.3 to 4.2.4 ([#147](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/147)) ([9e3178a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3178adca05c621ba791eff25a3bf3fd4ce56e6))
* build(deps): bump yaml from 2.7.1 to 2.7.2 ([#155](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/155)) ([9e31445](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3144556db3968ffc5236faafb8ce8a4c12beb1))

## [2.1.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v2.0.0...v2.1.0) (2025-01-09)

### Features

* Add v2.0.0 strict Zod webhook envelope and retention metadata tests ([#119](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/119)) ([9e31ead](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31ead68d70cb09755d7a1ca03a6dcb2c0c5af5))
* feat(partner-mtls): add TLS 1.3 mutual-TLS Undici dispatcher and PEM loader ([#133](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/133)) ([9e311cd](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311cd26c08a29fec9a341bf390ba79d306c0af))

### Bug Fixes

* Isolate edi-kit dual ESM/CJS export smoke test from tsup clean step ([#118](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/118)) ([9e31e15](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31e15cfeb2910cf42dcf46fd5d3add229d7844))
* Isolate per-package mkdtemp directories in CI pack smoke ([#120](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/120)) ([9e31126](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31126dfe68e53bb30a31207a4343744f37e5cf))
* Run core ESM/CJS exports check after tsup finishes writing dist/ ([#126](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/126)) ([9e311a9](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311a92911241fb78f2a1ee7b27a6c8e668b7d3))
* Freeze reference timestamps in replay-buffer retention and failed-delivery tests ([#131](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/131)) ([9e31c3c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c3ce707c1ee520f4fe5bfd58301fdbac84de))

### Maintenance & Testing

* Add v2.0.0 core error handling and strict Zod validation guide ([#127](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/127)) ([9e31de1](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31de11a78197bb9b1edc29401257828ce15985))

### Dependencies

* build(deps-dev): bump vitest from 2.1.8 to 2.1.9 ([#110](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/110)) ([9e31d73](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31d73663e0df30eba91b5e0f159824fae7ed73))
* ci(deps): bump actions/setup-node from 4.2.0 to 4.2.1 ([#123](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/123)) ([9e31049](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3104987bb5ab0679a6aa32e425637b9676cfe1))
* build(deps): bump ioredis from 5.5.0 to 5.5.1 ([#130](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/130)) ([9e311a0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e311a0383bab42d15a71c7a5f4dd5cb202995ac))
* build(deps): bump pino from 9.6.1 to 9.6.2 ([#132](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/132)) ([9e312d4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e312d45150d5875e4e3b6f898ec8f6eb2c4fa92))

## [2.0.0](https://github.com/sunbrook-eng/sunbrook-partner-sdk/compare/v1.4.0...v2.0.0) (2024-11-21)

### Features

* Expose ISA11 repetition separator on X12 005010 interchanges ([#84](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/84)) ([9e317c7](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e317c7837a2470c5b89a1723e894ec7c03f41fe))
* Add webhook delivery-log retention and event replay-buffer test suites ([#92](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/92)) ([9e31f74](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31f74e963aa7b5beb818871bc2f9ca147e23a7))
* Add failed webhook sliding-window retry and retention queue tests ([#96](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/96)) ([9e31cb4](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31cb4d72a22950ff29cd996cad45e5c01be6a8))
* Add Node 18 to Node 20 migration examples for v2.0.0 ([#97](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/97)) ([9e31769](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31769b1f1cf478cbd6ab9738d851b616860398))
* Switch packages/core response parsing to strict Zod schemas and redact auth headers in errors ([#107](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/107)) ([9e3180c](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3180c3d3fb6fd1dd388f794c0d9bf5a5b79ba7))

### Bug Fixes

* Bind ephemeral port 0 in events SSE test server helper ([#88](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/88)) ([9e31dd6](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31dd6464f985a7cc4d0029522e1d99dc070c9b))

### Maintenance & Testing

* Add v2.0.0 Node 20 and Zod cutover guide and JSON schema for EDI-856 envelopes ([#106](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/106)) ([9e3172b](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e3172bdb79c5c0aebf0644c748d0527e006ff1b))

### Dependencies

* build(deps): bump yaml from 2.7.0 to 2.7.1 ([#82](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/82)) ([9e314ea](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e314eade9869dfe7a987f47f61d99bb0942b22b))
* build(deps-dev): bump eslint from 9.19.0 to 9.19.1 ([#87](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/87)) ([9e31fb8](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31fb8534925231053a1af51b0cde1a48386308))
* build(deps): bump jose from 5.9.6 to 5.9.7 ([#90](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/90)) ([9e31c5a](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31c5a1f5950417f8a07bebc63537d00c0a41e2))
* build(deps): bump pg from 8.13.3 to 8.13.4 ([#94](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/94)) ([9e31f59](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31f59ff37eb355611b3b3e0a5e185a1b800a6c))
* build(deps): bump fastify from 5.2.1 to 5.3.2 ([#100](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/100)) ([9e31771](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31771d0303f94149076d8d2c8e18f658582477))
* build(deps): bump undici from 6.21.1 to 7.3.0 ([#101](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/101)) ([9e31bea](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31bea62990a3ff2ffc28864247d5d187ef3fe7))
* build(deps): bump zod from 3.24.2 to 3.24.3 ([#108](https://github.com/sunbrook-eng/sunbrook-partner-sdk/pull/108)) ([9e31f1f](https://github.com/sunbrook-eng/sunbrook-partner-sdk/commit/9e31f1f7bab2f29d218664da61e20bb82ee864ca))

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
