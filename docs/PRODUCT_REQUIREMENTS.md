# TIMORY — Complete React Native Mobile Application

## 1. Role and objective

Act as a principal React Native engineer, senior Android and iOS engineer, software architect, database architect, product engineer and premium consumer mobile application designer.

Build a production-grade, scalable, maintainable, cross-platform B2C mobile application called **Timory**.

**App name:** Timory

**Primary tagline:** Dream it. Live it. Remember it.

**Secondary tagline:** Life happens. Keep it.

Timory is a personal life application that connects a user's past, present and future.

The application should help users:

- Automatically organize their entire life using existing photos and videos.
- Discover meaningful memories.
- Browse their life through a chronological timeline.
- Record important life milestones.
- Discover experiences they want to accomplish.
- Create personalized bucket lists.
- Generate AI-powered vision boards from their dreams and goals.
- Select their favourite generated vision board.
- Track progress toward life goals.
- Turn completed experiences into permanent timeline memories.
- Explore the places they have visited.
- Understand their life through personal insights.
- Share meaningful memories and achievements.

The three pillars of Timory are:

1. **My Timeline — The life I have lived.**
2. **My Bucket List — The life I want to live.**
3. **My Vision — The life I dream of.**

Timory must feel like a premium consumer lifestyle application, not a traditional productivity application, photo gallery, task manager or enterprise dashboard.

The application should be emotionally engaging, visually beautiful, privacy-focused and capable of operating with minimal backend infrastructure.

---

# 2. Core technical requirements

- Build using React Native Community CLI.
- Use TypeScript with strict mode.
- Support both Android and iOS.
- Maintain native Android and iOS projects.
- Do not use Expo or Expo Router.
- Use React Native New Architecture and Hermes where supported by the selected release.
- Follow a local-first architecture.
- Use SQLite as the primary source of truth.
- Use MMKV for lightweight preferences.
- Keep original photos and videos in the device photo library.
- Persist generated vision board images in the application filesystem.
- Do not require mandatory registration or authentication.
- Core application functionality must work offline.
- Internet access should only be required for explicitly online features, such as future backend enrichment, map tiles and vision board generation.
- Prepare frontend integration contracts for future backend functionality.
- Do not implement the actual backend in this phase.
- Do not directly integrate image generation provider APIs into the mobile application.
- Do not expose API keys or provider credentials in the application.

The application should be architected so that future backend functionality can be introduced without rewriting existing features or local persistence.

---

# 3. Project initialization

Inspect the existing repository before making changes.

If a React Native application already exists, extend its existing structure and configuration.

Otherwise, initialize a new application using the React Native Community CLI.

```bash
npx @react-native-community/cli@latest init Timory
```

Select a stable React Native release compatible with the required native libraries.

Configure:

- TypeScript strict mode.
- Android Gradle configuration.
- Kotlin.
- iOS Xcode configuration.
- Swift and supported native interop.
- CocoaPods.
- Hermes.
- React Native New Architecture.
- Metro.
- Babel.
- ESLint.
- Prettier.
- Jest.
- Development and release configurations.
- Environment-based feature flags.

Use `com.timory.app` as a provisional application identifier, configurable before production release.

Do not blindly install the latest versions of every dependency.

Verify:

- React Native compatibility.
- New Architecture compatibility.
- Peer dependencies.
- Android minimum SDK requirements.
- iOS minimum deployment target.
- Native build requirements.
- Library maintenance status.

Pin compatible dependency versions and maintain a lockfile.

---

# 4. Technology stack and libraries

Use the following libraries wherever compatible.

## Core

- `react-native`
- `typescript`
- `zustand`
- `@tanstack/react-query`
- `axios`
- `zod`
- `react-hook-form`
- `@hookform/resolvers`

## Navigation

- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`
- `react-native-screens`
- `react-native-safe-area-context`

## Database and persistence

- `@op-engineering/op-sqlite`
- `drizzle-orm`
- `drizzle-kit`
- `react-native-mmkv`
- `react-native-keychain`
- `react-native-file-access`
- `react-native-uuid`

## Gallery and media

- `@react-native-camera-roll/camera-roll`
- `react-native-image-picker`
- `react-native-permissions`
- `@d11/react-native-fast-image`
- `react-native-video`
- `@shopify/flash-list`
- `react-native-image-zoom-toolkit`
- `react-native-pager-view`

## UI and animations

- `react-native-reanimated`
- `react-native-gesture-handler`
- `@gorhom/bottom-sheet`
- `lucide-react-native`
- `react-native-svg`
- `@shopify/react-native-skia`
- `react-native-linear-gradient`
- `react-native-haptic-feedback`

## Calendar and dates

- `date-fns`
- `react-native-calendars`
- `@react-native-community/datetimepicker`

## Maps and charts

- `react-native-maps`
- `supercluster`
- `victory-native`

## Sharing, notifications and device utilities

- `react-native-share`
- `react-native-view-shot`
- `@notifee/react-native`
- `@react-native-community/netinfo`
- `@react-native-documents/picker`

## Testing and development

- `jest`
- `@testing-library/react-native`
- Maestro
- ESLint
- Prettier
- Husky
- lint-staged

Install additional peer dependencies such as Nitro Modules or Worklets when required by the selected library versions.

Install libraries incrementally when their corresponding features are implemented.

If a listed library is incompatible, unmaintained or unsuitable, choose a maintained alternative and document the decision.

Avoid installing multiple libraries for the same responsibility.

Prefer existing React Native APIs and installed dependencies before introducing additional libraries.

---

# 5. Application architecture

Follow a feature-first modular architecture.

Separate the following responsibilities:

1. Presentation layer.
2. Application and business logic.
3. Domain entities.
4. Repository interfaces.
5. Local database implementations.
6. Native device services.
7. Remote service contracts.
8. Infrastructure utilities.

Use the following suggested project structure:

```text
Timory/
├── android/
├── ios/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── providers/
│   │   ├── bootstrap/
│   │   └── config/
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx
│   │   ├── MainTabNavigator.tsx
│   │   ├── OnboardingNavigator.tsx
│   │   ├── navigationTypes.ts
│   │   └── linking.ts
│   │
│   ├── features/
│   │   ├── onboarding/
│   │   ├── timeline/
│   │   ├── memories/
│   │   ├── gallery/
│   │   ├── events/
│   │   ├── milestones/
│   │   ├── journal/
│   │   ├── bucket-list/
│   │   ├── vision-board/
│   │   ├── dream-vs-reality/
│   │   ├── places/
│   │   ├── insights/
│   │   ├── throwbacks/
│   │   ├── search/
│   │   ├── sharing/
│   │   ├── profile/
│   │   └── settings/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── forms/
│   │   ├── media/
│   │   └── feedback/
│   │
│   ├── database/
│   │   ├── client.ts
│   │   ├── schema/
│   │   ├── migrations/
│   │   ├── repositories/
│   │   ├── queries/
│   │   └── seeds/
│   │
│   ├── services/
│   │   ├── media-library/
│   │   ├── metadata/
│   │   ├── indexing/
│   │   ├── event-grouping/
│   │   ├── enrichment/
│   │   ├── vision-generation/
│   │   ├── geocoding/
│   │   ├── notifications/
│   │   ├── sharing/
│   │   ├── security/
│   │   └── backup/
│   │
│   ├── api/
│   │   ├── client/
│   │   ├── contracts/
│   │   ├── endpoints/
│   │   └── mocks/
│   │
│   ├── native/
│   │   ├── specs/
│   │   └── adapters/
│   │
│   ├── storage/
│   ├── stores/
│   ├── hooks/
│   ├── theme/
│   ├── constants/
│   ├── types/
│   └── utils/
│
├── assets/
│   ├── fonts/
│   ├── images/
│   ├── illustrations/
│   └── bucket-list/
│
├── tests/
├── maestro/
├── docs/
├── App.tsx
└── package.json
```

Each feature should own its specific screens, components, hooks, services, types, utilities and tests.

Follow these principles:

- Single responsibility.
- Composition over inheritance.
- Predictable state management.
- Reusable business logic.
- Repository-based database access.
- Explicit dependency boundaries.
- Strong typing.
- Minimal coupling.
- No unnecessary abstractions.
- No circular dependencies.

Do not access SQLite directly from presentation components.

Do not place business logic inside large screen components.

Use Zustand for shared UI state and transient application state.

Use SQLite as the authoritative source of persistent domain data.

Use TanStack Query for remote requests, asynchronous data management and targeted invalidation where appropriate.

Do not duplicate the entire SQLite database inside Zustand.

---

# 6. Visual identity and design system

Create a visually distinctive premium consumer application.

Take inspiration from the design quality of Apple Journal, Apple Photos, Pinterest, Airbnb and modern editorial lifestyle applications.

Do not copy their branding, assets or exact interfaces.

## Design principles

- Photography-first experience.
- Emotionally engaging visuals.
- Minimalist layouts.
- Editorial typography.
- Generous whitespace.
- Large, immersive cover images.
- Elegant rounded cards.
- Smooth native animations.
- Subtle shadows.
- Clear visual hierarchy.
- Consistent interactions.
- Beautiful empty states.
- Thoughtful micro-interactions.
- Minimal visual clutter.

Avoid making the application look like an enterprise dashboard.

## Light theme

```typescript
const lightColors = {
  background: '#FAF9F7',
  surface: '#FFFFFF',
  primary: '#7958D6',
  primarySoft: '#EEE9FC',
  textPrimary: '#191923',
  textSecondary: '#747481',
  border: '#E8E6ED',
  success: '#26966B',
  warning: '#E8A23D',
  error: '#DC5252',
};
```

## Dark theme

```typescript
const darkColors = {
  background: '#111116',
  surface: '#1C1C24',
  primary: '#AC97FF',
  primarySoft: '#302642',
  textPrimary: '#F5F5FA',
  textSecondary: '#A3A3B2',
  border: '#2D2D38',
  success: '#46B98C',
  warning: '#E8B35A',
  error: '#F16B6B',
};
```

Treat these colors as initial design tokens that may be refined to improve accessibility and visual quality.

Create centralized tokens for:

- Colors.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Elevation.
- Icon sizes.
- Animation durations.
- Screen padding.
- Z-index.

Support light, dark and system appearance modes.

Use native system fonts or appropriately licensed bundled fonts.

Use `StyleSheet` and centralized theme utilities.

## Reusable UI components

Create:

- AppText
- AppButton
- IconButton
- AppHeader
- ScreenContainer
- AppCard
- SearchBar
- MemoryCard
- TimelineEventCard
- BucketListCard
- ExperienceCard
- VisionBoardCard
- VisionBoardPreview
- AchievementCard
- ProgressCard
- PhotoGrid
- PhotoThumbnail
- CategoryChip
- FilterChip
- DateHeader
- SectionHeader
- StatCard
- BottomSheet
- EmptyState
- ErrorState
- LoadingSkeleton
- ProgressIndicator
- ConfirmationDialog
- PermissionCard
- Toast
- FloatingActionButton
- Checkbox
- LikeButton
- SegmentedControl

Support screen readers, accessible touch targets, dynamic font sizes, reduced motion and sufficient color contrast.

---

# 7. Navigation

Use React Navigation with native stack navigation and bottom tab navigation.

## Primary bottom navigation

1. Timeline.
2. Memories.
3. Create.
4. Places.
5. Bucket List.

The central Create action should open a bottom sheet instead of navigating to an empty screen.

The Create sheet should contain:

- Create memory.
- Create milestone.
- Write journal entry.
- Create bucket list.
- Add bucket list experience.
- Import photos.

Provide search and profile actions in relevant screen headers.

## Additional routes

- Onboarding.
- Event Details.
- Media Viewer.
- Create Event.
- Edit Event.
- Milestone Details.
- Journal Editor.
- Category Details.
- Location Details.
- Bucket List Home.
- Bucket List Creation.
- Bucket List Details.
- Experience Discovery.
- Experience Details.
- Create Custom Experience.
- Edit Experience.
- Complete Experience.
- Vision Board Generation.
- Vision Board Selection.
- Fullscreen Vision Board.
- Vision Board History.
- Dream vs Reality.
- Life Insights.
- Yearly Recap.
- On This Day.
- Global Search.
- Profile.
- Settings.
- Privacy.
- Gallery Indexing.
- Backup and Restore.

Create strongly typed navigation parameters.

Support native Android back navigation, iOS back gestures and modal presentation.

---

# 8. Onboarding

Build a premium onboarding experience.

Screens:

1. Welcome to Timory.
2. Explain the automatic life timeline.
3. Explain memories and photo organization.
4. Explain bucket lists and future goals.
5. Explain personalized vision boards.
6. Explain local-first privacy.
7. Optional profile setup.
8. Photo library permission request.
9. Initial indexing progress.

Example onboarding copy:

- Your life has a story.
- Rediscover the moments that made you.
- Dream about what comes next.
- Turn your dreams into memories.
- Your memories belong to you.

Allow the user to skip optional onboarding steps.

Collect optional profile information:

- Display name.
- Date of birth.
- Profile picture.

Do not require an email address, phone number or account.

Date of birth should only be used locally for age-based goals and relevant personal insights unless another explicit use is authorized.

Request photo library permissions after explaining their purpose.

Support full access, limited access, denied access and restricted access where applicable.

Users must be able to use bucket lists, journaling and manual milestones without granting photo permissions.

Persist onboarding completion in MMKV.

Do not block the application while gallery indexing is running.

---

# 9. Device photo library integration

Use CameraRoll for enumerating accessible device photos and videos.

Use Image Picker when the user explicitly selects individual photos or videos.

Use React Native Permissions to handle native permission states.

Create a `MediaLibraryService` interface with platform-specific implementations where necessary.

Responsibilities:

- Request photo library permissions.
- Inspect photo library permissions.
- Enumerate accessible photos and videos.
- Support pagination.
- Retrieve native asset identifiers.
- Retrieve available metadata.
- Resolve renderable local media references.
- Retrieve thumbnails.
- Detect library changes where supported.
- Handle limited access.
- Handle unavailable assets.
- Handle deleted assets.
- Handle cloud-only media.
- Support explicit media imports.

## Android requirements

Account for:

- Scoped storage.
- MediaStore.
- Content URIs.
- Android media permissions.
- Selected photo access.
- Original photo location access permissions where required.
- Platform-specific permission changes.

Use Android native APIs where existing React Native libraries cannot expose the required metadata reliably.

## iOS requirements

Account for:

- PhotoKit.
- PHAsset identifiers.
- Limited photo library permissions.
- iCloud-only assets.
- Photo library changes.
- Asset resource availability.
- Appropriate Info.plist permission descriptions.

Do not request live location permissions merely to read GPS coordinates from existing photos.

Do not request unnecessary broad filesystem permissions.

Verify Google Play and Apple App Store photo access requirements before release.

If custom native functionality is required, prefer typed Codegen TurboModules and supported Kotlin/Swift native interop.

---

# 10. Photo metadata extraction

Extract the following properties when available:

- Local media UUID.
- Native asset identifier.
- Media type.
- Filename.
- Original capture date and time.
- Creation timestamp.
- Modification timestamp.
- Timezone offset.
- Timestamp source.
- Latitude.
- Longitude.
- Width.
- Height.
- Duration.
- Orientation.
- MIME type.
- Favourite status.
- Album information.
- Selected EXIF metadata.

Use nullable fields for unavailable metadata.

Never fabricate missing properties.

Prefer reliable capture timestamps over modification timestamps.

Record the timestamp source.

Preserve original timezone information when available.

Do not assume historical photos were captured in the device's current timezone.

Handle screenshots, downloaded images, edited images and imported photos appropriately.

Maintain metadata provenance so the application can distinguish:

- Original metadata.
- Platform-provided metadata.
- Backend-enriched metadata.
- User-corrected information.

User corrections must take precedence over automated suggestions.

Do not read or decode full-resolution photos merely to retrieve basic metadata when a cheaper native operation is available.

Keep original photos and videos in the device gallery.

Do not copy the entire gallery into application storage.

Never store image bytes or Base64 image data inside SQLite.

---

# 11. Gallery indexing engine

Implement a resumable `GalleryIndexingService`.

Requirements:

- Paginated gallery enumeration.
- Configurable batch sizes.
- Bounded metadata extraction concurrency.
- Batch database transactions.
- Progress reporting.
- Pause and resume.
- Cancellation.
- Duplicate prevention.
- Idempotent indexing.
- Incremental indexing.
- Failed asset retries.
- Persistent indexing checkpoints.
- Recovery after application termination.
- Manual re-indexing.
- Foreground refresh.
- Library change detection where supported.

Do not block the UI during indexing.

Show indexed timeline content progressively.

The application must support galleries containing tens of thousands of photos and videos.

Use native asynchronous processing for expensive metadata operations where necessary.

Maintain a stable mapping between native asset identifiers and local media IDs.

Treat native asset identifiers as device- and library-scoped rather than globally permanent identifiers.

Distinguish:

- Available asset.
- Temporarily inaccessible asset.
- Cloud-only asset.
- Permission-restricted asset.
- Confirmed deleted asset.

Do not delete user-created memories simply because an associated photo becomes inaccessible.

Do not depend on unrestricted background execution.

Resume unfinished indexing when the application becomes active.

---

# 12. Local database architecture

Use OP-SQLite and Drizzle ORM.

Configure:

- Foreign key enforcement.
- WAL mode where supported.
- Versioned migrations.
- Parameterized queries.
- Appropriate indexes.
- Batch writes.
- Transactional multi-entity operations.
- Database integrity checks.

Use UUIDs for locally created entities.

Use consistent timestamp representations and preserve timezone provenance.

Use nullable fields for genuinely optional information.

## 12.1 media_assets

Store indexed photo and video metadata.

Fields:

- id
- native_asset_id
- library_scope
- media_type
- filename
- local_uri_hint
- thumbnail_cache_key
- captured_at
- original_capture_value
- created_at_source
- modified_at_source
- timezone_offset_minutes
- timestamp_source
- latitude
- longitude
- width
- height
- duration_ms
- orientation
- mime_type
- location_id
- metadata_json
- metadata_version
- availability_status
- enrichment_status
- is_favourite
- is_hidden
- indexed_at
- updated_at

Create a composite uniqueness constraint for library scope and native asset identifier.

Index captured_at, location_id, media_type and enrichment_status.

## 12.2 events

Store all timeline events.

Fields:

- id
- title
- description
- event_type
- source
- start_at
- end_at
- timezone_offset_minutes
- cover_media_id
- location_id
- grouping_key
- grouping_version
- confidence
- is_favourite
- is_hidden
- is_user_edited
- created_at
- updated_at

Supported event types:

- memory
- trip
- milestone
- celebration
- journal
- bucket_list_completion
- custom

Supported sources:

- local_automatic
- manual
- backend_suggestion
- bucket_list

## 12.3 event_media

Fields:

- event_id
- media_id
- sort_order
- added_at

Use a composite uniqueness constraint.

## 12.4 categories

Fields:

- id
- name
- slug
- icon
- color
- is_system
- created_at
- updated_at

## 12.5 event_categories

Fields:

- event_id
- category_id
- source
- confidence

## 12.6 tags

Fields:

- id
- name
- normalized_name
- created_at

## 12.7 event_tags

Fields:

- event_id
- tag_id
- source

## 12.8 media_tags

Fields:

- media_id
- tag_id
- source
- confidence

## 12.9 locations

Fields:

- id
- latitude
- longitude
- place_name
- locality
- city
- state
- country
- country_code
- geocoding_status
- geocoding_provider
- created_at
- updated_at

Allow manually entered named locations without requiring coordinates.

## 12.10 milestones

Fields:

- event_id
- milestone_type
- icon
- additional_details_json

Use event_id as the primary key and foreign key referencing events.

## 12.11 journal_entries

Fields:

- event_id
- content
- mood
- created_at
- updated_at

Use event_id as the primary key referencing events.

## 12.12 bucket_list_categories

Fields:

- id
- name
- slug
- description
- icon
- color
- sort_order

## 12.13 bucket_list_catalog

Store predefined discoverable experiences.

Fields:

- id
- slug
- title
- description
- category_id
- cover_image_key
- difficulty
- estimated_duration
- estimated_cost_band
- location_hint
- tags_json
- is_featured
- catalog_version
- sort_order

Use stable catalogue IDs.

Seed this table using bundled versioned JSON.

## 12.14 bucket_lists

Store user-created bucket lists.

Fields:

- id
- title
- description
- goal
- target_type
- target_age
- target_year
- target_date
- selected_vision_board_id
- custom_cover_media_id
- status
- revision
- sort_order
- created_at
- updated_at

Supported target types:

- age
- year
- date
- lifetime

Supported statuses:

- active
- completed
- archived

## 12.15 bucket_list_items

Store personal experiences and goals.

Fields:

- id
- catalog_item_id
- title
- description
- goal
- category_id
- cover_media_id
- target_type
- target_age
- target_year
- target_date
- priority
- status
- personal_notes
- completed_at
- completion_notes
- previous_status
- location_id
- linked_event_id
- is_custom
- is_favourite
- created_at
- updated_at

Supported statuses:

- saved
- planned
- in_progress
- completed
- archived

Supported priorities:

- low
- medium
- high

Use a uniqueness constraint for linked completion events.

Maintain a single personal experience for a liked catalogue entry unless the user explicitly creates a separate custom occurrence.

## 12.16 bucket_list_memberships

Associate personal experiences with bucket lists.

Fields:

- bucket_list_id
- bucket_list_item_id
- sort_order
- added_at

Use a composite primary key.

An experience may belong to multiple bucket lists.

Completing a shared experience should update progress across all associated lists without creating duplicate timeline events.

Users should also be able to save an experience without assigning it to a specific list.

## 12.17 bucket_list_media

Fields:

- bucket_list_item_id
- media_id
- sort_order
- added_at

## 12.18 bucket_list_checklist

Fields:

- id
- bucket_list_item_id
- title
- is_completed
- completed_at
- sort_order
- created_at
- updated_at

## 12.19 vision_boards

Store generated vision board variations.

Fields:

- id
- bucket_list_id
- generation_job_id
- style
- local_image_path
- remote_image_id
- remote_image_url
- remote_url_expires_at
- width
- height
- mime_type
- file_size
- generation_version
- bucket_list_revision
- is_favourite
- download_status
- created_at

Supported styles:

- aesthetic
- cinematic
- editorial
- custom

Maintain one authoritative selected vision board relationship per bucket list.

Validate that the selected board belongs to the corresponding bucket list.

## 12.20 vision_board_generation_jobs

Fields:

- id
- bucket_list_id
- remote_job_id
- idempotency_key
- request_payload
- bucket_list_revision
- status
- requested_image_count
- generated_image_count
- error_message
- retry_count
- next_retry_at
- created_at
- updated_at

Supported statuses:

- pending
- submitting
- queued
- generating
- downloading
- partially_completed
- completed
- failed
- cancelled

## 12.21 processing_queue

Store future metadata enrichment operations.

Fields:

- id
- entity_type
- entity_id
- operation_type
- payload_version
- payload_json
- idempotency_key
- status
- retry_count
- next_retry_at
- last_error
- created_at
- updated_at

## 12.22 indexing_state

Fields:

- id
- checkpoint_json
- status
- total_discovered
- total_processed
- total_failed
- last_completed_at
- updated_at

## 12.23 user_profile

Fields:

- id
- display_name
- date_of_birth
- avatar_reference
- created_at
- updated_at

## 12.24 user_overrides

Store explicit user corrections and exclusions.

Fields:

- id
- entity_type
- entity_id
- field_name
- override_value
- operation_type
- created_at
- updated_at

Use these records to preserve manual corrections, hidden memories and deleted automatic events during re-indexing and backend enrichment.

## Database requirements

Implement:

- Typed schemas.
- Relations.
- Versioned migrations.
- Repositories.
- Seed data.
- Foreign key constraints.
- Composite uniqueness constraints.
- Query indexes.
- Transactions.
- Targeted reactive updates.
- FTS5 search where supported.

Avoid cascading deletions that could accidentally remove shared experiences, original media references or manually created memories.

Document deletion policies and entity relationships.

---

# 13. Local storage strategy

Use SQLite for:

- Photos and video metadata.
- Timeline events.
- Memories.
- Milestones.
- Journal entries.
- Bucket lists.
- Personal experiences.
- Checklists.
- Vision board metadata.
- Generation jobs.
- Locations.
- Categories.
- Tags.
- Processing queues.

Use MMKV for:

- Onboarding completion.
- Theme preference.
- Notification preferences.
- Selected filters.
- Timeline display preferences.
- Last selected tab.
- App lock preference.
- Remote processing consent.
- Feature flags.
- Lightweight configuration.

Use Keychain for small sensitive secrets and future credentials.

Use the application filesystem for:

- Generated vision board images.
- Temporary thumbnails.
- Generated sharing cards.
- Backup files.
- Explicitly imported application-managed media when necessary.

Do not store large structured datasets inside MMKV.

Do not store original photo bytes or generated image bytes inside SQLite.

---

# 14. Automatic life timeline generation

Implement a deterministic local `EventGroupingService`.

The initial timeline must work without AI or backend connectivity.

Group media based on:

- Capture date.
- Temporal proximity.
- Geographic proximity when coordinates are available.
- Available metadata.

Use conservative grouping thresholds and make them configurable.

Create deterministic grouping keys.

Avoid duplicate events during re-indexing.

Example event titles:

- Memories from 5 December.
- A day in Bengaluru.
- December Memories.
- Weekend Memories.

Only use known information.

Do not claim to recognize birthdays, people, food, mountains, relationships or visual content from timestamps and GPS coordinates alone.

Support undated media in a dedicated collection.

Support:

- Automatic events.
- Manual memories.
- Event merging.
- Event splitting.
- Media reassignment.
- Cover photo selection.
- Date correction.
- Location correction.
- Category assignment.
- Event hiding.
- Event deletion.

Preserve manually edited events during future automatic processing.

Backend-generated groups should initially be suggestions, not destructive replacements of existing events.

---

# 15. Timeline screen

The Timeline should be the primary application experience.

Create a beautiful chronological feed of the user's life.

Include:

- Personalized greeting.
- On This Day preview.
- Chronological timeline.
- Sticky month and year headers.
- Large event cover photos.
- Event date.
- Event title.
- Location.
- Photo count.
- Categories.
- Favourite action.
- Event context menu.
- Gallery indexing progress.

Support views:

- Daily.
- Monthly.
- Yearly.
- All memories.

Support filters:

- Year.
- Date range.
- Category.
- Location.
- Event type.
- Favourites.
- Milestones.
- Bucket list achievements.
- Journal entries.

Provide jump-to-date navigation.

Use FlashList for efficient timeline rendering.

Use paginated SQLite queries.

Display completed bucket list goals as distinct achievement cards.

Provide loading, empty, error and permission-required states.

Do not make the timeline dependent on completion of the entire gallery scan.

---

# 16. Event details

Display:

- Immersive cover photo.
- Event title.
- Description.
- Date or date range.
- Location.
- Categories.
- Tags.
- Associated photo and video grid.
- Favourite action.
- Edit action.
- Share action.

Support:

- Adding media.
- Removing media associations.
- Changing the cover photo.
- Editing the title.
- Editing the description.
- Editing dates.
- Editing locations.
- Managing categories.
- Merging events.
- Splitting events.
- Hiding events.
- Deleting events.

Deleting an event from Timory must not delete original photos or videos from the device gallery.

---

# 17. Photo and video viewer

Build a premium fullscreen media viewer.

Features:

- Horizontal swipe navigation.
- Pinch-to-zoom.
- Double-tap zoom.
- Video playback.
- Photo metadata information sheet.
- Capture date and time.
- Location when known.
- Image dimensions.
- Favourite action.
- Share action.
- Hide from Timory.
- Associated timeline events.

Use native media references where supported.

Handle Android content URIs and iOS PhotoKit asset references correctly.

Verify that the selected image-rendering library can display these references.

Use a bounded thumbnail cache or native thumbnail adapter where needed.

Load full-resolution media only when necessary.

Handle unavailable and cloud-only media gracefully.

---

# 18. Memories screen

Build a visually rich photo discovery experience.

Sections:

- Recent memories.
- Favourite memories.
- On This Day.
- Monthly collections.
- Yearly collections.
- Smart categories.
- Trips.
- Life milestones.
- Completed bucket list experiences.
- Undated memories.

Default categories:

- Travel.
- Family.
- Relationships.
- Food.
- Fitness.
- Career.
- Education.
- Celebrations.
- Adventure.
- Achievements.
- Pets.
- Everyday Life.
- Nature.
- Other.
- Uncategorized.

Allow users to create custom categories and tags.

Allow manual category assignment.

Prepare the frontend to display future backend-generated category suggestions.

Do not incorrectly classify visual content using metadata alone.

---

# 19. Bucket List — primary product feature

The bucket list is a first-class feature of Timory.

It should help users discover meaningful experiences, create personalized life goals, visualize their desired future and turn accomplishments into timeline memories.

Create a Bucket List Home screen containing:

- My Bucket Lists.
- Discover Experiences.
- Saved Experiences.
- Completed Experiences.
- Upcoming Goals.
- Vision Boards.
- Overall Progress.

The experience should feel inspirational rather than like a conventional task management application.

---

# 20. Offline experience catalogue

Bundle an initial catalogue of at least 150 original, curated experiences.

The catalogue must work without internet access.

Use versioned JSON and stable experience identifiers.

Categories:

- Travel.
- Adventure.
- Fitness.
- Career.
- Financial.
- Relationships.
- Food.
- Lifestyle.
- Personal Growth.
- Learning.
- Creativity.
- Nature.
- Giving Back.
- Hobbies.

Example experiences:

- See the Northern Lights.
- Visit Japan during cherry blossom season.
- Travel solo internationally.
- Complete a Himalayan motorcycle trip.
- Visit every state in your country.
- Watch a sunrise from a mountain.
- Run a marathon.
- Learn a musical instrument.
- Read 100 books.
- Learn a new language.
- Write a book.
- Start a business.
- Buy a dream home.
- Take your parents on a vacation.
- Learn scuba diving.
- Sleep under the stars.
- Experience a hot air balloon ride.
- Learn a new cuisine.
- Complete a digital detox.
- Create a short film.
- Volunteer for a meaningful cause.
- Plant a tree.

Each catalogue entry should include:

- Stable ID.
- Title.
- Original description.
- Category.
- Tags.
- Difficulty.
- Optional duration estimate.
- Optional relative cost band.
- Optional location hint.
- Cover image reference.
- Featured status.

Do not scrape copyrighted content.

Use original descriptions and appropriately licensed, attributed or application-owned assets.

If suitable images are unavailable, use polished category illustrations.

Do not depend on remote image URLs for the offline catalogue.

Keep the initial catalogue evergreen so it does not require continuous editorial operations.

---

# 21. Discover Experiences screen

Create a Pinterest-inspired experience discovery interface.

Include:

- Featured experiences.
- Search.
- Category chips.
- Editorial collections.
- Two-column or masonry-style grid.
- Large inspirational images.
- Experience title.
- Category.
- Like button.
- Saved indicator.
- Completed indicator.

Use FlashList or an appropriate virtualized grid.

When the user likes an experience:

1. Create or reuse its personal experience record.
2. Mark it as saved or favourite.
3. Show it immediately in Saved Experiences.
4. Allow the user to optionally add it to a bucket list.

Do not create duplicate personal experience records on repeated taps.

Provide smooth heart animations and subtle haptic feedback.

Unliking a completed experience must not silently remove its completion history or timeline memory.

---

# 22. Personalized bucket list creation

Allow users to create multiple bucket lists.

Examples:

- Before I turn 30.
- My 2027 goals.
- My dream life.
- Adventures of a lifetime.
- Travel around the world.
- Financial freedom.
- Things to do with my family.

Build a multi-step creation flow.

## Step 1 — Define the vision

Collect:

- Bucket list title.
- Description.
- Overall goal.
- Optional custom cover.

Only the title is mandatory for saving a list.

Encourage descriptions and overall goals because they improve vision board personalization.

Example:

Title: Before I turn 30.

Description: Become financially independent, explore the world and experience more of life.

Overall goal: Live an adventurous, healthy and meaningful life.

## Step 2 — Define the target timeline

Support:

- Before a specific age.
- During a specific year.
- Before a specific date.
- Lifetime without a deadline.

Examples:

- Before age 30.
- By the end of 2027.
- Before 31 December 2030.
- Someday in my lifetime.

If the user's date of birth is available locally, calculate age-based target dates.

Do not require date of birth.

If date of birth is unavailable, display the target age without inventing an exact deadline.

Clearly distinguish list-level deadlines from individual goal deadlines.

## Step 3 — Add experiences

Allow users to:

- Browse the offline catalogue.
- Select liked experiences.
- Search experiences.
- Filter by category.
- Create custom experiences.
- Reorder experiences.
- Remove experiences.
- Set individual goals.
- Set individual deadlines.
- Assign priorities.

Support adding multiple experiences to the same bucket list.

Require at least one meaningful experience before requesting vision board generation.

## Step 4 — Review and save

Display:

- Bucket list title.
- Description.
- Overall goal.
- Target timeline.
- Selected experiences.
- Experience count.

Actions:

- Save Bucket List.
- Save and Generate My Vision.

Persist all information in SQLite before initiating any backend operation.

A generation failure must never result in lost bucket list data.

---

# 23. Individual bucket list experiences

Each experience should support:

- Title.
- Description.
- Specific goal.
- Category.
- Cover image.
- Target age, year or date.
- Priority.
- Personal notes.
- Optional location.
- Checklist.
- Associated photos or videos.
- Completion date.
- Completion reflection.

Support statuses:

- Saved.
- Planned.
- In progress.
- Completed.
- Archived.

Allow users to:

- Create custom experiences.
- Edit existing experiences.
- Add an experience to multiple lists.
- Remove an experience from a list.
- Reorder experiences.
- Favourite experiences.
- Set reminders.
- Complete experiences.
- Undo completion.

An experience should have one completion state shared across all lists to which it belongs.

Allow users to create separate occurrences explicitly if they want to accomplish a similar experience multiple times.

---

# 24. Checklists and planning

Allow experiences to contain optional subtasks.

Example:

Experience: Visit Japan.

Checklist:

- Save for the trip.
- Prepare travel documents.
- Book flights.
- Plan itinerary.
- Pack luggage.

Support:

- Create subtasks.
- Edit subtasks.
- Reorder subtasks.
- Delete subtasks.
- Tick off subtasks.
- Calculate checklist progress.

Completing all subtasks may suggest completing the experience.

Do not automatically mark the experience completed without user confirmation.

---

# 25. AI-generated vision boards — flagship feature

Create a feature named **My Vision**.

Every personalized bucket list should support generating a visual representation of its goals and desired future.

The vision board should represent the entire bucket list, not merely a randomly selected experience.

Example bucket list:

Title: Before I turn 30.

Goal: Build an adventurous, successful and meaningful life.

Experiences:

- Visit Japan.
- Buy my dream home.
- Build my own startup.
- Improve my fitness.
- See the Northern Lights.
- Take my parents on a world trip.

The future backend should receive relevant bucket list information and generate two or three personalized vision board images that visually represent these experiences.

The user should be able to choose their favourite image as the primary vision board.

The selected image becomes the visual identity and primary cover of the bucket list.

---

# 26. Vision board styles

Generate three variations by default.

## Aesthetic

Pinterest-inspired dream-life collage.

Characteristics:

- Warm visual palette.
- Scrapbook composition.
- Inspirational photography.
- Personal and emotional appearance.

## Cinematic

Immersive visual representation of the user's desired future.

Characteristics:

- Cinematic lighting.
- Rich colors.
- Dramatic composition.
- Aspirational environments.
- Premium visual atmosphere.

## Editorial

Minimalist premium magazine-style collage.

Characteristics:

- Clean composition.
- Elegant layout.
- Refined colors.
- Strong visual balance.
- Modern lifestyle aesthetic.

Use portrait 9:16 as the preferred vision board aspect ratio.

Allow the backend to return actual supported image dimensions.

The generation provider should focus on imagery rather than attempting to render extensive text.

Render titles, exact dates and progress information natively on the mobile application.

Do not present generated imagery as actual photographs of the user's life.

---

# 27. Vision board generation workflow

After the user saves a bucket list and selects Generate My Vision:

1. Validate the bucket list.
2. Explain the remote generation process.
3. Obtain explicit authorization to transmit relevant goal information.
4. Persist the generation request locally.
5. Submit an asynchronous backend request when backend integration is enabled.
6. Receive a generation job identifier.
7. Persist the remote job identifier.
8. Poll generation status.
9. Retrieve successful image variations.
10. Download the generated images.
11. Persist image metadata.
12. Show the vision board selection screen.
13. Allow the user to choose a favourite variation.
14. Save the selected board relationship locally.

Users must be able to navigate away while generation is in progress.

Do not block access to their bucket lists.

Previously generated vision boards must remain accessible offline.

New generation requires an internet connection.

---

# 28. Vision board generation progress screen

Create a beautiful generation experience.

Include:

- Bucket list title.
- Animated visual placeholder.
- Subtle gradients.
- Meaningful generation status messages.
- Available variation count when known.
- Continue Exploring action.
- Cancel action when supported.

Example messages:

- Preparing your vision.
- Bringing your dreams together.
- Creating your visual story.
- Your future is taking shape.
- Preparing your variations.
- Your vision is ready.

Do not display fabricated numerical progress.

Use indeterminate loading states unless the backend provides actual progress.

Support:

- Preparing.
- Submitting.
- Queued.
- Generating.
- Downloading.
- Partially completed.
- Completed.
- Failed.
- Cancelled.

Persist job state in SQLite.

Resume unfinished status checks after app restart or foreground activation.

Do not depend on unrestricted background execution.

---

# 29. Vision board selection screen

Create a dedicated `VisionBoardSelectionScreen`.

Display all successfully generated variations.

Features:

- Horizontal swiping using PagerView.
- Variation thumbnails.
- Fullscreen preview.
- Pinch-to-zoom.
- Double-tap zoom.
- Style labels.
- Selected variation indicator.
- Favourite action.
- Use as My Vision button.
- Regenerate button.
- Save for Later action.

Allow one primary vision board per bucket list.

Allow users to favourite additional variations.

Do not immediately delete alternative variations after the user selects one.

Allow users to switch between previous variations.

If generation produces only two of the requested three images, display the successful images and offer an appropriate recovery action.

Do not pretend failed images were successfully generated.

---

# 30. Vision board local file storage

Store generated images inside a persistent application-managed filesystem directory.

Suggested structure:

```text
app-data/
  vision-boards/
    bucket-list-id/
      generation-id/
        image-id.webp
