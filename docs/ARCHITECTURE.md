# Timory architecture

Extend the existing React Native 0.88.1 target. Screen components use a repository for SQLite operations. The first schema stores experiences, lists, memberships and dated entries. A unique experience reference links an achievement to its timeline entry. Completion and reversal each use one atomic SQL statement. SQLite holds onboarding preferences. Manual capture requires no permissions. Future gallery indexing must request read access, store local asset references and preserve nullable timestamps and coordinates.

## Navigation and screen ownership

App.tsx handles bootstrap and safe areas. MainTabs registers the bottom tabs and presents the create sheet, editor and gallery. Each screen lives under src/screens/<feature> in a Name.screen.tsx file. Keep screen-specific components, hooks, utilities and native services beside their screen. Timeline, Memories and Places share the entry feed, entry card and entry query hook. Shared presentation primitives live in src/components and persistent business data lives in src/database.
