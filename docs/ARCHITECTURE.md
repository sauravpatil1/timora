# Timory architecture

Extend the existing React Native 0.88.1 target. Screen components use a repository for SQLite operations. The first schema stores experiences, lists, memberships and dated entries. A unique experience reference links an achievement to its timeline entry. Completion and reversal each use one atomic SQL statement. SQLite holds onboarding preferences. Manual capture requires no permissions. Future gallery indexing must request read access, store local asset references and preserve nullable timestamps and coordinates.
