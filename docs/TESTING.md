# Validation

Run npm test -- --runInBand, npx tsc --noEmit and npm run lint. Repository tests use Node’s built-in node:sqlite with an adapter for the OP-SQLite query interface. Use Node 22.13 or newer for these tests. They exercise the actual schema, catalogue seed, membership constraints, completion, undo, targets, checklists, editing and favourites. The renderer test checks app mounting. Device UI automation and performance tests are outstanding.
