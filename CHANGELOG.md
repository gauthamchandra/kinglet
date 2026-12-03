# Changelog

## [4.1.0](https://github.com/gauthamchandra/kinglet/compare/v4.0.0...v4.1.0) (2026-12-03)


### Features

* **gateway:** match fallback routes after ordinary ones ([#132](https://github.com/gauthamchandra/kinglet/issues/132)) ([71a0fc0](https://github.com/gauthamchandra/kinglet/commit/71a0fc03abd9e012a64e3797f0725fab6167c6a9))
* **secrets:** add, get, and access secret versions ([#113](https://github.com/gauthamchandra/kinglet/issues/113)) ([878f36a](https://github.com/gauthamchandra/kinglet/commit/878f36ae617ec096016372f4027c4ed26c309bba))
* **storage:** add notificationConfigs CRUD ([#135](https://github.com/gauthamchandra/kinglet/issues/135)) ([d014b2a](https://github.com/gauthamchandra/kinglet/commit/d014b2a4217be85eab4abc1746a9e0f819dff676))
* **storage:** bucket metageneration preconditions and distinct error codes ([#140](https://github.com/gauthamchandra/kinglet/issues/140)) ([d726788](https://github.com/gauthamchandra/kinglet/commit/d726788b8c8172b3f5b79d57cbe346dc042d052a))
* **storage:** emulate Cloud Storage HMAC keys ([#138](https://github.com/gauthamchandra/kinglet/issues/138)) ([45696e3](https://github.com/gauthamchandra/kinglet/commit/45696e39603516eb34568bf5dab0cd4dba77c285))
* **storage:** give bucket preconditions their own HTTP statuses ([d726788](https://github.com/gauthamchandra/kinglet/commit/d726788b8c8172b3f5b79d57cbe346dc042d052a))
* **storage:** keep Cloud Storage bytes under BLOB_PATH ([#136](https://github.com/gauthamchandra/kinglet/issues/136)) ([de3a29d](https://github.com/gauthamchandra/kinglet/commit/de3a29d6467a8989d8eb78ca3dead48eadc6399f))
* **storage:** store bucket IAM policies ([#134](https://github.com/gauthamchandra/kinglet/issues/134)) ([f92f619](https://github.com/gauthamchandra/kinglet/commit/f92f6197deaaf35573bd371118c0a418bec28207))
* **storage:** store object IAM policies ([#145](https://github.com/gauthamchandra/kinglet/issues/145)) ([5eeed06](https://github.com/gauthamchandra/kinglet/commit/5eeed0620bbb6dd32dcfd9b50e19180312924fc6))


### Bug Fixes

* **deps:** update dependency @grpc/grpc-js to ^1.14.7 ([#151](https://github.com/gauthamchandra/kinglet/issues/151)) ([6eb770f](https://github.com/gauthamchandra/kinglet/commit/6eb770f4e69e4af5b791ac568cc37d315ba64858))
* **deps:** update dependency @grpc/proto-loader to ^0.8.1 ([#152](https://github.com/gauthamchandra/kinglet/issues/152)) ([172c582](https://github.com/gauthamchandra/kinglet/commit/172c582b0c8f7b19d8aae288063236a484f1760f))
* **gateway:** keep storage media bodies as bytes ([#144](https://github.com/gauthamchandra/kinglet/issues/144)) ([73a525c](https://github.com/gauthamchandra/kinglet/commit/73a525cbc64d1fade3f8aa480651213e3a8f7a1d))
* **grpc:** bind gRPC server to 0.0.0.0 for published container ports ([#149](https://github.com/gauthamchandra/kinglet/issues/149)) ([5ed7fe1](https://github.com/gauthamchandra/kinglet/commit/5ed7fe1788c98176d87e837d24ef9e4128d03621))
* **storage:** store GCS project numbers as decimals ([#137](https://github.com/gauthamchandra/kinglet/issues/137)) ([2d97be8](https://github.com/gauthamchandra/kinglet/commit/2d97be8d3f369103cd8bce858ac39ee178727c0d))

## [4.0.0](https://github.com/gauthamchandra/kinglet/compare/v3.3.0...v4.0.0) (2026-11-13)


### ⚠ BREAKING CHANGES

* **postgres:** Cloud SQL and AlloyDB database files from 3.x cannot be opened. 3.x stored each database as its own PGlite cluster (Postgres 18.3, wasm32, float8 passed by reference) under `data/cloudsql/<project>/<instance>/<database>` and `data/alloydb/...`, next to `data/emulator.db` (or beside `SQLITE_PATH`). 4.0 runs 64-bit Postgres 18, which rejects those files (`USE_FLOAT8_BYVAL`). Kinglet will not delete them: move the instance directory aside and start again, and the instance comes up empty while the control-plane rows in SQLite remain. There is no import. To keep querying the old data, stay on 3.3.0 (`ghcr.io/gauthamchandra/kinglet:3` or `:3.3.0`). Tag `3` does not move with this release. `latest` does.

### Features

* **alloydb:** Run AlloyDB instances on real Postgres ([#123](https://github.com/gauthamchandra/kinglet/issues/123)) ([3871f1f](https://github.com/gauthamchandra/kinglet/commit/3871f1fbb7e291f693bf6558f3f808014675d810))
* **alloydb:** run read pools as streaming replicas ([#127](https://github.com/gauthamchandra/kinglet/issues/127)) ([a7ca1a5](https://github.com/gauthamchandra/kinglet/commit/a7ca1a5796e6884fab2529ff09055d271536a266))
* **cloudsql:** Apply databaseFlags as Postgres GUCs ([#124](https://github.com/gauthamchandra/kinglet/issues/124)) ([a385e8d](https://github.com/gauthamchandra/kinglet/commit/a385e8d3a12de58d0dc9e4ab537beabb5f992a52))
* **cloudsql:** Back Cloud SQL instances with real Postgres ([#119](https://github.com/gauthamchandra/kinglet/issues/119)) ([30e1a2c](https://github.com/gauthamchandra/kinglet/commit/30e1a2c4c83d346405575b814f7ac3c1c507a0aa))
* **cloudsql:** Optional per-instance Postgres container mode ([#122](https://github.com/gauthamchandra/kinglet/issues/122)) ([ed0541d](https://github.com/gauthamchandra/kinglet/commit/ed0541d28393c5227ffe243386bd2895a545c0e1))
* **data-plane:** remove the PGlite data plane ([#125](https://github.com/gauthamchandra/kinglet/issues/125)) ([64a2af7](https://github.com/gauthamchandra/kinglet/commit/64a2af7683c2b8584677dee5eee982a2b4309017))
* **postgres:** Install PostgreSQL 18 and extensions in the image ([#121](https://github.com/gauthamchandra/kinglet/issues/121)) ([a56ff96](https://github.com/gauthamchandra/kinglet/commit/a56ff9616de8e6b733ae17b3105c11c5a16f0fd1))
* **postgres:** Supervise a real postgres server per data directory ([#118](https://github.com/gauthamchandra/kinglet/issues/118)) ([3aa29c8](https://github.com/gauthamchandra/kinglet/commit/3aa29c8df5dcbd7b1d45d01167abb421011ede45))
* **secrets:** create and get secrets over REST and gRPC ([#112](https://github.com/gauthamchandra/kinglet/issues/112)) ([790fd12](https://github.com/gauthamchandra/kinglet/commit/790fd12c9d09ab919aaf891a8df2d9b968e899d8))

## [3.3.0](https://github.com/gauthamchandra/kinglet/compare/v3.2.0...v3.3.0) (2026-11-06)


### Features

* **pubsub:** add native gRPC support for Publisher, Subscriber, SchemaService ([#105](https://github.com/gauthamchandra/kinglet/issues/105)) ([abf05ce](https://github.com/gauthamchandra/kinglet/commit/abf05ce7e933f4c7b218eb6018f9b9e36dbe9f66))
* **pubsub:** implement StreamingPull bidi-streaming RPC ([#104](https://github.com/gauthamchandra/kinglet/issues/104)) ([a51ef52](https://github.com/gauthamchandra/kinglet/commit/a51ef521d61b5641f2d2f40221cc21e4b754b8ef))


### Bug Fixes

* **compute:** report Cloud Armor on /health before the listener binds ([#107](https://github.com/gauthamchandra/kinglet/issues/107)) ([040d50d](https://github.com/gauthamchandra/kinglet/commit/040d50d84099d5c4fe93a56f7352f1841426e517))

## [3.2.0](https://github.com/gauthamchandra/kinglet/compare/v3.1.0...v3.2.0) (2026-10-16)


### Features

* **alloydb:** terraform support for cluster, instance, user, and backup ([#95](https://github.com/gauthamchandra/kinglet/issues/95)) ([a5e4d40](https://github.com/gauthamchandra/kinglet/commit/a5e4d40f40c99c60d6ea92c3e6e46f5232124fde))
* **tasks:** native gRPC server, delete GrpcRestBridge ([#101](https://github.com/gauthamchandra/kinglet/issues/101)) ([fdab422](https://github.com/gauthamchandra/kinglet/commit/fdab4223c5b164e68b37453ef0dae7a77aa9e22c))

## [3.1.0](https://github.com/gauthamchandra/kinglet/compare/v3.0.0...v3.1.0) (2026-09-16)


### Features

* **compute:** inject Cloud Armor WAF and Adaptive Protection matches ([#94](https://github.com/gauthamchandra/kinglet/issues/94)) ([2ef9c6e](https://github.com/gauthamchandra/kinglet/commit/2ef9c6e4088f487e8b5ddd5a03cbbdc451470fe3)), closes [#92](https://github.com/gauthamchandra/kinglet/issues/92)

## [3.0.0](https://github.com/gauthamchandra/kinglet/compare/v2.4.0...v3.0.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* **storage:** STORAGE_TYPE=hybrid and CACHE_SIZE are no longer accepted. Set STORAGE_TYPE=sqlite (the default) instead; existing SQLite files are unaffected.

### Features

* **alloydb:** give AlloyDB a PGlite data plane ([#81](https://github.com/gauthamchandra/kinglet/issues/81)) ([bbb03b5](https://github.com/gauthamchandra/kinglet/commit/bbb03b5f9e3d23a31a3e5b5b8bc3db636ba279c7))
* **compute:** evaluate Cloud Armor address groups from Network Security ([#93](https://github.com/gauthamchandra/kinglet/issues/93)) ([d075ac1](https://github.com/gauthamchandra/kinglet/commit/d075ac1b55c78cf66a49cc18e7b8337877d22cf7)), closes [#90](https://github.com/gauthamchandra/kinglet/issues/90)
* **networksecurity:** emulate project-scoped address groups ([#91](https://github.com/gauthamchandra/kinglet/issues/91)) ([1c8e576](https://github.com/gauthamchandra/kinglet/commit/1c8e5764969cc1b3017607387ce193e5f1286825))


### Code Refactoring

* **storage:** drop hybrid mode; keep memory and sqlite ([#97](https://github.com/gauthamchandra/kinglet/issues/97)) ([993715d](https://github.com/gauthamchandra/kinglet/commit/993715d3dfe9b11a9afef65d3240abfbdc224fcf))

## [2.4.0](https://github.com/gauthamchandra/kinglet/compare/v2.3.0...v2.4.0) (2026-09-10)


### Features

* **compute:** Cloud Armor ASN, region, JA3/JA4, and SNI request headers ([#83](https://github.com/gauthamchandra/kinglet/issues/83)) ([4e08a64](https://github.com/gauthamchandra/kinglet/commit/4e08a6433841dd7ddf17976affb173f2897a7689))

## [2.3.0](https://github.com/gauthamchandra/kinglet/compare/v2.2.0...v2.3.0) (2026-09-08)


### Features

* **cloudsql:** add CLOUDSQL_POSTGIS opt-in flag ([#80](https://github.com/gauthamchandra/kinglet/issues/80)) ([663ee39](https://github.com/gauthamchandra/kinglet/commit/663ee39f6cacb395a491ccb83be65524fca4e1d0))
* **cloudsql:** serve a real Postgres endpoint per instance via PGlite ([#55](https://github.com/gauthamchandra/kinglet/issues/55)) ([c8979ee](https://github.com/gauthamchandra/kinglet/commit/c8979ee6eed53aaeb8ee7b6077afdea08a9d6dc7))
* **compute:** add Cloud Armor control plane and local listener ([#63](https://github.com/gauthamchandra/kinglet/issues/63)) ([00e217a](https://github.com/gauthamchandra/kinglet/commit/00e217a7fcbe42335996c95b2d852756dff8b783))
* **compute:** add Cloud Armor evaluation engine ([#60](https://github.com/gauthamchandra/kinglet/issues/60)) ([5fb2c04](https://github.com/gauthamchandra/kinglet/commit/5fb2c04a5a2119e195b29a07fd9c258000f6f457))
* **compute:** bind and report the Cloud Armor evaluation server ([fd7b21d](https://github.com/gauthamchandra/kinglet/commit/fd7b21d3ef481c9d31605b1e6fc55daf6fbe18a7))
* **compute:** make the Cloud Armor evaluation server reachable from Docker ([#78](https://github.com/gauthamchandra/kinglet/issues/78)) ([fd7b21d](https://github.com/gauthamchandra/kinglet/commit/fd7b21d3ef481c9d31605b1e6fc55daf6fbe18a7))
* **terraform:** add Tasks and Scheduler validation fixtures ([#53](https://github.com/gauthamchandra/kinglet/issues/53)) ([f4af1c9](https://github.com/gauthamchandra/kinglet/commit/f4af1c955a81569e7bb37b1d36efc28575fcc06c))


### Bug Fixes

* **docs:** make the compatibility matrix generator deterministic ([#74](https://github.com/gauthamchandra/kinglet/issues/74)) ([30b5895](https://github.com/gauthamchandra/kinglet/commit/30b58956cc0d5e89baec437713dd2d459b905f65))

## [2.2.0](https://github.com/gauthamchandra/kinglet/compare/v2.1.0...v2.2.0) (2026-08-30)


### Features

* **alloydb:** Add AlloyDB for PostgreSQL control-plane emulation ([#41](https://github.com/gauthamchandra/kinglet/issues/41)) ([3b90ec0](https://github.com/gauthamchandra/kinglet/commit/3b90ec01b20afddb6877e941f9e4dc0df48c8e53))
* **cloudsql:** add Cloud SQL service emulation ([#45](https://github.com/gauthamchandra/kinglet/issues/45)) ([6244ec6](https://github.com/gauthamchandra/kinglet/commit/6244ec6b23527b3c9c7a5b2076929e33be32fc90))
* **terraform:** add validation harness for Pub/Sub, KMS, and Workflows ([#52](https://github.com/gauthamchandra/kinglet/issues/52)) ([9cd37f4](https://github.com/gauthamchandra/kinglet/commit/9cd37f4216f9f7eb00dbc767a6b3ad4afdce60ca))

## [2.1.0](https://github.com/gauthamchandra/kinglet/compare/v2.0.0...v2.1.0) (2026-08-19)


### Features

* **kms:** add Cloud KMS service emulation ([#36](https://github.com/gauthamchandra/kinglet/issues/36)) ([d592d12](https://github.com/gauthamchandra/kinglet/commit/d592d12b19d0f895a0aec3bdd3b0a158a8702ed6))
* **memorystore:** Add Memorystore for Valkey emulation ([#39](https://github.com/gauthamchandra/kinglet/issues/39)) ([28e5d28](https://github.com/gauthamchandra/kinglet/commit/28e5d28bb196370045a844d157ebb57219280d58))

## [2.0.0](https://github.com/gauthamchandra/localstack-gcp/compare/v1.5.0...v2.0.0) (2026-08-16)


### ⚠ BREAKING CHANGES

* the container image moves from ghcr.io/gauthamchandra/localstack-gcp to ghcr.io/gauthamchandra/kinglet, the npm package name changes from `localstack-gcp` to `kinglet`, and the license changes from MPL-2.0 to Apache-2.0. The default mock project ID and service account also change from `localstack-project` to `kinglet-project`.

### Miscellaneous

* rename to kinglet, relicense Apache-2.0, add contributor docs ([#37](https://github.com/gauthamchandra/localstack-gcp/issues/37)) ([d1519f4](https://github.com/gauthamchandra/localstack-gcp/commit/d1519f431ed2cc6c7233df227091f993362ae00c))

## [1.5.0](https://github.com/gauthamchandra/localstack-gcp/compare/v1.4.0...v1.5.0) (2026-03-16)


### Features

* **pubsub:** add Cloud Pub/Sub service emulation ([#33](https://github.com/gauthamchandra/localstack-gcp/issues/33)) ([8917178](https://github.com/gauthamchandra/localstack-gcp/commit/89171786a7595c2744ec2348e02097888ccd97e5))

## [1.4.0](https://github.com/gauthamchandra/localstack-gcp/compare/v1.3.0...v1.4.0) (2026-03-14)


### Features

* **workflows:** add execution engine infrastructure and YAML parsing ([#28](https://github.com/gauthamchandra/localstack-gcp/issues/28)) ([9967e2b](https://github.com/gauthamchandra/localstack-gcp/commit/9967e2ba328145561c12e991f0643c8ce917d1bf))

## [1.3.0](https://github.com/gauthamchandra/localstack-gcp/compare/v1.2.0...v1.3.0) (2026-03-09)


### Features

* add automatic semantic versioning with release-please ([#15](https://github.com/gauthamchandra/localstack-gcp/issues/15)) ([6b66dcc](https://github.com/gauthamchandra/localstack-gcp/commit/6b66dccfd4b96cc94bc77ab666957962824f86ab))
* Add HTTP + gRPC layer and request routing logic ([#4](https://github.com/gauthamchandra/localstack-gcp/issues/4)) ([36f6a35](https://github.com/gauthamchandra/localstack-gcp/commit/36f6a3564039e73b0af58eb8c66987e2db67f91b))
* Add SQLite persistence layer ([#3](https://github.com/gauthamchandra/localstack-gcp/issues/3)) ([cfdecb3](https://github.com/gauthamchandra/localstack-gcp/commit/cfdecb3ccde0e86b48a23c8fcb2a84ba1f5bc79f))
* **audit:** add GCP compatibility audit infrastructure ([#16](https://github.com/gauthamchandra/localstack-gcp/issues/16)) ([33e22f3](https://github.com/gauthamchandra/localstack-gcp/commit/33e22f36a25f020a3aded42664ac8ac554f427cd))
* Scaffold app with a Bun Typescript application ([#2](https://github.com/gauthamchandra/localstack-gcp/issues/2)) ([581459a](https://github.com/gauthamchandra/localstack-gcp/commit/581459aa49e6076d4f2e11632d831d4d3fe2cd7c))
* **scheduler:** implement Google Cloud Scheduler service ([#6](https://github.com/gauthamchandra/localstack-gcp/issues/6)) ([1f926cc](https://github.com/gauthamchandra/localstack-gcp/commit/1f926ccabe9fbf99c3a223809a19ceb340712283))
* Setup Knip for unused dependency detection and simplify Husky hooks ([7002e64](https://github.com/gauthamchandra/localstack-gcp/commit/7002e643bdd1aafee6baf8fb786575de6af91adb))
* **storage:** add experimental Google Cloud Storage support ([#26](https://github.com/gauthamchandra/localstack-gcp/issues/26)) ([2f725b3](https://github.com/gauthamchandra/localstack-gcp/commit/2f725b328c034dc94ba900d9e149c8636c887fa3))
* **tasks:** add App Engine, httpTarget, and location endpoint support ([#23](https://github.com/gauthamchandra/localstack-gcp/issues/23)) ([bd23b2a](https://github.com/gauthamchandra/localstack-gcp/commit/bd23b2af9f3f60f6de51e7a167a0167047266de7))
* **tasks:** implement Google Cloud Tasks emulation service ([#11](https://github.com/gauthamchandra/localstack-gcp/issues/11)) ([20aca71](https://github.com/gauthamchandra/localstack-gcp/commit/20aca714cc3b197d285c2a63bc9860a7f8a8016c))
* **workflows:** add Cloud Workflows service emulation ([#24](https://github.com/gauthamchandra/localstack-gcp/issues/24)) ([de403cb](https://github.com/gauthamchandra/localstack-gcp/commit/de403cb376447ef54d56ed0c911d1d3e0a6f4d5f))


### Bug Fixes

* **ci:** add packages key to release-please config ([#17](https://github.com/gauthamchandra/localstack-gcp/issues/17)) ([4e185d1](https://github.com/gauthamchandra/localstack-gcp/commit/4e185d1bb483673359aaef39437e9cb9f0440f9d))
* **ci:** use GitHub App token for release-please ([#19](https://github.com/gauthamchandra/localstack-gcp/issues/19)) ([1c34bdf](https://github.com/gauthamchandra/localstack-gcp/commit/1c34bdf5ac849e213c706de20fbc8e7bcc309f7e))
* **release:** enable version-based Docker image tagging for releases ([#29](https://github.com/gauthamchandra/localstack-gcp/issues/29)) ([c88edd6](https://github.com/gauthamchandra/localstack-gcp/commit/c88edd66bca1da42f6ba5dbc53c011a434bf7dd4))
* **tasks:** fix queue ID parsing and polish Cloud Tasks emulation ([#14](https://github.com/gauthamchandra/localstack-gcp/issues/14)) ([8f0ed38](https://github.com/gauthamchandra/localstack-gcp/commit/8f0ed3871a379e32e5455caf087ba8ebe89a83e0))

## [1.2.0](https://github.com/gauthamchandra/localstack-gcp/compare/localstack-gcp-v1.1.0...localstack-gcp-v1.2.0) (2026-03-09)


### Features

* **storage:** add experimental Google Cloud Storage support ([#26](https://github.com/gauthamchandra/localstack-gcp/issues/26)) ([2f725b3](https://github.com/gauthamchandra/localstack-gcp/commit/2f725b328c034dc94ba900d9e149c8636c887fa3))
* **tasks:** add App Engine, httpTarget, and location endpoint support ([#23](https://github.com/gauthamchandra/localstack-gcp/issues/23)) ([bd23b2a](https://github.com/gauthamchandra/localstack-gcp/commit/bd23b2af9f3f60f6de51e7a167a0167047266de7))
* **workflows:** add Cloud Workflows service emulation ([#24](https://github.com/gauthamchandra/localstack-gcp/issues/24)) ([de403cb](https://github.com/gauthamchandra/localstack-gcp/commit/de403cb376447ef54d56ed0c911d1d3e0a6f4d5f))

## [1.1.0](https://github.com/gauthamchandra/localstack-gcp/compare/localstack-gcp-v1.0.0...localstack-gcp-v1.1.0) (2026-03-08)


### Features

* add automatic semantic versioning with release-please ([#15](https://github.com/gauthamchandra/localstack-gcp/issues/15)) ([6b66dcc](https://github.com/gauthamchandra/localstack-gcp/commit/6b66dccfd4b96cc94bc77ab666957962824f86ab))
* Add HTTP + gRPC layer and request routing logic ([#4](https://github.com/gauthamchandra/localstack-gcp/issues/4)) ([36f6a35](https://github.com/gauthamchandra/localstack-gcp/commit/36f6a3564039e73b0af58eb8c66987e2db67f91b))
* Add SQLite persistence layer ([#3](https://github.com/gauthamchandra/localstack-gcp/issues/3)) ([cfdecb3](https://github.com/gauthamchandra/localstack-gcp/commit/cfdecb3ccde0e86b48a23c8fcb2a84ba1f5bc79f))
* **audit:** add GCP compatibility audit infrastructure ([#16](https://github.com/gauthamchandra/localstack-gcp/issues/16)) ([33e22f3](https://github.com/gauthamchandra/localstack-gcp/commit/33e22f36a25f020a3aded42664ac8ac554f427cd))
* Scaffold app with a Bun Typescript application ([#2](https://github.com/gauthamchandra/localstack-gcp/issues/2)) ([581459a](https://github.com/gauthamchandra/localstack-gcp/commit/581459aa49e6076d4f2e11632d831d4d3fe2cd7c))
* **scheduler:** implement Google Cloud Scheduler service ([#6](https://github.com/gauthamchandra/localstack-gcp/issues/6)) ([1f926cc](https://github.com/gauthamchandra/localstack-gcp/commit/1f926ccabe9fbf99c3a223809a19ceb340712283))
* Setup Knip for unused dependency detection and simplify Husky hooks ([7002e64](https://github.com/gauthamchandra/localstack-gcp/commit/7002e643bdd1aafee6baf8fb786575de6af91adb))
* **tasks:** implement Google Cloud Tasks emulation service ([#11](https://github.com/gauthamchandra/localstack-gcp/issues/11)) ([20aca71](https://github.com/gauthamchandra/localstack-gcp/commit/20aca714cc3b197d285c2a63bc9860a7f8a8016c))


### Bug Fixes

* **ci:** add packages key to release-please config ([#17](https://github.com/gauthamchandra/localstack-gcp/issues/17)) ([4e185d1](https://github.com/gauthamchandra/localstack-gcp/commit/4e185d1bb483673359aaef39437e9cb9f0440f9d))
* **ci:** use GitHub App token for release-please ([#19](https://github.com/gauthamchandra/localstack-gcp/issues/19)) ([1c34bdf](https://github.com/gauthamchandra/localstack-gcp/commit/1c34bdf5ac849e213c706de20fbc8e7bcc309f7e))
* **tasks:** fix queue ID parsing and polish Cloud Tasks emulation ([#14](https://github.com/gauthamchandra/localstack-gcp/issues/14)) ([8f0ed38](https://github.com/gauthamchandra/localstack-gcp/commit/8f0ed3871a379e32e5455caf087ba8ebe89a83e0))
