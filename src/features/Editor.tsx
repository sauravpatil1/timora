import React, { useState } from 'react';
import { Alert, Modal, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Field, Label, styles, usePalette } from '../components/ui';
import * as db from '../database/repository';
export type FormKind = db.EntryKind | 'Bucket list' | 'Experience';
export function Editor({
  kind,
  entry,
  close,
  saved,
}: {
  kind: FormKind;
  entry?: db.Entry;
  close: () => void;
  saved: () => void;
}) {
  const [title, setTitle] = useState(entry?.title ?? ''),
    [body, setBody] = useState(entry?.body ?? ''),
    [place, setPlace] = useState(entry?.place ?? ''),
    [day, setDay] = useState(entry?.day ?? db.today());
  const [targetKind, setTargetKind] = useState<db.TargetKind>('Lifetime'),
    [target, setTarget] = useState('');
  const busy = React.useRef(false);
  const p = usePalette();
  const dated = kind !== 'Bucket list' && kind !== 'Experience';
  async function save() {
    if (busy.current) return;
    if (!title.trim() || (dated && !db.validDay(day)))
      return Alert.alert(
        'Check your entry',
        'Enter a title and a valid date in YYYY-MM-DD format.',
      );
    if (kind === 'Bucket list' && !db.validTarget(targetKind, target))
      return Alert.alert(
        'Check your target',
        'Enter a valid age, four-digit year or date.',
      );
    busy.current = true;
    try {
      if (kind === 'Bucket list')
        await db.createList(title, body, targetKind, target);
      else if (kind === 'Experience') await db.createDream(title, body);
      else await db.saveEntry({ title, body, kind, day, place }, entry?.id);
      saved();
    } catch {
      Alert.alert(
        'Could not save',
        'Your draft is still here. Please try again.',
      );
    } finally {
      busy.current = false;
    }
  }
  return (
    <Modal visible animationType="slide" onRequestClose={close}>
      <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.page}
        >
          <Label variant="title">
            {entry ? 'Edit' : 'New'} {kind.toLowerCase()}
          </Label>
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
          <View style={styles.row}>
            <Button primary label="Save" onPress={save} />
            <Button label="Cancel" onPress={close} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
