import React from 'react';
import { Alert, Share, View } from 'react-native';
import { Button, Card, Label, styles } from '../../../components/ui';
import * as db from '../../../database/repository';
import { useWorkspace } from '../../../navigation/workspace';
import { AttachmentGallery } from '../../../components/attachments/AttachmentGallery';
export function EntryCard({ item }: { item: db.Entry }) {
  const { openGallery: setGallery, openEditor, refresh } = useWorkspace();
  async function mutate(task: Promise<unknown>) {
    try {
      await task;
      refresh();
    } catch {
      Alert.alert('Could not save this change');
    }
  }
  return (
    <Card>
      <AttachmentGallery
        items={item.attachments}
        fallback={item.coverUri}
        openFallback={
          item.photoDay ? () => setGallery({ day: item.photoDay }) : undefined
        }
      />
      <Label variant="caption">
        {[item.day, item.kind, item.place].filter(Boolean).join('  ·  ')}
      </Label>
      <Label variant="heading">{item.title}</Label>
      {item.photoDay && (
        <Button
          label="View photos"
          onPress={() => setGallery({ day: item.photoDay })}
        />
      )}
      {!!item.body && <Label>{item.body}</Label>}
      <View style={styles.row}>
        <Button
          label={item.favorite ? 'Unfavourite' : 'Favourite'}
          onPress={() => mutate(db.favorite(item.id))}
        />
        <Button
          label="Edit"
          onPress={() => {
            openEditor(item.kind, item);
          }}
        />
        <Button
          label="Share"
          onPress={() =>
            Share.share({
              message: [item.title, item.body].filter(Boolean).join('\n'),
            }).catch(() => Alert.alert('Sharing unavailable'))
          }
        />
        <Button
          label="Delete"
          onPress={() =>
            Alert.alert(
              'Delete this entry?',
              item.kind === 'Achievement'
                ? 'This also undoes completion of the experience.'
                : 'This removes the saved entry.',
              [
                { text: 'Cancel' },
                {
                  text: 'Delete',
                  style: 'destructive',
                  onPress: () => mutate(db.removeEntry(item.id)),
                },
              ],
            )
          }
        />
      </View>
    </Card>
  );
}