```

Use the actual image file type and extension.

Use React Native File Access or a compatible filesystem library.

Requirements:

- Validate download response status.
- Validate supported content types.
- Enforce image file size limits.
- Download into temporary files.
- Move completed files into their final location.
- Store relative image paths where practical.
- Handle interrupted downloads.
- Retry failed downloads.
- Handle expired remote URLs.
- Clean up abandoned temporary files.

Do not use a temporary cache as the authoritative storage location.

Do not store image bytes in SQLite or MMKV.

Do not rely on expiring remote URLs for displaying previously downloaded images.

Retain successful variations within configured local storage limits.

Preserve the selected vision board until explicitly replaced or deleted.

---

# 31. Bucket list details and vision dashboard

Create a premium bucket list details screen.

The selected vision board should be the primary visual element.

Include:

- Large vision board.
- Bucket list title.
- Description.
- Overall goal.
- Target age, year or date.
- Remaining time when calculable.
- Total experiences.
- Completed experiences.
- Remaining experiences.
- Completion percentage.
- Animated progress indicator.
- Experience checklist.
- Add Experience action.
- Edit Bucket List action.
- View Alternative Visions action.
- Refresh My Vision action.
- Share Vision action.
- Export Wallpaper action.

Use fallback category imagery when no vision board exists.

Do not require a vision board for using a bucket list.

Do not display overdue goals in a judgmental manner.

Calculate progress using actual locally stored experience completion states.

A list with no experiences should have a defined empty progress state.

When every experience is completed, show a celebratory completed-list experience.

---

# 32. Completing bucket list experiences

Allow users to tick off experiences directly.

When an experience is marked completed, display an optional completion sheet.

Collect:

- Completion date.
- Completion notes.
- Associated photos.
- Associated videos.
- Optional location.
- Optional cover photo.
- Personal reflection.

Only confirmation is required.

Default the completion date to the current local date while allowing corrections.

On completion:

1. Update the experience status.
2. Store the completion date.
3. Update all associated bucket list progress values.
4. Create or reactivate exactly one linked timeline event.
5. Associate the selected real photos and videos.
6. Update life insights.
7. Trigger subtle haptic feedback.
8. Display a celebratory animation.

Use a SQLite transaction for these operations.

The timeline event type must be `bucket_list_completion`.

Do not create duplicate completion events.

Completion must work without photo permissions or internet access.

Do not trigger new AI image generation after completing an experience.

---

# 33. Undo completion

Allow users to undo an experience completion.

Requirements:

- Restore the previous active status.
- Preserve associated notes and media.
- Update progress across associated lists.
- Hide or retire the automatically generated completion event according to a documented reversible policy.

If the experience is completed again, reactivate or update the same linked event.

Do not generate a duplicate timeline event.

If the user has independently edited the linked timeline event, handle the conflict explicitly instead of silently deleting their memory.

---

# 34. Dream vs Reality

Create a unique feature called **Dream vs Reality**.

The objective is to connect the user's aspirational vision with actual photos from their completed experience.

For a completed bucket list experience, show:

- Original experience title.
- Original goal.
- Original target timeline.
- Associated aspirational vision board.
- Actual user-attached photos.
- Actual completion date.
- Personal reflection.

Label generated imagery as:

**The Dream**

Label actual user-attached photographs as:

**The Reality**

Do not imply that an entire collage is an exact visual representation of one individual experience.

Use a relevant generated image region only when meaningful and available; otherwise display the original board as broader context.

Allow users to generate a side-by-side share card locally.

Support square, portrait and story formats.

When an entire bucket list is completed, allow users to generate a **Dreams Fulfilled** recap using their real photos and completed experiences.

---

# 35. Vision board evolution

When a bucket list's title, description, overall goal, target or experiences change:

1. Save the updated data locally.
2. Increment its content revision.
3. Preserve previously generated images.
4. Mark existing boards as representing an earlier revision.
5. Offer an explicit Refresh My Vision action.

Changes to completion status alone should not increment the image-generation content revision.

Do not automatically regenerate images:

- After every edit.
- After completing an experience.
- After changing progress.
- After selecting another vision board.

Image generation introduces variable backend costs.

Regeneration must be an explicit user action.

Render current completion progress as a native overlay on the existing board.

When a generation response belongs to an older revision, preserve it as historical imagery instead of automatically replacing the current selected board.

If a personal experience is shared across lists, changes to its generation-relevant content should invalidate the relevant list revisions.

---

# 36. Vision board backend contracts

Do not implement the actual backend.

Create a `VisionBoardGenerationService` interface.

Implement:

- DisabledVisionBoardGenerationService.
- MockVisionBoardGenerationService.
- Integration-ready VisionBoardGenerationApiService.

Keep actual remote generation disabled until a configured backend exists.

Use Axios for future HTTP requests.

Use Zod for request and response validation.

Use TanStack Query for generation status polling.

Use durable local jobs for operations that must survive application restarts.

## Proposed generation request

Endpoint:

```text
POST /v1/vision-boards/generate
```

Example payload:

```json
{
  "schemaVersion": 1,
  "requestId": "request-uuid",
  "bucketListId": "bucket-list-uuid",
  "revision": 1,
  "title": "Before I turn 30",
  "description": "Live an adventurous and meaningful life",
  "goal": "Build the life I have always imagined",
  "target": {
    "type": "age",
    "age": 30
  },
  "items": [
    {
      "id": "item-1",
      "title": "Visit Japan",
      "description": "Experience cherry blossom season",
      "goal": "Explore Japanese culture",
      "category": "travel",
      "target": {
        "type": "year",
        "year": 2028
      }
    },
    {
      "id": "item-2",
      "title": "Buy my dream home",
      "description": "A beautiful modern home surrounded by nature",
      "goal": "Own a peaceful home",
      "category": "lifestyle"
    },
    {
      "id": "item-3",
      "title": "Build my startup",
      "description": "Create a successful technology business",
      "category": "career"
    }
  ],
  "generationOptions": {
    "imageCount": 3,
    "aspectRatio": "9:16",
    "styles": [
      "aesthetic",
      "cinematic",
      "editorial"
    ]
  }
}
```

Use an idempotency key for generation requests.

## Proposed initial response

HTTP 202 Accepted:

```json
{
  "jobId": "vision-job-uuid",
  "status": "queued",
  "requestedImageCount": 3
}
```

## Proposed job status endpoint

```text
GET /v1/vision-boards/jobs/{jobId}
```

Example completed response:

```json
{
  "jobId": "vision-job-uuid",
  "status": "completed",
  "bucketListRevision": 1,
  "images": [
    {
      "id": "image-1",
      "style": "aesthetic",
      "imageUrl": "<signed-image-url>",
      "width": 1080,
      "height": 1920,
      "mimeType": "image/webp"
    },
    {
      "id": "image-2",
      "style": "cinematic",
      "imageUrl": "<signed-image-url>",
      "width": 1080,
      "height": 1920,
      "mimeType": "image/webp"
    },
    {
      "id": "image-3",
      "style": "editorial",
      "imageUrl": "<signed-image-url>",
      "width": 1080,
      "height": 1920,
      "mimeType": "image/webp"
    }
  ]
}
```

These are provisional contracts for frontend integration readiness.

The actual backend implementation, authentication, provider selection, storage and billing will be designed separately.

Do not implement an image generation provider directly inside React Native.

## Generation privacy

Send only:

- Relevant bucket list title.
- Description.
- Goal.
- Target timeline.
- Selected experience information.
- Requested generation options.
- Pseudonymous identifiers.

Do not send:

- Original gallery photos.
- Original photo metadata.
- Date of birth.
- Device identifiers.
- Full profile information.
- Unrelated local data.
- Credentials.

Allow the user to review what information will be sent.

---

# 37. Future photo metadata and timeline backend integration

Prepare frontend contracts for future backend-powered:

- Reverse geocoding.
- Location enrichment.
- Metadata normalization.
- Intelligent event grouping.
- Trip detection.
- Category suggestions.
- Tag suggestions.
- Semantic event naming.
- Timeline enrichment.

Create interfaces:

- MetadataEnrichmentService.
- ReverseGeocodingService.
- MediaClassificationService.
- EventSuggestionService.
- TimelineEnrichmentService.

Use disabled and mock implementations in this frontend phase.

## Proposed metadata request

```typescript
interface MediaMetadataRequest {
  schemaVersion: number;
  requestId: string;

