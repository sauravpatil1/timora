import { AttachmentEditor } from '../../components/attachments/AttachmentEditor';
import { LocationPicker } from './LocationPicker';
import React from 'react';
import { Modal, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Field,
  Label,
  Masthead,
  usePalette,
  useStyles,
} from '../../components/ui';
import * as db from '../../database/repository';
import { useEditor, type FormKind } from './hooks/useEditor';
export function Editor({
  kind,
  entry,
  close,
  saved,
}: {
  kind: FormKind;
  entry?: db.Entry;
  close: () => void;
  saved: (entry?: db.Entry) => void;
}) {
  const styles = useStyles();
  const p = usePalette();
  const {
    title,
    setTitle,
    body,
    setBody,
    place,
    setPlace,
    day,
    setDay,
    targetKind,
    setTargetKind,
    target,
    setTarget,
    attachments,
    setAttachments,
    dated,
    location,
    setLocation,
    save,
  } = useEditor(kind, entry, saved);
  return (
    <Modal visible animationType="slide" onRequestClose={close}>
      <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.page}
        >
          <Masthead
            section="Field notes"
            title={(entry ? 'Edit ' : 'New ') + kind.toLowerCase()}
          />
          <Field label="Title" value={title} change={setTitle} />
          <Field
            label={
              kind === 'Bucket list' ? 'What do you hope to do?' : 'Your notes'
            }
            value={body}
            change={setBody}
            multiline
          />
          {kind === 'Bucket list' && (
            <>
              <Label>When would you like to finish?</Label>
              <View style={styles.row}>
                {(['Lifetime', 'Age', 'Year', 'Date'] as const).map(t => (
                  <Button
                    key={t}
                    label={t}
                    primary={t === targetKind}
                    onPress={() => {
                      setTargetKind(t);
                      setTarget('');
                    }}
                  />
                ))}
              </View>
              {targetKind !== 'Lifetime' && (
                <Field
                  label={targetKind === 'Date' ? 'YYYY-MM-DD' : targetKind}
                  value={target}
                  change={setTarget}
                />
              )}
            </>
          )}
          {dated && (
            <>
              <Field label="Date (YYYY-MM-DD)" value={day} change={setDay} />
              <Field label="Place (optional)" value={place} change={setPlace} />
            </>
          )}
          {kind !== 'Bucket list' && (
            <LocationPicker value={location} change={setLocation} />
          )}
          <AttachmentEditor items={attachments} change={setAttachments} />
          <View style={styles.row}>
            <Button primary label="Save" onPress={save} />
            <Button label="Cancel" onPress={close} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
