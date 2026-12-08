import { useAppNavigation } from '../../navigation/routes';
import React, { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  Pressable,
  View,
  useWindowDimensions,
} from 'react-native';
import { Button, Field, Label, useStyles } from '../../components/ui';
import { JournalCover } from '../../components/JournalCover';
import { useWorkspace } from '../../navigation/workspace';
import { coverOf, monthName, photoCaption } from '../../utils/journal';
import { useEntries } from '../timeline/hooks/useEntries';
export function MemoriesScreen() {
  const styles = useStyles();
  const { items, query, search } = useEntries(),
    { openEntry, openEditor } = useWorkspace();
  const nav = useAppNavigation();
  const [favorites, filter] = useState(false),
    [searching, toggle] = useState(false);
  const all = items.filter(i => !favorites || i.favorite),
    months = [...new Set(all.map(i => i.day.slice(0, 7)))],
    entries = all;
  const width = useWindowDimensions().width - 2 * styles.page.paddingHorizontal;
  return (
    <FlatList
      contentContainerStyle={styles.page}
      data={entries}
      numColumns={2}
      columnWrapperStyle={local.columns}
      keyExtractor={i => String(i.id)}
      ListHeaderComponent={
        <View style={local.header}>
          <View style={styles.row}>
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
          {months.length > 0 && (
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
                    onPress={() =>
                      nav.push('Month', { month: m, favorites, query })
                    }
                    style={[local.album, { width }]}
                  >
                    <JournalCover
                      ratio={1.47}
                      title={monthName(group[0].day)}
                      uri={coverOf(group.find(i => coverOf(i)) ?? group[0])}
                    />
                    <Label variant="heading">
                      {monthName(group[0].day).split(' ')[0]} on film
                    </Label>
                    <Label variant="caption">
                      {monthName(group[0].day).toUpperCase()} / {group.length}{' '}
                      STORIES
                    </Label>
                  </Pressable>
                );
              }}
            />
          )}
          <Label variant="heading">From your journal</Label>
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
          style={local.tile}
        >
          <JournalCover uri={coverOf(item)} title={item.title} ratio={1.3} />
          <Label variant="heading">{item.title}</Label>
          <Label variant="caption">
            {item.day}
            {photoCaption(item)}
          </Label>
        </Pressable>
      )}
    />
  );
}

const local = StyleSheet.create({
  album: { marginRight: 12, gap: 6 },
  columns: { gap: 12 },
  header: { gap: 16 },
  tile: { width: '48%', gap: 5 },
});
