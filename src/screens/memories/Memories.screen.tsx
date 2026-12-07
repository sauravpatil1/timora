import React, { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { Button, Field, Label, Masthead, styles } from '../../components/ui';
import { JournalCover } from '../../components/JournalCover';
import { useWorkspace } from '../../navigation/workspace';
import { coverOf, monthName } from '../../utils/journal';
import { useEntries } from '../timeline/hooks/useEntries';
export function MemoriesScreen() {
  const { items, query, search } = useEntries(),
    { openEntry, openEditor } = useWorkspace();
  const [album, setAlbum] = useState(''),
    [favorites, filter] = useState(false),
    [searching, toggle] = useState(false);
  const all = items.filter(i => !favorites || i.favorite),
    months = [...new Set(all.map(i => i.day.slice(0, 7)))],
    entries = all.filter(i => !album || i.day.startsWith(album));
  return (
    <FlatList
      contentContainerStyle={styles.page}
      data={entries}
      numColumns={2}
      columnWrapperStyle={{ gap: 12 }}
      keyExtractor={i => String(i.id)}
      ListHeaderComponent={
        <View style={{ gap: 16 }}>
          <Masthead
            title={album ? monthName(album + '-01') : 'Memories'}
            section="Photo archive"
          />
          <View style={styles.row}>
            {album && (
              <Button label="‹  All albums" onPress={() => setAlbum('')} />
            )}
            <Button
              primary={favorites}
              label="Favourites"
              onPress={() => filter(!favorites)}
            />
            <Button
              label="Search"
              onPress={() => {
                toggle(!searching);
                search('');
              }}
            />
          </View>
          {searching && (
            <Field label="Search memories" value={query} change={search} />
          )}
          {!album && months.length > 0 && (
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={months}
              keyExtractor={m => m}
              renderItem={({ item: m }) => {
                const group = all.filter(i => i.day.startsWith(m));
                return (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => setAlbum(m)}
                    style={{ width: 280, marginRight: 12, gap: 6 }}
                  >
                    <JournalCover
                      title={m}
                      uri={coverOf(group.find(i => coverOf(i)) ?? group[0])}
                    />
                    <Label variant="caption">
                      MONTHLY ALBUM / {group.length} ENTRIES
                    </Label>
                    <Label variant="heading">
                      {monthName(group[0].day).split(' ')[0]} on film
                    </Label>
                  </Pressable>
                );
              }}
            />
          )}
          <Label variant="heading">
            {album ? 'In this album' : 'From your journal'}
          </Label>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.card}>
          <Label>
            {favorites
              ? 'Your favourite entries appear here.'
              : query
              ? 'No matching memories.'
              : 'Your first memory starts this collection.'}
          </Label>
          <Button
            label="Create a memory"
            onPress={() => openEditor('Memory')}
          />
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => openEntry(item)}
          style={{ width: '48%', gap: 5 }}
        >
          <JournalCover uri={coverOf(item)} title={item.title} ratio={1.3} />
          <Label variant="caption">{item.day}</Label>
          <Label variant="heading">{item.title}</Label>
        </Pressable>
      )}
    />
  );
}
