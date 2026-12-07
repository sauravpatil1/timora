import React, { useState } from 'react';
import { Alert, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AttachmentEditor } from '../../../components/attachments/AttachmentEditor';
import { Button, Label, usePalette, useStyles } from '../../../components/ui';
import {
  updateBucketAttachments,
  type Attachment,
} from '../../../database/repository';
export type AttachmentTarget = {
  owner: 'dream' | 'list';
  id: number;
  title: string;
  attachments?: Attachment[];
};
export function EditAttachments({
  target,
  close,
  saved,
}: {
  target: AttachmentTarget;
  close: () => void;
  saved: () => void;
}) {
  const styles = useStyles();
  const [items, change] = useState(target.attachments ?? []);
  const p = usePalette();
  async function save() {
    try {
      await updateBucketAttachments(target.owner, target.id, items);
      saved();
    } catch {
      Alert.alert(
        'Could not save attachments',
        'Your changes are still here. Try again.',
      );
    }
  }
  return (
    <Modal onRequestClose={close}>
      <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
        <ScrollView contentContainerStyle={styles.page}>
          <Label variant="title">{target.title}</Label>
          <AttachmentEditor items={items} change={change} />
          <Button label="Save attachments" primary onPress={save} />
          <Button label="Cancel" onPress={close} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
