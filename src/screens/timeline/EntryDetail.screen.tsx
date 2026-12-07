import React from 'react';
import { Alert, Share, View, ScrollView, Modal } from 'react-native';
import {
  Button,
  Label,
  Rule,
  usePalette,
  useStyles,
} from '../../components/ui';
import * as db from '../../database/repository';
import { useWorkspace } from '../../navigation/workspace';
import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import { SafeAreaView } from 'react-native-safe-area-context';
export function EntryDetail({
  item,
  close,
  saved = false,
}: {
  item: db.Entry;
  close: () => void;
  saved?: boolean;
}) {
  const styles = useStyles();
  const palette = usePalette();
  const [liked, setLiked] = React.useState(!!item.favorite);
  const { openGallery: setGallery, openEditor, refresh } = useWorkspace();
  async function mutate(task: Promise<unknown>, after: () => void) {
    try {
      await task;
      after();
      refresh();
    } catch {
      Alert.alert('Could not save this change');
    }
  }
  return (
    <Modal onRequestClose={close} animationType="slide">
      <SafeAreaView style={[styles.fill, { backgroundColor: palette.bg }]}>
        <ScrollView contentContainerStyle={styles.page}>
          <Button label="‹  Back" onPress={close} />

          <AttachmentGallery
            items={item.attachments}
            fallback={item.coverUri}
            openFallback={
              item.photoDay
                ? () => setGallery({ day: item.photoDay })
                : undefined
            }
          />
          <Label variant="caption">
            {item.day} / {item.kind.toUpperCase()}
          </Label>

          <Label variant="title">{item.title}</Label>
          {!!item.place && <Label>{item.place}</Label>}
          {item.latitude != null && item.longitude != null && (
            <Label variant="caption">
              {item.latitude.toFixed(6)}, {item.longitude.toFixed(6)}
            </Label>
          )}
          <Rule />
          {item.photoDay && (
            <Button
              label="View photos"
              onPress={() => setGallery({ day: item.photoDay })}
            />
          )}
          {!!item.body && (
            <>
              <Label variant="heading">Journal</Label>
              <Label>{item.body}</Label>
            </>
          )}
          {saved && (
            <>
              <Label variant="caption">SAVED ON THIS DEVICE</Label>
              <Button primary label="Return to timeline" onPress={close} />
            </>
          )}
          <View style={styles.row}>
            <Button
              label={liked ? 'Unfavourite' : 'Favourite'}
              onPress={() =>
                mutate(db.favorite(item.id), () => setLiked(v => !v))
              }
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
                      onPress: () => mutate(db.removeEntry(item.id), close),
                    },
                  ],
                )
              }
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
