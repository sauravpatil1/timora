import React, { useState } from 'react';
import { FlatList, Pressable, View, StyleSheet } from 'react-native';
import { useWorkspace } from '../../navigation/workspace';
import { Field, Label, Masthead, styles } from '../../components/ui';
import { JournalCover } from '../../components/JournalCover';
import { StoryAlbum } from '../../components/StoryAlbum';
import { coverOf } from '../../utils/journal';
import { PhotoPlaces } from './components/PhotoPlaces';
import { useEntries } from '../timeline/hooks/useEntries';
export function PlacesScreen() {
  const { items } = useEntries(),
    [selected, select] = useState(''),
    [query, search] = useState('');
  const { openGallery, nativeMapEnabled, revision } = useWorkspace();
  const albums = new Map<string, typeof items>();
  for (const item of items) {
    const name = item.place.trim();
    if (name) {
      const group = albums.get(name) ?? [];
      group.push(item);
      albums.set(name, group);
    }
  }
  if (selected)
    return (
      <StoryAlbum
        title={selected}
        back="Places"
        section="Location album"
        close={() => select('')}
        entries={albums.get(selected) ?? []}
      />
    );
  return (
    <FlatList
      contentContainerStyle={styles.page}
      data={[...albums].filter(([name]) =>
        name.toLowerCase().includes(query.toLowerCase()),
      )}
      keyExtractor={a => a[0]}
      ListHeaderComponent={
        <View style={local.header}>
          <Masthead title="Places" section="Location index" />
          <PhotoPlaces
            enabled={nativeMapEnabled}
            revision={revision}
            open={location => openGallery({ location })}
          />
          <Label variant="heading">Places to revisit</Label>
          {albums.size > 1 && (
            <Field label="Find a place" value={query} change={search} />
          )}
        </View>
      }
      ListEmptyComponent={
        <Label>
          {query
            ? 'No matching places.'
            : 'Add a place to an entry to start a location album.'}
        </Label>
      }
      renderItem={({ item: [name, group] }) => (
        <Pressable
          accessibilityRole="button"
          style={local.row}
          onPress={() => select(name)}
        >
          <View style={local.thumb}>
            <JournalCover
              uri={coverOf(group.find(e => coverOf(e)) ?? group[0])}
              title={name}
              ratio={1}
            />
          </View>
          <View style={styles.fill}>
            <Label variant="caption">PLACE ALBUM / {group.length}</Label>
            <Label variant="heading">{name}</Label>
            <Label>Browse memories →</Label>
          </View>
        </Pressable>
      )}
    />
  );
}
const local = StyleSheet.create({
  header: { gap: 16 },
  row: {
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    paddingVertical: 10,
  },
  thumb: { width: 78 },
});
