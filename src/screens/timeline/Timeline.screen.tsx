import React from 'react';
import { EntryFeed } from './components/EntryFeed';
import { useEntries } from './hooks/useEntries';
export function TimelineScreen() {
  const { items, query, search } = useEntries();
  return (
    <EntryFeed
      title="My timeline"
      entries={items}
      query={query}
      search={search}
      emptyTitle="What would you like to remember?"
      emptyHint="Capture a moment, milestone or private journal entry."
    />
  );
}
