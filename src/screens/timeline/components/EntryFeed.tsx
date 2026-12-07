import React from 'react';
import { FlatList, View } from 'react-native';
import type { Entry } from '../../../database/repository';
import {
  Button,
  Card,
  Field,
  Label,
  styles,
  Masthead,
} from '../../../components/ui';
import { useWorkspace } from '../../../navigation/workspace';
import { EntryCard } from './EntryCard';
import { monthName } from '../../../utils/journal';
type Props = {
  title: string;
  entries: Entry[];
  query: string;
  search: (query: string) => void;
  emptyTitle: string;
  emptyHint: string;
  header?: React.ReactNode;
  filters?: React.ReactNode;
};
export function EntryFeed({
  title,
  entries,
  query,
  search,
  emptyTitle,
  emptyHint,
  header,
  filters,
}: Props) {
  const { openEditor, openGallery } = useWorkspace();
  const [searching, setSearching] = React.useState(false);
  return (
    <FlatList
      data={entries}
      contentContainerStyle={styles.page}
      keyboardShouldPersistTaps="handled"
      keyExtractor={entry => String(entry.id)}
      ListHeaderComponent={
        <View style={{ gap: 12, marginBottom: 16 }}>
          <Masthead
            section={header ? 'Travel atlas' : 'Personal journal'}
            title={title}
          />
          {header}
          <View style={styles.row}>
            <Button
              label={searching ? 'Close search' : 'Search'}
              onPress={() => {
                if (searching) search('');
                setSearching(!searching);
              }}
            />
            {!header && (
              <Button label="Photo library" onPress={() => openGallery({})} />
            )}
          </View>
          {searching && (
            <Field label="Search your entries" value={query} change={search} />
          )}
          {filters}
        </View>
      }
      ListEmptyComponent={
        <Card>
          <Label variant="heading">
            {query ? 'No matching entries' : emptyTitle}
          </Label>
          <Label>{emptyHint}</Label>
          <Button
            label="Create a memory"
            onPress={() => openEditor('Memory')}
          />
        </Card>
      }
      renderItem={({ item, index }) => {
        const first =
          index === 0 ||
          entries[index - 1].day.slice(0, 7) !== item.day.slice(0, 7);
        return (
          <View>
            {first && (
              <View style={{ paddingVertical: 12 }}>
                <Label variant="caption">
                  {monthName(item.day).toUpperCase()}
                </Label>
              </View>
            )}
            <EntryCard item={item} hero={first} />
          </View>
        );
      }}
    />
  );
}
