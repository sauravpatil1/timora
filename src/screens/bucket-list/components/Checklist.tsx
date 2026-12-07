import React, { useEffect, useState } from 'react';
import { Alert, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as db from '../../../database/repository';
import {
  Button,
  Field,
  Label,
  usePalette,
  useStyles,
} from '../../../components/ui';
export function Checklist({
  dream,
  close,
}: {
  dream: db.Dream;
  close: () => void;
}) {
  const styles = useStyles();
  const [rows, setRows] = useState<db.Step[]>([]),
    [title, setTitle] = useState(''),
    [revision, setRevision] = useState(0);
  const p = usePalette();
  useEffect(() => {
    let live = true;
    db.steps(dream.id)
      .then(r => {
        if (live) setRows(r);
      })
      .catch(() => Alert.alert('Could not read checklist'));
    return () => {
      live = false;
    };
  }, [dream.id, revision]);
  async function save(action: Promise<unknown>, clear = false) {
    try {
      await action;
      if (clear) setTitle('');
      setRevision(r => r + 1);
    } catch {
      Alert.alert('Could not save checklist');
    }
  }
  return (
    <Modal onRequestClose={close}>
      <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
        <ScrollView
          contentContainerStyle={styles.page}
          keyboardShouldPersistTaps="handled"
        >
          <Label variant="caption">EXPERIENCE CHECKLIST</Label>
          <Label variant="title">{dream.title}</Label>
          <Label>
            {rows.filter(r => r.done).length} of {rows.length} steps complete
          </Label>
          {rows.map(r => (
            <Button
              key={r.id}
              primary={!!r.done}
              label={(r.done ? '✓ ' : '○ ') + r.title}
              onPress={() => save(db.toggleStep(r.id))}
            />
          ))}
          <Field label="New step" value={title} change={setTitle} />
          <Button
            label="Add step"
            onPress={() => save(db.addStep(dream.id, title), true)}
          />
          <Button label="Done" onPress={close} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
