# Implementation status

Current increment covers parts of phases 1, 2 and 5. The original product scope is in PRODUCT_REQUIREMENTS.md.

- [x] Extend React Native 0.88.1 and retain the existing native identifiers and build setup. Use Timory for the launcher name.
- [x] Bootstrap OP-SQLite 19.0.7. Enable foreign keys, WAL, versioned SQL migrations and parameterized repository queries. Use SQLite for preferences because the existing iOS Swift Package Manager build rejected the mixed Swift/Objective-C++ MMKV and Nitro targets.
- [x] Provide local onboarding, system appearance, five bottom actions and a creation sheet.
- [x] Discover 154 offline catalogue ideas in 14 categories, save or unsave, create custom experiences and multiple lists, choose a lifetime, age, year or date target, manage shared memberships and per-experience checklists.
- [x] Complete and undo experiences with one linked achievement and SQL-computed list totals.
- [x] Create, edit, favourite, search, share as text and delete dated memories, milestones and journal entries. Browse manually entered places.
- [ ] Finish phase 1 navigation stacks, profile, theme overrides and onboarding screens. Direct versioned SQL is used in this increment. React Navigation handles bottom tabs. Drizzle and native stack routes are pending.
- [ ] Finish phase 2 catalogue descriptions, artwork, difficulty, featured filters, editable lists, individual deadlines and birth-date-based target calculations.
- [ ] Phase 3 vision generation contracts, mock jobs, image storage, selection, history, selection persistence and exports.
- [ ] Phase 4 remaining work includes video metadata, change subscriptions and automatic incremental updates.
- [ ] Phase 5 remaining work includes richer event grouping, video playback and Dream vs Reality.
- [ ] Phase 6 maps, insights, throwbacks, global search, notifications and graphical recap exports.
- [ ] Phase 7 security settings, OS backup policy review, biometric lock, portable backups, reset, processing queues and remote contracts.
- [ ] Phase 8 device benchmarks, accessibility audit, release builds, broader automated and Maestro tests.

## Validation

TypeScript, Jest repository tests with an in-memory SQLite database, Android debug assembly and an iOS Simulator debug build ran locally. Android installed on the API 37 emulator and reached the welcome screen. The iOS build used the existing Swift Package Manager configuration and the Xcode developer directory. Physical device and iOS runtime validation remain open. ESLint reports inline-style warnings.

## Next increment

Finish editable experience details and deadlines, then implement durable development-only vision generation and local file retention. Production-readiness requires the outstanding acceptance criteria in PRODUCT_REQUIREMENTS.md.

## Photo and map increment

Implemented on-demand still photo scanning, full and limited access paths, nullable GPS extraction, transactional checkpoints, paged galleries, individual photo viewing, automatic daily timeline entries, location groups and per-place albums. Places integrates the Google Maps Android SDK, an iOS native map, and cross-platform Google Maps links. Embedded Google tiles require a restricted Android key. See MEDIA_INDEXING.md for configuration and current limits. Video support, automatic incremental refresh and scalable viewport clustering remain open.

Android validation used a separate emulator and a synthetic geotagged JPEG. Granting selected-photo access indexed the fixture, opened its viewer, created a daily timeline entry and displayed its expected coordinate group. Opening Google Maps launched the Maps activity at the expected coordinates. Both native debug builds, TypeScript and five Jest tests passed. Android embedded map tiles require a configured key and have not been verified.

## Local attachments

Entries, experiences and bucket lists support ordered photo references and PDF or Word document references. The selected cover opens a full-screen photo viewer. Android emulator validation covered creating a milestone with a library photo and PDF, restarting Timory, reopening the photo, and launching the system PDF viewer. iOS Simulator compilation passed. Interactive iOS document-provider and Word-viewer validation remains open.
