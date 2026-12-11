## [1.62.0](https://github.com/cpicpgx/cpic-data/compare/v1.61.0...v1.62.0) (2026-12-11)

### Features

* add data changes and DB export link to release notes ([e0fabc2](https://github.com/cpicpgx/cpic-data/commit/e0fabc2bd466735b7a4df21df48aa849306d86d2))
* add data changes to release notes at deploy time from the production DB ([bfe93de](https://github.com/cpicpgx/cpic-data/commit/bfe93de11b42916fe3f3e28f4df92bbb38d061d9))

### Bug Fixes

* accommodate single implication column for two-gene recommendations ([d74b3c0](https://github.com/cpicpgx/cpic-data/commit/d74b3c0a3c08f4a32232823ce967a32dd9e15fe8))
* make ChangelogExporter exit non-zero on failure without truncating data.tsv ([378b30c](https://github.com/cpicpgx/cpic-data/commit/378b30cfac38ad9dc2e27b6833d410418868a7bd))
* read date-formatted formula cells as dates instead of null ([9178631](https://github.com/cpicpgx/cpic-data/commit/9178631a7d192e05bb61f91147a9b180aa591524))
* use the public ClinPGx literature endpoint in lookupPublication ([8903d35](https://github.com/cpicpgx/cpic-data/commit/8903d359076e162269f5bf742049ab4dfa3687bd))
* use the real release version and URL in the Ghost release post ([f13dc43](https://github.com/cpicpgx/cpic-data/commit/f13dc432dca6801d736ac4a40b0e46dd53014b94))


Full DB export available: https://files.cpicpgx.org/data/database/cpic_db_dump-v1.62.0.sql.gz

## 1.61.0 (2026-10-26)

* feat: add "subjectsobserved" to the allele_frequency table ([2ba3b16](https://github.com/cpicpgx/cpic-data/commit/2ba3b16))
* feat: remove Notes tab from frequency files ([97b23d7](https://github.com/cpicpgx/cpic-data/commit/97b23d7))
* fix: fix a role granting bug when applying db migrations ([b6a8820](https://github.com/cpicpgx/cpic-data/commit/b6a8820))
* fix: only write FrequencyCreator rows when there is data to write ([63208fb](https://github.com/cpicpgx/cpic-data/commit/63208fb))
* fix: show proper number format in frequency sheets ([ec74726](https://github.com/cpicpgx/cpic-data/commit/ec74726))
* chore: IDEA config ([daa5b7e](https://github.com/cpicpgx/cpic-data/commit/daa5b7e))
* chore: update GitHub actions ([97fa511](https://github.com/cpicpgx/cpic-data/commit/97fa511))
* chore: upgrade Flyway to 13.10.0 ([7f625fa](https://github.com/cpicpgx/cpic-data/commit/7f625fa))
* chore: upgrade to Java 25, Gradle 9, and Node 24 ([7caca3d](https://github.com/cpicpgx/cpic-data/commit/7caca3d))

## <small>1.60.1 (2026-08-12)</small>

* fix: fix parameters and queries in DB functions ([4b87330](https://github.com/cpicpgx/cpic-data/commit/4b87330)), closes [#51](https://github.com/cpicpgx/cpic-data/issues/51)

## 1.60.0 (2026-08-08)

* feat: add new action for publishing release notes to the blog ([2dd0efd](https://github.com/cpicpgx/cpic-data/commit/2dd0efd))
* feat: add support for pre-computed frequency loading in AlleleFrequencyImporter ([641e2e5](https://github.com/cpicpgx/cpic-data/commit/641e2e5))
* feat: change FrequencyCreator to use all single-position alleles ([ec19a03](https://github.com/cpicpgx/cpic-data/commit/ec19a03))
* feat: data update ([4aedcd7](https://github.com/cpicpgx/cpic-data/commit/4aedcd7))
* feat: data update ([693a2ee](https://github.com/cpicpgx/cpic-data/commit/693a2ee))
* chore: conventional commit config update ([884f605](https://github.com/cpicpgx/cpic-data/commit/884f605))
* fix: allow dip-phen for genes without ehrpriority ([0fc8129](https://github.com/cpicpgx/cpic-data/commit/0fc8129))
* fix: avoid possible divide by 0 error ([9620d7b](https://github.com/cpicpgx/cpic-data/commit/9620d7b))
* fix: change function names to use clinpgx instead of pharmgkb ([40c1514](https://github.com/cpicpgx/cpic-data/commit/40c1514))
* fix: fix data log ([34d808d](https://github.com/cpicpgx/cpic-data/commit/34d808d))
* fix: fix frequency collection bug in FrequencyCreator ([6748a17](https://github.com/cpicpgx/cpic-data/commit/6748a17))
* fix: improve performance for frequency export ([51a5da1](https://github.com/cpicpgx/cpic-data/commit/51a5da1))

## <small>1.59.1 (2026-06-18)</small>

* fix: data fix for RYR1 ([35a0eac](https://github.com/cpicpgx/cpic-data/commit/35a0eac))

## 1.59.0 (2026-06-17)

* fix: add db role grant to bootstrap script ([55654dd](https://github.com/cpicpgx/cpic-data/commit/55654dd))
* fix: fix bug when loading phenotype history ([68f83bb](https://github.com/cpicpgx/cpic-data/commit/68f83bb))
* fix: fix the FrequencyCalculator to use the new Frequency data structure and not aggregate allelels ([cb0d892](https://github.com/cpicpgx/cpic-data/commit/cb0d892))
* fix: stop polling PharmVar IDs on every deployment ([72e2d4a](https://github.com/cpicpgx/cpic-data/commit/72e2d4a))
* feat: add docs for coding agents ([7d88a8b](https://github.com/cpicpgx/cpic-data/commit/7d88a8b))
* feat: add task for dumping changelog ([bab9763](https://github.com/cpicpgx/cpic-data/commit/bab9763))
* feat: data update ([e4b6c9c](https://github.com/cpicpgx/cpic-data/commit/e4b6c9c))
* feat: new CYP2D6 allele ([5376d83](https://github.com/cpicpgx/cpic-data/commit/5376d83))
* feat: new CYP3A5 and NUDT15 alleles ([1751dc1](https://github.com/cpicpgx/cpic-data/commit/1751dc1))
* feat: ondansetron guideline update ([f7ea077](https://github.com/cpicpgx/cpic-data/commit/f7ea077))

## 1.58.0 (2026-05-14)

* feat: support "Retired" pairs and update peginterferon guideline data ([079f962](https://github.com/cpicpgx/cpic-data/commit/079f962))

## 1.57.0 (2026-05-12)

* feat: add change log import for phenotype files ([c45a659](https://github.com/cpicpgx/cpic-data/commit/c45a659))
* feat: add thiopurines correction PDF as supplement to publication ([0b72e64](https://github.com/cpicpgx/cpic-data/commit/0b72e64))
* feat: data update ([2a1c6ba](https://github.com/cpicpgx/cpic-data/commit/2a1c6ba))
* fix: fix bug in gene resource importer to handle PharmGKB ID correctly ([335e6c5](https://github.com/cpicpgx/cpic-data/commit/335e6c5))

## 1.56.0 (2026-05-01)

* feat: data update ([8c93ddd](https://github.com/cpicpgx/cpic-data/commit/8c93ddd))
* fix: fix PharmVar API usage ([c82da7c](https://github.com/cpicpgx/cpic-data/commit/c82da7c))

## 1.55.0 (2026-03-13)

* fix: change guideline links to clinpgx.org ([cb71681](https://github.com/cpicpgx/cpic-data/commit/cb71681))
* fix: more URL changes to clinpgx.org ([5ee5faf](https://github.com/cpicpgx/cpic-data/commit/5ee5faf))
* fix: remove NUDT15*2 from allele definitions file ([866edda](https://github.com/cpicpgx/cpic-data/commit/866edda))
* fix: rename pgkbcalevel to clinpgxlevel ([f957c58](https://github.com/cpicpgx/cpic-data/commit/f957c58))
* fix: update thiopurine recommendation files ([c26148d](https://github.com/cpicpgx/cpic-data/commit/c26148d))
* chore: remove data source config ([8b3e81c](https://github.com/cpicpgx/cpic-data/commit/8b3e81c))
* feat: convert PharmGKB references to ClinPGx ([333ef5d](https://github.com/cpicpgx/cpic-data/commit/333ef5d))
* feat: CYP2C19 allele definition update from PharmVar ([73637d1](https://github.com/cpicpgx/cpic-data/commit/73637d1))

## 1.54.0 (2026-02-04)

* fix: change command for exporting data change log ([0d0ba19](https://github.com/cpicpgx/cpic-data/commit/0d0ba19))
* feat: data update ([48c94f7](https://github.com/cpicpgx/cpic-data/commit/48c94f7))

## <small>1.53.2 (2025-10-28)</small>

* fix: updated to the correct NAT2 allele definition list ([b62dd20](https://github.com/cpicpgx/cpic-data/commit/b62dd20))

## <small>1.53.1 (2025-10-27)</small>

* fix: corrected c.930 allele in MT-RNR1 from A>G to G>A ([583fd18](https://github.com/cpicpgx/cpic-data/commit/583fd18))

## 1.53.0 (2025-10-20)

* chore: update dependencies ([c34e679](https://github.com/cpicpgx/cpic-data/commit/c34e679))
* feat: data update from PharmVar 6.2.17 ([a2f3d34](https://github.com/cpicpgx/cpic-data/commit/a2f3d34))

## 1.52.0 (2025-09-26)

* feat: data changes for NAT2-hydralazine ([f6311e5](https://github.com/cpicpgx/cpic-data/commit/f6311e5))
* chore: update PharmGKB API to ClinPGx API ([584329c](https://github.com/cpicpgx/cpic-data/commit/584329c))

## 1.51.0 (2025-09-08)

* feat: add flowchart link to hydralazine ([4c3ad8f](https://github.com/cpicpgx/cpic-data/commit/4c3ad8f))
* feat: move file deployment utilities and add image listing ([4707e96](https://github.com/cpicpgx/cpic-data/commit/4707e96))
* fix: allow guideline import without PMID ([ea40fa8](https://github.com/cpicpgx/cpic-data/commit/ea40fa8))

## 1.50.0 (2025-08-26)

* feat: allow import of CDS files in new format ([7f129a7](https://github.com/cpicpgx/cpic-data/commit/7f129a7))
* feat: data update ([bca3c14](https://github.com/cpicpgx/cpic-data/commit/bca3c14))
* fix: fix changelog export format ([2c00c2a](https://github.com/cpicpgx/cpic-data/commit/2c00c2a))

## 1.49.0 (2025-08-21)

* fix: fix problem with CI action ([cb614e0](https://github.com/cpicpgx/cpic-data/commit/cb614e0))
* fix: remove outdated publication "supplements" ([8b7b7d6](https://github.com/cpicpgx/cpic-data/commit/8b7b7d6))
* feat: update flyway dependency ([bfb413b](https://github.com/cpicpgx/cpic-data/commit/bfb413b))

## 1.48.0 (2025-08-13)

* feat: add ClinPGx guideline ID ([7d707d4](https://github.com/cpicpgx/cpic-data/commit/7d707d4))
* feat: add make task for getting stats ([0e8ad40](https://github.com/cpicpgx/cpic-data/commit/0e8ad40))
* feat: move data changelog exporter to java from node ([215eb77](https://github.com/cpicpgx/cpic-data/commit/215eb77))
* fix: add gene symbol prefix to phenotype column in gene CDS files ([27f7a75](https://github.com/cpicpgx/cpic-data/commit/27f7a75))
* fix: fix db-refresh make task ([e33eb81](https://github.com/cpicpgx/cpic-data/commit/e33eb81))
* fix: set time zone on DB connection ([bcc7126](https://github.com/cpicpgx/cpic-data/commit/bcc7126))

## 1.47.0 (2025-06-17)

* feat: data update from PharmVar 6.2.8 ([99bf586](https://github.com/cpicpgx/cpic-data/commit/99bf586))

## 1.46.0 (2025-05-30)

* feat: data update from PharmVar 6.2.7 ([41556df](https://github.com/cpicpgx/cpic-data/commit/41556df))

## 1.45.0 (2025-05-14)

* feat: data update from PharmVar 6.2.5 ([dc1cb47](https://github.com/cpicpgx/cpic-data/commit/dc1cb47))
* feat: new report for reporting stats ([b1b908b](https://github.com/cpicpgx/cpic-data/commit/b1b908b))
* fix: fix GitHub stats gathering ([99b4390](https://github.com/cpicpgx/cpic-data/commit/99b4390))

## 1.44.0 (2025-03-08)

* feat: data update for new NUDT15 allele from PharmVar v6.2.2 ([f7ae753](https://github.com/cpicpgx/cpic-data/commit/f7ae753))
* chore: dependency updates ([6cf4393](https://github.com/cpicpgx/cpic-data/commit/6cf4393))
* chore: IDEA config ([6705f89](https://github.com/cpicpgx/cpic-data/commit/6705f89))
* chore: update logo resources for new app versions ([8909f7c](https://github.com/cpicpgx/cpic-data/commit/8909f7c))
* fix: change definition of guideline_summary_view ([a846c38](https://github.com/cpicpgx/cpic-data/commit/a846c38))
* fix: change dip-phen file "change log" tab to "generated" ([2073924](https://github.com/cpicpgx/cpic-data/commit/2073924))
* fix: fix registering new alleles in function file that are NOT just gene duplications ([4105dd8](https://github.com/cpicpgx/cpic-data/commit/4105dd8))
* docs: update clinvar docs ([8811b0a](https://github.com/cpicpgx/cpic-data/commit/8811b0a))

## [1.43.0](https://github.com/cpicpgx/cpic-data/compare/v1.42.3...v1.43.0) (2024-11-05)


### Features

* data update for CYP2D6 PharmVar allele definition data ([4dd3431](https://github.com/cpicpgx/cpic-data/commit/4dd343124cc02d39f6c708409e1e4ad203bc54b9))

## [1.42.3](https://github.com/cpicpgx/cpic-data/compare/v1.42.2...v1.42.3) (2024-10-18)


### Bug Fixes

* data update for CYP2D6 frequency data ([a7fe577](https://github.com/cpicpgx/cpic-data/commit/a7fe577d64a7f0604efd42f0ad481c24214abae7))

## [1.42.2](https://github.com/cpicpgx/cpic-data/compare/v1.42.1...v1.42.2) (2024-10-16)


### Bug Fixes

* data update for CYP2D6 frequency data ([15a7795](https://github.com/cpicpgx/cpic-data/commit/15a779547f7596b212447de46a1f00200f21b511))

## [1.42.1](https://github.com/cpicpgx/cpic-data/compare/v1.42.0...v1.42.1) (2024-10-16)


### Bug Fixes

* data update for CYP2D6 frequency data ([2c0f4d4](https://github.com/cpicpgx/cpic-data/commit/2c0f4d4b6c36d354f4d7724641a65b6c2dcb9286))

## [1.42.0](https://github.com/cpicpgx/cpic-data/compare/v1.41.0...v1.42.0) (2024-10-03)


### Features

* data update for CYP2D6 PharmVar data ([03ffcf9](https://github.com/cpicpgx/cpic-data/commit/03ffcf91ecb01eb0cb93054af46995400f89e8b1))


### Bug Fixes

* make allele-level frequencies consistent between views and export ([cf542df](https://github.com/cpicpgx/cpic-data/commit/cf542dff2ffc151b6fc524cf6e80c0510166af2a))

## [1.41.0](https://github.com/cpicpgx/cpic-data/compare/v1.40.1...v1.41.0) (2024-07-25)


### Features

* data update for new beta-blocker and methadone guidelines ([fc3d153](https://github.com/cpicpgx/cpic-data/commit/fc3d153d71519eb1c86ed39c2636bc96fea39bb7))

## [1.40.1](https://github.com/cpicpgx/cpic-data/compare/v1.40.0...v1.40.1) (2024-07-11)


### Bug Fixes

* fix bug when iterating through alleles for frequency import ([e2e2ce5](https://github.com/cpicpgx/cpic-data/commit/e2e2ce5953559583d2978550e3ff9a3779c1ea49))
* restrict file templates for non-rec genes in GuidelineStarterPack ([e9222f4](https://github.com/cpicpgx/cpic-data/commit/e9222f404fefe0f297ce25c85a0b5ac2f2659868))
* update JSON props for PharmGKB API ([3db41a4](https://github.com/cpicpgx/cpic-data/commit/3db41a4073b3c85dded20f3821607380e5b174a2))

## [1.40.0](https://github.com/cpicpgx/cpic-data/compare/v1.39.0...v1.40.0) (2024-05-10)


### Features

* add column definition sheet to function files ([4c7cec2](https://github.com/cpicpgx/cpic-data/commit/4c7cec2ebb9c98f46dd840bf0637dacc8d801067))
* add deployed release tag to change_log table and update view ([7b1d29d](https://github.com/cpicpgx/cpic-data/commit/7b1d29d99c4f50692f0179921c5a486b9c62d5ac))
* add new CPIC DB size stat ([519514b](https://github.com/cpicpgx/cpic-data/commit/519514b6e2d6fb6110e56d3426c3d261f86fce8b))


### Bug Fixes

* fix github actions config ([fbf2a46](https://github.com/cpicpgx/cpic-data/commit/fbf2a4684cb92d6346680e60a1cff12a08ca75b7))
* fix import of AS genes in test alert files ([d84eb7d](https://github.com/cpicpgx/cpic-data/commit/d84eb7d327c03222b52cb6b78ce25506168d13c5))

## [1.39.0](https://github.com/cpicpgx/cpic-data/compare/v1.38.0...v1.39.0) (2024-03-28)


### Features

* add an "unversioned" DB dump file to S3 on release ([7729a56](https://github.com/cpicpgx/cpic-data/commit/7729a566f33c5561881147722633c57ecef4ec4b))


### Bug Fixes

* fix allele definition export ordering ([39f50e7](https://github.com/cpicpgx/cpic-data/commit/39f50e74d861e61bb093fb70efa0eb88c35d407e))

## [1.38.0](https://github.com/cpicpgx/cpic-data/compare/v1.37.0...v1.38.0) (2024-02-15)


### Features

* data update ([76752d3](https://github.com/cpicpgx/cpic-data/commit/76752d3cb891f6f38f3c002c5399e9f6d1bda75e))


### Bug Fixes

* fix handling of null SQL array values ([2a1efa1](https://github.com/cpicpgx/cpic-data/commit/2a1efa1b68512d6f256add962ee42cc1735c894d))

## [1.37.0](https://github.com/cpicpgx/cpic-data/compare/v1.36.0...v1.37.0) (2024-01-12)


### Features

* data update (DPYD allele update) ([5c7f22d](https://github.com/cpicpgx/cpic-data/commit/5c7f22d1f256de0176734f4ae34257cc59b65d54))


### Bug Fixes

* change default DB for node connections ([ae55792](https://github.com/cpicpgx/cpic-data/commit/ae55792172d1dc6ad17aca1dc4b8883f1ccfc56a))
* fix permissions for recommendation DB functions ([f827394](https://github.com/cpicpgx/cpic-data/commit/f8273944927428e168cb75b732e5d11c7635ee67))

## [1.36.0](https://github.com/cpicpgx/cpic-data/compare/v1.35.0...v1.36.0) (2023-12-21)


### Features

* data update (MT-RNR1 allele name update) ([f1c62ac](https://github.com/cpicpgx/cpic-data/commit/f1c62ac1443c0f7ea0affa76005e56a189d1f0a2))


### Bug Fixes

* remove typo ([f40f6f6](https://github.com/cpicpgx/cpic-data/commit/f40f6f64a1d4071a95cf16cae46b5c093ab9d146))
* specify DB user for dump script ([0a1fd9c](https://github.com/cpicpgx/cpic-data/commit/0a1fd9cdeb0d37f3a95ed73bbcfb5c0bd5f4f8b2))

## [1.35.0](https://github.com/cpicpgx/cpic-data/compare/v1.34.0...v1.35.0) (2023-12-18)


### Features

* data update ([040a58a](https://github.com/cpicpgx/cpic-data/commit/040a58a7003834f4c912e43556caddf2360d951b))


### Bug Fixes

* fix importing of notes in the allele function files ([b019f78](https://github.com/cpicpgx/cpic-data/commit/b019f78c3d6e26ef5caa943db0dc83167071b442))

## [1.34.0](https://github.com/cpicpgx/cpic-data/compare/v1.33.0...v1.34.0) (2023-12-15)


### Features

* add pediatric warfarin diagram ([926a4ff](https://github.com/cpicpgx/cpic-data/commit/926a4ffccd2be7719a033f81f7d1103f55a404e8))
* data update ([a5b08bf](https://github.com/cpicpgx/cpic-data/commit/a5b08bff0bb0837b7ede963aa311086c16a864d1))
* write notes tab to diplotype-phenotype file ([2b68dc7](https://github.com/cpicpgx/cpic-data/commit/2b68dc7bad1844ebf2f1f06fd5ee4cace4e08b2e))


### Bug Fixes

* change to use gnomad genome instead of exome ([a76438e](https://github.com/cpicpgx/cpic-data/commit/a76438e0a6b19e216a3ba7ca9ffd583963d1fa5a))
* export gene names with phenotype values in excel files ([443f3ef](https://github.com/cpicpgx/cpic-data/commit/443f3ef9fd6a654575a66cfc1a8eeaab06e4acca))
* fix bad pattern for "Indeterminate" detection ([a49d208](https://github.com/cpicpgx/cpic-data/commit/a49d208a21083e669b4cbd719007919f3a2e3020))
* fix import of clinvar submission data ([2a66ee0](https://github.com/cpicpgx/cpic-data/commit/2a66ee097bb72062faccefe771a24be06ce9ed79))
* fix typo in warfarin diagram ([60c7f6c](https://github.com/cpicpgx/cpic-data/commit/60c7f6c3bf768b98054f703ced9a043329450cfb))
* fix warfarin diagram ([7bda6db](https://github.com/cpicpgx/cpic-data/commit/7bda6db219b31825ea6db0b12b07173a1df1755a)), closes [PharmGKB/PharmCAT#164](https://github.com/PharmGKB/PharmCAT/issues/164)

## [1.33.0](https://github.com/cpicpgx/cpic-data/compare/v1.32.0...v1.33.0) (2023-10-24)


### Features

* data update ([bcff6b5](https://github.com/cpicpgx/cpic-data/commit/bcff6b5869918e29d16dcd98d86a5829285315f9))


### Bug Fixes

* import change log messages from PairDiffImporter ([2e63a7f](https://github.com/cpicpgx/cpic-data/commit/2e63a7f6167e9660d06f6c5e4586794ba5e17101))

## [1.32.0](https://github.com/cpicpgx/cpic-data/compare/v1.31.1...v1.32.0) (2023-10-03)


### Features

* data update ([a8b3919](https://github.com/cpicpgx/cpic-data/commit/a8b39190933783e2b2b36a23d37669b215caa62a))


### Bug Fixes

* make DB name a variable in make script ([7ab056a](https://github.com/cpicpgx/cpic-data/commit/7ab056a7f30575737dc1a741bbe78cbe8edb2cfd))

## [1.31.1](https://github.com/cpicpgx/cpic-data/compare/v1.31.0...v1.31.1) (2023-09-26)


### Bug Fixes

* data update ([fe47db0](https://github.com/cpicpgx/cpic-data/commit/fe47db01227056a029eb4c18ac78f4561aad6883))
* test for bad allele names on import ([6c70343](https://github.com/cpicpgx/cpic-data/commit/6c703439b79112fcf830a905fecd5e62e278745b))

## [1.31.0](https://github.com/cpicpgx/cpic-data/compare/v1.30.0...v1.31.0) (2023-09-01)


### Features

* data update ([8fa3542](https://github.com/cpicpgx/cpic-data/commit/8fa35420a86c238ee3bf4e78563a92a69ebf1fb8))


### Bug Fixes

* fix div by 0 error in frequency view ([f67ad17](https://github.com/cpicpgx/cpic-data/commit/f67ad17a8e21a709249e4e4401edc8a1c8471181))
* remove UGT1A1 *1 explicitly from frequency export ([f73ed0d](https://github.com/cpicpgx/cpic-data/commit/f73ed0dd1f04407c8588cd7b6b978b5e9c2f609a))

## [1.30.0](https://github.com/cpicpgx/cpic-data/compare/v1.29.0...v1.30.0) (2023-08-07)


### Features

* data update ([ec7b514](https://github.com/cpicpgx/cpic-data/commit/ec7b5144645424a1077f4f98fec4fca5b4c3f95f))

## [1.29.0](https://github.com/cpicpgx/cpic-data/compare/v1.28.0...v1.29.0) (2023-08-01)


### Features

* add script to dump file change log to data repo ([bf2b3a9](https://github.com/cpicpgx/cpic-data/commit/bf2b3a9a3556e6f16f778eaa172bd35e7672baf3))
* add script to write data changelog to TSV ([c00bd00](https://github.com/cpicpgx/cpic-data/commit/c00bd00462303797eb03ee05ee62b1e4c57ae8d8))
* data update ([ffe9f2c](https://github.com/cpicpgx/cpic-data/commit/ffe9f2c600ba5b1ddf4fcf79bb21b2ec13bb32ec))

## [1.28.0](https://github.com/cpicpgx/cpic-data/compare/v1.27.0...v1.28.0) (2023-07-14)


### Features

* RYR1 allele function update ([f4902d7](https://github.com/cpicpgx/cpic-data/commit/f4902d77e1e6d2d1f6b6e3b9fa99b8a33bb98e31))

## [1.27.0](https://github.com/cpicpgx/cpic-data/compare/v1.26.0...v1.27.0) (2023-07-13)


### Features

* update data - citalopram test alert file ([ed0fc5b](https://github.com/cpicpgx/cpic-data/commit/ed0fc5b9eaaddc41aaae70c1b08eb9070d18b5c5))

## [1.26.0](https://github.com/cpicpgx/cpic-data/compare/v1.25.0...v1.26.0) (2023-06-06)


### Features

* fix column headers in exported allele function file ([b0eedcd](https://github.com/cpicpgx/cpic-data/commit/b0eedcd5051c7f397e0d649effd35425c9855527))

## [1.25.0](https://github.com/cpicpgx/cpic-data/compare/v1.24.0...v1.25.0) (2023-04-13)


### Features

* add a warning when recommendation drugs do not have RxNorm coverage ([1901a53](https://github.com/cpicpgx/cpic-data/commit/1901a5355965f6ebc18d8f35cc7c3d0cd50b5dfd))
* add information for SSRI/SNRI guideline ([3f3e735](https://github.com/cpicpgx/cpic-data/commit/3f3e735ac3c0bcb7693eaae5bfe9494a03ccc977))
* include RxNorm CUI as explicit field in PharmCAT drug data ([49d0e4a](https://github.com/cpicpgx/cpic-data/commit/49d0e4ac39c6fe05366b8d51765b46c780aa60cf))

## [1.24.0](https://github.com/cpicpgx/cpic-data/compare/v1.23.1...v1.24.0) (2023-03-23)


### Features

* flag for diplotype/phenotype frequencies in gene table ([87fb407](https://github.com/cpicpgx/cpic-data/commit/87fb4078171138f9ab0eaaa0c3edb978bb375756))


### Bug Fixes

* expand the list of genes to not display diplotype/phenotype frequencies for ([3361c17](https://github.com/cpicpgx/cpic-data/commit/3361c172ed157bd33fdbea4e61e967b87a837570))
* fix bad pg_dump arg in dump script ([3af3eee](https://github.com/cpicpgx/cpic-data/commit/3af3eee2a459c217f51697a316f3d61755aab8f3)), closes [#22](https://github.com/cpicpgx/cpic-data/issues/22)
* remove usage of non-existent script ([503d4ef](https://github.com/cpicpgx/cpic-data/commit/503d4ef9715c939a92fd20335ad5d160c185b098))

## [1.23.1](https://github.com/cpicpgx/cpic-data/compare/v1.23.0...v1.23.1) (2023-03-10)


### Bug Fixes

* add parser for notes sheet in test alert file ([d0749e7](https://github.com/cpicpgx/cpic-data/commit/d0749e74ac8912dcf29e94efe1e258f2ad329981))

## [1.23.0](https://github.com/cpicpgx/cpic-data/compare/v1.22.2...v1.23.0) (2023-02-28)


### Features

* add dosing info, alt drug, and other prescribing tags to recommendations ([88c10de](https://github.com/cpicpgx/cpic-data/commit/88c10deb113969fd21a7585931b90e27e908b697))


### Bug Fixes

* add a check for expected genes in recommendation files ([f307e2d](https://github.com/cpicpgx/cpic-data/commit/f307e2d8aa62e5ee11c33d50bab3e40decdefa2f))

## [1.22.2](https://github.com/cpicpgx/cpic-data/compare/v1.22.1...v1.22.2) (2023-02-03)


### Bug Fixes

* fix frequency exporter to not show null allele data ([79745ba](https://github.com/cpicpgx/cpic-data/commit/79745babc90d6f6083b17bc4efafbacc03ed2efe))

## [1.22.1](https://github.com/cpicpgx/cpic-data/compare/v1.22.0...v1.22.1) (2023-01-31)


### Bug Fixes

* properly encode spaces in filenames uploaded to S3 ([1394d80](https://github.com/cpicpgx/cpic-data/commit/1394d8037cd47f251c4e4cda175b9a5f3ab0d630))

## [1.22.0](https://github.com/cpicpgx/cpic-data/compare/v1.21.6...v1.22.0) (2023-01-27)


### Features

* add new make script for copying the DB ([e9ebb6a](https://github.com/cpicpgx/cpic-data/commit/e9ebb6ae372b7a79cfd8d47ff0a231d3fe4daacc))


### Bug Fixes

* data update ([277ceef](https://github.com/cpicpgx/cpic-data/commit/277ceef4778f98f569c43e2aac52d72d25a9a70f))

## [1.21.6](https://github.com/cpicpgx/cpic-data/compare/v1.21.5...v1.21.6) (2022-12-21)


### Bug Fixes

* data update ([c4dcd9d](https://github.com/cpicpgx/cpic-data/commit/c4dcd9d517ebdf66bdbd8e95295269439d4c49f1))

## [1.21.5](https://github.com/cpicpgx/cpic-data/compare/v1.21.4...v1.21.5) (2022-12-20)


### Bug Fixes

* update data ([2476a6c](https://github.com/cpicpgx/cpic-data/commit/2476a6ca40ef8482c1e5ac69d0af5259a66fea5e))

## [1.21.4](https://github.com/cpicpgx/cpic-data/compare/v1.21.3...v1.21.4) (2022-12-20)


### Bug Fixes

* update data ([3d23c05](https://github.com/cpicpgx/cpic-data/commit/3d23c055f997f6b02371090997b3901d839c5548))

## [1.21.3](https://github.com/cpicpgx/cpic-data/compare/v1.21.2...v1.21.3) (2022-10-31)


### Bug Fixes

* remove unneeded data caching scripts ([3cf620d](https://github.com/cpicpgx/cpic-data/commit/3cf620dafd92bc20ed5a4514826504ab870ef3ed))

## [1.21.2](https://github.com/cpicpgx/cpic-data/compare/v1.21.1...v1.21.2) (2022-10-24)


### Bug Fixes

* fix population summary stats on frequency export sheets ([d4c13f8](https://github.com/cpicpgx/cpic-data/commit/d4c13f880579ce05096e8f145d8a04d22b833166))

## [1.21.1](https://github.com/cpicpgx/cpic-data/compare/v1.21.0...v1.21.1) (2022-10-20)


### Bug Fixes

* do not generate diplotype/phenotype frequencies for x-linked genes ([8f4a7d9](https://github.com/cpicpgx/cpic-data/commit/8f4a7d91f218f53e0898cc84c3f88baad3d0f39e))
* normalize user-generated function descriptions ([ca8846d](https://github.com/cpicpgx/cpic-data/commit/ca8846d13ad31cfc5050c8d5230abe4a5bc996aa))
* put CYP4F2 *3 mention in warfarin diagram ([d0f57d4](https://github.com/cpicpgx/cpic-data/commit/d0f57d455f0f8684bdf26f30ef36b47cade1a0db))

## [1.21.0](https://github.com/cpicpgx/cpic-data/compare/v1.20.0...v1.21.0) (2022-10-04)


### Features

* add drug flowcharts for G6PD drugs ([42c750f](https://github.com/cpicpgx/cpic-data/commit/42c750fbb124249994f0ec199ac4d85f56b3d4ee))


### Bug Fixes

* add pointer to fosphenytoin flow chart ([f395963](https://github.com/cpicpgx/cpic-data/commit/f395963a486f5dfadd8276bc7dbe11a48a29afc3))
* fix ordering bug for variants in PharmCAT export ([795cafa](https://github.com/cpicpgx/cpic-data/commit/795cafa2846d692d034cb5d09133d69efe3853ea))
* standardize activity values and scores to always use decimal format ([4e458f4](https://github.com/cpicpgx/cpic-data/commit/4e458f49c42d8eb602e39e0cf7d3536c136d8746))

## [1.20.0](https://github.com/cpicpgx/cpic-data/compare/v1.19.1...v1.20.0) (2022-09-15)


### Features

* add import and export for a guideline data ([c9f2be2](https://github.com/cpicpgx/cpic-data/commit/c9f2be2205fd4eb8fde356786b96ba18edacd108))
* change reference prop for allele_definition and add inferredFrequency prop for allele ([b98ccba](https://github.com/cpicpgx/cpic-data/commit/b98ccbad0b412324d7db35cb921c598135950926))


### Bug Fixes

* base the imported drug name off of PharmGKB ([e417eea](https://github.com/cpicpgx/cpic-data/commit/e417eea426dae72d89b0d47887d5c72bf029ea2d))
* create directory if it doesn't already exist ([5059eac](https://github.com/cpicpgx/cpic-data/commit/5059eacea73fd635571142555caff6637ae92823))
* fix custom directory support ([036c8ae](https://github.com/cpicpgx/cpic-data/commit/036c8ae586eb1d8191461a28423c288cfe11004a))
* fix directory name ([3f9bdd0](https://github.com/cpicpgx/cpic-data/commit/3f9bdd022f93cd25dc483ee9bb1eb7ff33900406))
* fix NPE from change to BigDecimal ([faf86ec](https://github.com/cpicpgx/cpic-data/commit/faf86ecd396348f3c92876b333df6f2c34575171))
* fix ordering of data in guideline export class ([c0daf38](https://github.com/cpicpgx/cpic-data/commit/c0daf38f957cc6dada81e7fb0c6a94887ef70c5f))
* fix pharmcat files to use new "matchesreferencesequence" field ([17ad5e9](https://github.com/cpicpgx/cpic-data/commit/17ad5e96a85f63293953881f60380ff63fcc9da3))
* include PharmGKB ID update in gene resource import ([f10a6f3](https://github.com/cpicpgx/cpic-data/commit/f10a6f30ffdd94aa4a663815f6b668ef12e1a614))
* make recommendation drug lookup more forgiving ([8a99f92](https://github.com/cpicpgx/cpic-data/commit/8a99f92bbaeaae1011b5f234fb2c8f536435488e))
* more validation when importing guidelines and pairs ([8467442](https://github.com/cpicpgx/cpic-data/commit/8467442549d57f70dd61b472c44d913aead7f0b7))
* remove bloated, unused description field in pharmcat gene_phenotypes.json file ([b335a7b](https://github.com/cpicpgx/cpic-data/commit/b335a7b1dd6355de7d0d3cbf6bc92c67fafc117b))
* remove unused and redundant view ([19abe9a](https://github.com/cpicpgx/cpic-data/commit/19abe9aa40c488ca00165bce45e15408fb50c94a))
* stop including inserts file with CPIC release ([9ab357c](https://github.com/cpicpgx/cpic-data/commit/9ab357c00ad9033613063b7ddb198aadeb15ea0f))
* use BigDecimal to avoid precision loss ([5dfc6af](https://github.com/cpicpgx/cpic-data/commit/5dfc6affda427fa2845f003d2b1517620000a3e9))

## [1.19.1](https://github.com/cpicpgx/cpic-data/compare/v1.19.0...v1.19.1) (2022-08-25)


### Bug Fixes

* clear out old dump directory before creating new dump ([4d7d85a](https://github.com/cpicpgx/cpic-data/commit/4d7d85ac1a29e5f9d5c20a6540d03f1385b03213))
* create directory if it doesn't already exist ([3bf8e15](https://github.com/cpicpgx/cpic-data/commit/3bf8e158fd342ee86be3f36dcafa0a1d4f0fd29f))

## [1.19.0](https://github.com/cpicpgx/cpic-data/compare/v1.18.0...v1.19.0) (2022-08-16)


### Features

* add activity values to phenotype PharmCAT output ([83fdafe](https://github.com/cpicpgx/cpic-data/commit/83fdafedfd633c8fa55d674b6d292424fff17327))
* add statistics gathering code and database table ([0ff01d2](https://github.com/cpicpgx/cpic-data/commit/0ff01d2403662348df2368cfbb4dbff31f9abbdf))


### Bug Fixes

* add db bootstrap script and db-init make task ([6db458d](https://github.com/cpicpgx/cpic-data/commit/6db458d3f74dba39289c8220ad08c7c96fcbaed2))
* change node to load environment data from env file ([4ce7bdf](https://github.com/cpicpgx/cpic-data/commit/4ce7bdf5700d66958bdff1794d1f263d4a1b8343))
* fix gradle permissions on unix ([a643fe8](https://github.com/cpicpgx/cpic-data/commit/a643fe86fc008c93b117a79c0d94cfbbc7916c81))
* fix startup problems ([e2b0f8a](https://github.com/cpicpgx/cpic-data/commit/e2b0f8af9c35040ca90f3bb3f34f0d296c99eead))
* move node env config so it loads properly ([71d205c](https://github.com/cpicpgx/cpic-data/commit/71d205c89c27b7102a2417e2d3abb378564c78ca))

## [1.18.0](https://github.com/cpicpgx/cpic-data/compare/v1.17.0...v1.18.0) (2022-06-10)


### Features

* add guidelineurl to the pharmgkb_recommentation function ([65902c0](https://github.com/cpicpgx/cpic-data/commit/65902c0d3277d5c39c6f4c85effd5de4c3c965fa))


### Bug Fixes

* add Pair data loading back to DataImport ([0afcaf9](https://github.com/cpicpgx/cpic-data/commit/0afcaf9b1556d5f3d52256b1d866e6163db807b0))
* add sanity check for column header formatting ([25228b4](https://github.com/cpicpgx/cpic-data/commit/25228b4feff91f50b20a668ef4b1dbfb8ca74ec4))
* configuration update ([d30e97d](https://github.com/cpicpgx/cpic-data/commit/d30e97d7b161a54dde22a3528aba959f198bcd4d))
* improve cli handling ([7a2bc0f](https://github.com/cpicpgx/cpic-data/commit/7a2bc0f005b5c8ced455c6ee00c7061382ad6dfa))
* use unicode instead of windows-1252 encoded characters ([d80bd2b](https://github.com/cpicpgx/cpic-data/commit/d80bd2b7246082376ec7848668cb4c46cf3f1d46))
