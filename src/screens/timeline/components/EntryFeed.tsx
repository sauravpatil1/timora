import { useThemedStyles } from '../../../theme/ThemeProvider';
import type { Tokens } from '../../../theme/themes';
import React from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import type { Entry } from '../../../database/repository';
import {
  Button,
  Card,
  Field,
  Label,
  Masthead,
  useStyles,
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
};
export function EntryFeed({
  title,
  entries,
  query,
  search,
  emptyTitle,
  emptyHint,
}: Props) {
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  const { openEditor, openGallery } = useWorkspace();
  const [searching, setSearching] = React.useState(false);
  return (
    <FlatList
      data={entries}
      contentContainerStyle={[styles.page, local.list]}
      keyboardShouldPersistTaps="handled"
      keyExtractor={entry => String(entry.id)}
      ListHeaderComponent={
        <View style={local.header}>
          <Masthead settings section="Personal journal" title={title} />
          <View style={styles.row}>
            <Button
              label={searching ? 'Close search' : 'Search'}
              onPress={() => {
                if (searching) search('');
                setSearching(!searching);
              }}
            />
            <Button label="Photo library" onPress={() => openGallery({})} />
          </View>
          {searching && (
            <Field label="Search your entries" value={query} change={search} />
          )}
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
              <View style={local.month}>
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

const makeLocal = ({ size }: Tokens) =>
  StyleSheet.create({
    list: { gap: 0 },
    header: { gap: size(12), marginBottom: size(32) },
    month: { paddingVertical: size(12) },
  });
