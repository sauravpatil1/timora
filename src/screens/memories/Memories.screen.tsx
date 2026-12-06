import React from 'react';
import { EntryFeed } from '../timeline/components/EntryFeed';
import { useEntries } from '../timeline/hooks/useEntries';
export function MemoriesScreen() {
  const { items, query, search } = useEntries();
  return (
    <EntryFeed
      title="Favourite memories"
      entries={items.filter(item => item.favorite)}
      query={query}
      search={search}
      emptyTitle="Keep a favourite here"
      emptyHint="Tap Favourite on any timeline entry."
    />
  );
}