  assets: Array<{
    mediaId: string;
    mediaType: 'photo' | 'video';
    capturedAt: string | null;
    timezoneOffsetMinutes: number | null;
    timestampSource: string | null;
    latitude: number | null;
    longitude: number | null;
    width: number | null;
    height: number | null;
    durationMs: number | null;
    metadataVersion: number;
  }>;
}
```

## Proposed metadata response

```typescript
interface MediaEnrichmentResponse {
  schemaVersion: number;
  requestId: string;

  results: Array<{
    mediaId: string;
    status: 'completed' | 'failed';

    normalizedCapturedAt?: string;

    location?: {
      placeName?: string;
      locality?: string;
      city?: string;
      state?: string;
      country?: string;
      countryCode?: string;
    };

    suggestedCategories?: Array<{
      name: string;
      confidence: number;
    }>;

    suggestedTags?: Array<{
      name: string;
      confidence: number;
    }>;

    suggestedEventId?: string;
    processingVersion?: number;
  }>;
}
```

## Proposed timeline event suggestion

```typescript
interface TimelineEventSuggestion {
  suggestionId: string;
  title: string;
  description?: string;
  startAt: string;
  endAt?: string;
  mediaIds: string[];
  categories?: string[];
  tags?: string[];
  confidence?: number;
  processingVersion: number;

