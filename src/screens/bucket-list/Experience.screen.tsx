import { useAppNavigation } from '../../navigation/routes';
import React, { useState } from 'react';
import { StyleSheet, Alert, Image, ScrollView, View } from 'react-native';
import { Button, Label, usePalette, useStyles } from '../../components/ui';
import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import { JournalCover } from '../../components/JournalCover';
import { coverOf } from '../../utils/journal';
import * as db from '../../database/repository';
import { useWorkspace } from '../../navigation/workspace';
export function ExperienceScreen({ dream }: { dream: db.Dream }) {
  const nav = useAppNavigation();
  const styles = useStyles();
  const palette = usePalette();
  const [panel, setPanel] = useState<'details' | 'lived'>('details');
  const { refresh, openEntry } = useWorkspace();
  async function complete() {
    try {
      await db.complete(dream.id, !dream.done);
      refresh();
      if (!dream.done) setPanel('lived');
    } catch {
      Alert.alert('Could not update this experience');
    }
  }
  return (
    <View style={[styles.fill, { backgroundColor: palette.bg }]}>
      <ScrollView contentContainerStyle={styles.page}>
        {!coverOf(dream) &&
          (dream.id === 1 ? (
            <Image
              source={require('../../assets/art/sleeper.jpg')}
              style={local.cover}
            />
          ) : (
            <JournalCover title={dream.title} />
          ))}
        <AttachmentGallery items={dream.attachments} />
        {panel === 'lived' ? (
          <>
            <Label variant="heading">A dream, lived.</Label>
            <Label>Added to your timeline as an achievement.</Label>
            <Button
              primary
              label="Open achievement   →"
              onPress={async () => {
                try {
                  const e = await db.achievement(dream.id);
                  if (e) {
                    openEntry(e);
                  } else {
                    setPanel('details');
                  }
                } catch {
                  Alert.alert('Could not read achievement');
                }
              }}
            />
          </>
        ) : (
          <>
            {!!dream.body && <Label>{dream.body}</Label>}
            <Button
              primary
              label={dream.done ? 'Undo completion' : 'Mark as lived   ✓'}
              onPress={complete}
            />
            <View style={styles.row}>
              <Button
                label={dream.saved ? 'Unsave' : 'Save experience'}
                onPress={() =>
                  db
                    .like(dream.id)
                    .then(refresh)
                    .catch(() => Alert.alert('Could not save experience'))
                }
              />
              <Button
                label="Checklist"
                onPress={() => nav.push('Checklist', { dream })}
              />
              <Button
                label="Attachments"
                onPress={() =>
                  nav.push('Attachments', {
                    target: { ...dream, owner: 'dream' },
                  })
                }
              />
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const local = StyleSheet.create({
  cover: {
    width: '100%',
    height: undefined,
    aspectRatio: 1.6,
    borderRadius: 4,
  },
});
