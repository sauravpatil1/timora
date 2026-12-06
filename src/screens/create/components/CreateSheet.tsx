import React from 'react';
import { View, Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Label, styles, usePalette } from '../../../components/ui';
import { useWorkspace } from '../../../navigation/workspace';
export function CreateSheet({ close }: { close: () => void }) {
  const p = usePalette();
  const { openEditor: setForm, openGallery: setGallery } = useWorkspace();
  return (
    <Modal transparent animationType="slide" onRequestClose={close}>
      <SafeAreaView style={[styles.fill, local.backdrop]}>
        <View style={[styles.page, { backgroundColor: p.bg }]}>
          <Label variant="heading">Create</Label>
          {(
            [
              'Memory',
              'Milestone',
              'Journal',
              'Bucket list',
              'Experience',
            ] as const
          ).map(kind => (
            <Button
              key={kind}
              label={kind}
              onPress={() => {
                setForm(kind);
              }}
            />
          ))}
          <Button
            label="Import photos"
            onPress={() => {
              setGallery({});
            }}
          />
          <Button label="Cancel" onPress={close} />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const local = StyleSheet.create({
  backdrop: { justifyContent: 'flex-end', backgroundColor: '#0006' },
});
