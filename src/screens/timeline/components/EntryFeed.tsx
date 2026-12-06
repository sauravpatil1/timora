import React from 'react';
import { FlatList, View } from 'react-native';
import type { Entry } from '../../../database/repository';
import { Button, Card, Field, Label, styles } from '../../../components/ui';
import { useWorkspace } from '../../../navigation/workspace';
import { EntryCard } from './EntryCard';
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
  return (
    <FlatList
      data={entries}
      contentContainerStyle={styles.page}
      keyboardShouldPersistTaps="handled"
      keyExtractor={entry => String(entry.id)}
      ListHeaderComponent={
        <View style={styles.page}>
          <Label variant="caption">TIMORY</Label>
          <Label variant="title">{title}</Label>
          {header ?? <Button label="Photos" onPress={() => openGallery({})} />}
          <Field label="Search your entries" value={query} change={search} />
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
      renderItem={({ item }) => <EntryCard item={item} />}
    />
  );
}
