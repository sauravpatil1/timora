import React, { useState } from 'react';
import {
  StyleSheet,
  Alert,
  Image,
  Modal,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Label,
  Masthead,
  usePalette,
  useStyles,
} from '../../components/ui';
import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import { JournalCover } from '../../components/JournalCover';
import { coverOf } from '../../utils/journal';
import * as db from '../../database/repository';
import { useWorkspace } from '../../navigation/workspace';
import { Checklist } from './components/Checklist';
import { EditAttachments } from './components/EditAttachments';
export function ExperienceScreen({
  dream,
  close,
}: {
  dream: db.Dream;
  close: () => void;
}) {
  const styles = useStyles();
  const palette = usePalette();
  const [panel, setPanel] = useState<
    'details' | 'checklist' | 'attachments' | 'lived'
  >('details');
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
  if (panel === 'checklist')
    return <Checklist dream={dream} close={() => setPanel('details')} />;
  if (panel === 'attachments')
    return (
      <EditAttachments
        target={{ ...dream, owner: 'dream' }}
        close={() => setPanel('details')}
        saved={() => {
          refresh();
          setPanel('details');
        }}
      />
    );
  return (
    <Modal animationType="slide" onRequestClose={close}>
      <SafeAreaView style={[styles.fill, { backgroundColor: palette.bg }]}>
        <ScrollView contentContainerStyle={styles.page}>
          <Button label="‹  Bucket list" onPress={close} />
          <Masthead
            section={panel === 'lived' ? 'Achievement saved' : dream.category}
            title={panel === 'lived' ? 'A dream, lived.' : dream.title}
          />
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
              <Label variant="heading">{dream.title}</Label>
              <Label>Added to your timeline as an achievement.</Label>
              <Button
                primary
                label="Open achievement   →"
                onPress={async () => {
                  try {
                    const e = await db.achievement(dream.id);
                    if (e) {
                      close();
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
                  onPress={() => setPanel('checklist')}
                />
                <Button
                  label="Attachments"
                  onPress={() => setPanel('attachments')}
                />
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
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