  location?: {
    latitude?: number;
    longitude?: number;
    city?: string;
    state?: string;
    country?: string;
  };
}
```

The application should validate backend responses and persist accepted enrichment results locally.

Treat server results as suggestions.

Preserve manual user edits.

Do not send local filesystem paths, native asset URIs, original filenames, unrestricted EXIF dumps or device identifiers.

Transmit precise photo coordinates only with explicit authorization.

Metadata alone cannot reliably classify visual photo content.

Define a separate optional interface for future image-content analysis.

Do not implement image uploads or visual classification in this phase.

The application must continue to generate a basic local timeline when backend enrichment is disabled.

---

# 38. Persistent backend processing queue

Implement durable local job processing.

Requirements:

- Batch processing.
- Persisted job state.
- Idempotency keys.
- Retry with exponential backoff.
- Network availability checks.
- Cancellation.
- Response validation.
- Transactional result application.
- Failed job inspection.
- Recovery after interruption.
- Processing version tracking.

Keep metadata enrichment jobs separate from vision generation jobs.

Do not create duplicate remote generation charges when retrying uncertain submissions.

Reuse the original idempotency key.

Separate:

- Retrying job status retrieval.
- Retrying an image download.
- Requesting a new image generation.

When a user revokes remote processing authorization, stop pending submissions and polling where applicable.

Do not make actual backend requests in the frontend-only production configuration.

---

# 39. Places and travel memories

Use React Native Maps and Supercluster.

Display available photo GPS coordinates on an interactive map.

Features:

- Clustered memory markers.
- Location preview cards.
- Photo thumbnails.
- Map and list modes.
- Location details.
- Associated photos.
- Location-based timeline.
- Date filters.
- Category filters.
- Known cities visited.
- Known countries visited.

Do not request live location permissions unnecessarily.

Do not fabricate named locations when only coordinates are available.

When map tiles are unavailable offline, provide a useful local location-list experience.

Do not claim that standard remote map tiles work fully offline.

Document map provider credentials, platform requirements and possible costs.

---

# 40. Life milestones

Allow users to manually record meaningful milestones.

Examples:

- First job.
- Promotion.
- Graduation.
- Wedding.
- Anniversary.
- First international trip.
- Buying a home.
- Buying a vehicle.
- Financial achievement.
- Fitness achievement.
- Personal achievement.
- Custom milestone.

Fields:

- Title.
- Description.
- Date.
- Optional end date.
- Category.
- Icon.
- Location.
- Associated media.
- Cover photo.
- Tags.

Represent milestones using the primary events table.

Do not create a separate competing timeline system.

---

# 41. Personal journal

Implement a simple private journal.

Features:

- Create text entries.
- Select entry date.
- Optional mood.
- Attach photos.
- Add tags.
- Edit entries.
- Delete entries.
- Search journal content.

Display journal entries within the user's life timeline.

Do not implement AI writing or cloud synchronization in this phase.

---

# 42. On This Day

Implement a local `ThrowbackService`.

Find memories from the same calendar date in previous years.

Support:

- One year ago.
- Two years ago.
- Multiple previous years.
- Monthly throwbacks.
- Favourite throwbacks.

Respect available capture timezone information.

Handle leap-day dates consistently.

Allow users to exclude hidden or unwanted memories from throwbacks.

Use local notifications when authorized.

Do not require a backend notification service.

---

# 43. Life insights

Create an elegant personal statistics screen.

Include:

- Total indexed photos.
- Total indexed videos.
- Total memories.
- Total milestones.
- Total journal entries.
- Favourite memories.
- Known cities visited.
- Known countries visited.
- Memories by month.
- Memories by year.
- Category distribution.
- Most visited known places.
- Total bucket lists.
- Total saved experiences.
- Total completed experiences.
- Overall experience completion percentage.
- Completed experiences by year.
- Completed experiences by category.
- Bucket list progress.
- Upcoming target dates.
- Recently completed goals.

Use SQL aggregation rather than loading every record into JavaScript.

Count shared personal experiences only once in global statistics.

Clearly distinguish available data from incomplete or unenriched information.

Do not imply photo-derived statistics represent every real-world experience.

---

# 44. Search

Implement global offline search.

Search across:

- Timeline events.
- Event descriptions.
- Memories.
- Tags.
- Categories.
- Journal entries.
- Milestones.
- Bucket lists.
- Personal experiences.
- Catalogue experiences.
- Known locations.
- Dates.
- Years.

Use SQLite FTS5 where supported.

Provide a suitable indexed fallback.

Support:

- Debounced input.
- Paginated results.
- Result grouping.
- Recent searches.
- Category filters.
- Date filters.

Do not implement remote semantic search or vector databases in this phase.

---

# 45. Sharing and exports

Allow users to create beautiful shareable content directly on the device.

Supported exports:

- Memory cards.
- Trip recaps.
- Milestone cards.
- Bucket list achievements.
- Vision boards.
- Vision board progress cards.
- Dream vs Reality cards.
- Monthly recaps.
- Yearly recaps.
- Dreams Fulfilled recaps.
- Photo collages.

Support:

- Square format.
- Portrait format.
- Story format.
- Wallpaper format.

Allow users to customize:

- Title.
- Cover photo.
- Date visibility.
- Location visibility.
- Theme.
- Progress visibility.
- Optional Timory branding.

Use Skia or ViewShot to generate exportable images locally.

Use React Native Share for native sharing.

Always provide a preview.

Do not upload sharing content to a server.

Exclude precise GPS metadata from generated share images by default.

Allow vision board images to be saved to the device for wallpaper use.

Do not promise automatic wallpaper setting on platforms where it is unsupported.

---

# 46. Notifications

Use Notifee for local notifications.

Support:

- On This Day memories.
- Bucket list target dates.
- Individual experience reminders.
- Upcoming milestones.
- Optional journal reminders.
- Monthly recap availability.

Request notification permission only when relevant functionality is enabled.

Provide granular notification preferences.

Cancel or reschedule obsolete notifications when goals or dates change.

Use native scheduling within platform limits.

Avoid excessive notifications.

Do not implement remote push notifications.

---

# 47. Profile and settings

## Profile

Display:

- Display name.
- Optional profile photo.
- Optional date of birth.
- Life summary.
- Bucket list progress.
- Completed experiences.
- Vision boards.
- Favourite memories.
- Life Insights shortcut.
- Settings shortcut.

## Settings

Include:

- Light, dark and system appearance.
- Photo library permissions.
- Gallery indexing status.
- Pause indexing.
- Resume indexing.
- Re-index gallery.
- Notification preferences.
- Hidden memories.
- Privacy settings.
- Remote metadata processing consent.
- Vision board generation consent.
- Optional biometric app lock.
- Storage usage.
- Vision board storage management.
- Clear thumbnail cache.
- Export data.
- Import backup.
- Reset application.
- About Timory.

---

# 48. Privacy and security

Privacy is a core selling point.

Requirements:

- No mandatory account.
- No original photo uploads.
- No remote photo metadata transfer without authorization.
- No remote bucket list transfer without authorization.
- No hidden analytics SDKs.
- No unnecessary permissions.
- No precise GPS information in logs.
- No personal descriptions in crash reports by default.
- No image generation provider API keys inside the application.
- Optional biometric application lock.
- Secure storage for small secrets.
- User-controlled local data deletion.

Document the database encryption and operating-system file protection strategy.

Do not claim biometric application locking automatically encrypts the SQLite database.

Assess encrypted SQLite requirements before production release.

Consider operating-system automatic backups for sensitive personal information and generated imagery.

Document backup exclusion and file protection policies.

Resetting Timory must delete only application-managed data after explicit confirmation.

Never delete original device gallery photos or videos.

---

# 49. Backup and restore

Implement versioned local backup exports.

Include:

- Events.
- Milestones.
- Journal entries.
- Categories.
- Tags.
- Personal experiences.
- Bucket lists.
- Memberships.
- Checklists.
- Completion history.
- Vision board metadata.
- Selected vision board relationships.
- Media associations.
- Location metadata.
- Appropriate preferences.

Allow users to optionally include downloaded vision board image files in a portable backup package.

Do not include original gallery photos or videos by default.

Explain that native gallery references may not resolve on another device.

Validate backup schemas and versions.

Support duplicate handling and transactional restoration.

Do not silently overwrite existing data.

Warn users when backups include sensitive personal descriptions or location history.

Never export credentials or biometric secrets.

---

# 50. Future monetization readiness

Do not implement payments or subscriptions yet.

Prepare feature flags and service interfaces for future:

- Free vision board generation allowance.
- Premium generation allowance.
- Additional generation credits.
- Premium visual styles.
- High-resolution exports.
- Advanced yearly recaps.
- Extended vision board history.

Keep basic timeline, bucket list and goal completion functionality independent of remote entitlements in this phase.

Actual generation quotas, payment validation and premium entitlements must eventually be enforced by the backend.

Do not trust MMKV as the authoritative source of billing information.

Avoid unlimited generation assumptions because each image generation introduces a variable cost.

---

# 51. Performance requirements

Design the application for large personal photo libraries.

Target efficient handling of tens of thousands of assets.

Requirements:

- Virtualized lists.
- FlashList.
- Paginated SQLite queries.
- Efficient indexes.
- Batch database writes.
- Bounded metadata extraction concurrency.
- Bounded thumbnail caches.
- Efficient image decoding.
- Native asynchronous processing.
- Lazy screen initialization.
- Targeted state updates.
- Memoized expensive computations.
- Efficient map marker clustering.
- Debounced search.
- Cancellation of obsolete tasks.
- Minimal JavaScript thread blocking.
- Stable list keys.
- Correct recycled image behavior.

Avoid:

- Loading the entire photo library into JavaScript memory.
- Copying all photos into application storage.
- Unnecessary database queries per list cell.
- Unbounded in-memory arrays.
- Frequent global state updates.
- Unnecessary re-renders.
- Base64 image processing.
- Expensive synchronous work on the main thread.

Benchmark:

- Cold startup.
- Warm startup.
- Initial indexing throughput.
- Incremental indexing.
- Timeline scroll performance.
- Photo-grid scroll performance.
- Memory consumption.
- Database size.
- Image-cache size.
- Search latency.

Test on real Android and iOS devices.

Do not claim performance targets have been achieved without measurements.

---

# 52. Error handling

Create consistent, typed error handling.

Handle:

- Photo permission denial.
- Limited photo access.
- Missing photo metadata.
- Deleted photos.
- Cloud-only media.
- Invalid local media references.
- Database initialization failure.
- Database migration failure.
- Interrupted indexing.
- Insufficient storage.
- Unavailable maps.
- Invalid backup files.
- Notification permission denial.
- Unavailable biometric authentication.
- Offline vision generation.
- Generation submission failure.
- Generation job failure.
- Partial image generation success.
- Expired image URLs.
- Failed image downloads.
- Duplicate generation requests.
- Stale generation responses.
- Deleted bucket lists during generation.
- Backend response validation failure.

Provide actionable recovery messages.

Do not expose internal stack traces.

Do not log sensitive user information.

Never discard successfully saved local data because a remote operation fails.

---

# 53. Testing

## Unit tests

Implement tests covering:

- Metadata normalization.
- Timestamp source handling.
- Timezone handling.
- Event grouping.
- Duplicate prevention.
- Repository operations.
- Search.
- Throwback generation.
- Insight calculations.
- Bucket list creation.
- Age-based targets.
- Year-based targets.
- Date-based targets.
- Lifetime targets.
- Experience liking.
- Experience unliking.
- Shared bucket list membership.
- Checklist progress.
- Experience completion.
- Undo completion.
- Timeline event deduplication.
- Vision generation payload construction.
- Consent enforcement.
- Generation job persistence.
- Generation idempotency.
- Partial generation success.
- Local image persistence.
- Vision board selection.
- Vision board revision tracking.
- Stale generation responses.
- Offline vision board availability.
- Processing queues.
- Backup validation.

## Component tests

Use React Native Testing Library.

Test:

- Timeline cards.
- Memory cards.
- Bucket list cards.
- Experience cards.
- Like buttons.
- Checkboxes.
- Completion states.
- Vision board selection.
- Generation loading states.
- Forms.
- Empty states.
- Error states.
- Permission states.
- Search filters.
- Theme changes.

## End-to-end tests

Use Maestro.

Cover:

1. First application launch.
2. Onboarding.
3. Photo permission denial.
4. Manual memory creation.
5. Gallery indexing using fixtures.
6. Timeline browsing.
7. Experience discovery.
8. Liking an experience.
9. Creating a custom experience.
10. Creating a bucket list.
11. Setting a target age or year.
12. Adding experiences.
13. Generating mock vision boards.
14. Selecting a favourite variation.
15. Restarting the application.
16. Viewing the board offline.
17. Completing an experience.
18. Verifying the linked timeline event.
19. Undoing completion.
20. Editing a bucket list.
21. Refreshing a vision board.
22. Previewing Dream vs Reality.
23. Global search.
24. Theme changes.
25. Local data persistence.

Create a development-only fixture photo library and seeded sample data.

Do not require access to real personal photos to run automated tests.

Never mix demo content with production user data.

---

# 54. Implementation phases

Implement the application incrementally.

Maintain an implementation checklist inside the repository.

## Phase 1 — Foundation

- React Native project configuration.
- Native dependency setup.
- TypeScript.
- Navigation.
- Design system.
- Shared UI components.
- SQLite.
- Drizzle migrations.
- Repository architecture.
- MMKV.
- Application bootstrap.
- Onboarding.

## Phase 2 — Bucket list

- Offline experience catalogue.
- Discover screen.
- Experience details.
- Like and save.
- Saved experiences.
- Custom experiences.
- Multiple personalized bucket lists.
- Descriptions and goals.
- Target age, year and date.
- Memberships.
- Checklists.
- Completion workflow.
- Progress statistics.

## Phase 3 — Vision boards

- Vision board database schema.
- Generation service interfaces.
- Mock generation service.
- Generation job persistence.
- Generation progress screen.
- Image variation selection.
- Persistent local image storage.
- Vision board dashboard.
- Revision management.
- History.
- Sharing and wallpaper export.

## Phase 4 — Gallery indexing

- Native permissions.
- Device media library.
- Metadata extraction.
- Resumable indexing.
- Incremental updates.
- Indexing progress.
- Thumbnail rendering.

## Phase 5 — Life timeline

- Local grouping engine.
- Timeline screen.
- Event details.
- Photo and video viewer.
- Manual memories.
- Life milestones.
- Journal.
- Bucket list completion integration.
- Dream vs Reality.

## Phase 6 — Discovery and engagement

- Memories.
- Categories.
- Search.
- Places.
- On This Day.
- Life insights.
- Local notifications.
- Sharing.
- Monthly and yearly recaps.
- Dreams Fulfilled recaps.

## Phase 7 — Privacy and integration readiness

- Privacy controls.
- Biometric app lock.
- Storage management.
- Backup and restore.
- Metadata enrichment contracts.
- Durable processing queue.
- Mock backend services.
- Future monetization interfaces.

## Phase 8 — Quality and release preparation

- Unit tests.
- Component tests.
- E2E tests.
- Performance profiling.
- Accessibility.
- Native device validation.
- Error recovery.
- Documentation.
- Release configuration review.

Complete and validate each phase before claiming it is implemented.

---

# 55. Acceptance criteria

The application is functionally complete when:

- It runs on Android and iOS.
- Users can use Timory without registering.
- The application works without granting photo permissions.
- The offline experience catalogue is available.
- Users can discover and like experiences.
- Users can create custom experiences.
- Users can create multiple bucket lists.
- Bucket lists support descriptions and overall goals.
- Bucket lists support age, year, date and lifetime targets.
- Experiences support individual goals and deadlines.
- Experiences can belong to multiple lists.
- Users can create and complete subtasks.
- Bucket lists are persisted before remote generation.
- The frontend can handle asynchronous image generation jobs.
- Two or three vision board variations can be displayed using the mock service.
- Users can select their favourite variation.
- Generated vision board images are stored locally.
- Downloaded boards remain accessible offline.
- Existing vision boards are preserved when lists are edited.
- Users can explicitly regenerate vision boards.
- Users can tick off experiences.
- Completion updates progress immediately.
- Completion creates exactly one linked timeline event.
- Completion can be undone.
- Real photos can be attached to accomplishments.
- Users can generate Dream vs Reality cards.
- Gallery photos can be indexed incrementally.
- Available photo metadata persists locally.
- A basic timeline is generated without a backend.
- Users can edit memories and milestones.
- Users can write journal entries.
- Users can browse available photo locations.
- Search works offline.
- Insights are calculated from actual local records.
- Users can share memories and achievements.
- No original gallery media is uploaded.
- No actual remote requests occur in the disabled backend configuration.
- Manual user corrections survive re-indexing.
- Resetting Timory never deletes original gallery media.
- Previously saved local data survives application restarts.

---

# 56. Deliverables

Produce:

- Complete React Native source code.
- Native Android project.
- Native iOS project.
- TypeScript configuration.
- Dependency lockfile.
- Reusable design system.
- All application screens.
- SQLite schemas.
- Database migrations.
- Repository implementations.
- Gallery indexing engine.
- Metadata extraction services.
- Timeline grouping engine.
- Offline experience catalogue.
- Bucket list management engine.
- Vision board management engine.
- Generation job persistence.
- Mock vision board generation.
- Backend integration contracts.
- Dream vs Reality feature.
- Automated tests.
- Development fixture data.
- README.
- Setup instructions.
- Architecture documentation.
- Database relationship documentation.
- Native permission documentation.
- Privacy documentation.
- Backend integration documentation.
- Known limitations.
- Android and iOS build instructions.

Create the following documentation files:

```text
docs/
  PRODUCT_REQUIREMENTS.md
  ARCHITECTURE.md
  DATABASE_SCHEMA.md
  MEDIA_INDEXING.md
  BUCKET_LIST.md
  VISION_BOARD.md
  BACKEND_CONTRACTS.md
  PRIVACY_AND_SECURITY.md
  PERFORMANCE.md
  TESTING.md
  IMPLEMENTATION_STATUS.md
```

---

# 57. Instructions for Codex

Before writing implementation code:

1. Inspect the existing repository.
2. Understand its React Native configuration.
3. Identify existing code and dependencies.
4. Select or confirm the React Native version.
5. Verify native library compatibility.
6. Establish the architectural boundaries.
7. Finalize the SQLite schema.
8. Identify Android and iOS permission requirements.
9. Identify native media metadata limitations.
10. Establish the implementation phases.
11. Record important architectural decisions.
12. Begin implementing the first phase.

Do not merely provide an implementation plan and stop.

Implement the actual application inside the repository.

Do not stop after generating folder structures.

Do not create non-functional placeholder screens and claim they are complete.

Do not leave essential functionality as TODO comments.

Do not silently replace actual production functionality with mock data.

Use mocks only for:

- Future backend integration.
- Development fixtures.
- Automated tests.
- Explicit development demonstrations.

Follow the existing repository conventions when appropriate.

Do not introduce unnecessary dependencies.

Do not introduce actual backend infrastructure.

Do not expose secrets.

Do not delete existing user code without a valid reason.

Avoid unnecessary rewrites.

Keep components small, typed, reusable and maintainable.

Run available type checks, lint checks, automated tests and native builds after each relevant phase.

Maintain `docs/IMPLEMENTATION_STATUS.md` with:

- Completed functionality.
- Remaining functionality.
- Current implementation phase.
- Important architectural decisions.
- Installed dependencies.
- Known blockers.
- Failed tests or builds.
- Platform-specific limitations.
- Validation results.
- Next implementation tasks.

If environment limitations prevent Android or iOS builds, report them accurately.

Do not claim tests or builds were successful unless they actually ran successfully.

If the full application cannot be completed within one execution, leave the repository in a coherent, buildable state where possible and document the remaining work clearly.

Prioritize functioning end-to-end features over creating a large number of incomplete screens.

The finished product should be a beautiful, reliable, privacy-focused consumer mobile application capable of evolving into a scalable B2C business.

The ultimate product philosophy is:

**Dream it. Live it. Remember it.**

**Don't just remember your life. Live the life you want to remember.**