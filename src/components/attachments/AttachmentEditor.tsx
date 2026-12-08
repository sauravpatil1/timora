import { AppHeader } from '../AppHeader';
import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  Modal,
  ScrollView,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { CameraRoll } from '@react-native-camera-roll/camera-roll';
import { requestAccess } from '../../screens/gallery/services/library';
import type { Attachment } from '../../database/repository';
import { Button, Label, useStyles } from '../ui';
import { pickDocuments, openDocument } from './documents';
import { SafeAreaView } from 'react-native-safe-area-context';
type Props = {
  items: Attachment[];
  change: React.Dispatch<React.SetStateAction<Attachment[]>>;
};
export function AttachmentEditor({ items, change }: Props) {
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  const [page, setPage] = useState<Attachment[]>(),
    [next, setNext] = useState<string>(),
    [busy, setBusy] = useState(false);
  const locking = useRef(false);
  async function browse(cursor?: string) {
    if (locking.current) return;
    locking.current = true;
    setBusy(true);
    try {
      if (!cursor && !(await requestAccess(false))) {
        Alert.alert(
          'Choose photos',
          'Allow access to the photos you want to attach.',
          [
            { text: 'Cancel' },
            { text: 'Settings', onPress: () => Linking.openSettings() },
          ],
        );
        return;
      }
      const result = await CameraRoll.getPhotos({
        first: 24,
        after: cursor,
        assetType: 'Photos',
        include: ['filename'],
      });
      setPage(
        result.edges.map(({ node }) => ({
          uri: node.image.uri,
          name: node.image.filename || 'Photo',
          kind: 'photo',
        })),
      );
      setNext(
        result.page_info.has_next_page
          ? result.page_info.end_cursor
          : undefined,
      );
    } catch {
      Alert.alert('Could not open photos', 'Try opening the library again.');
    } finally {
      locking.current = false;
      setBusy(false);
    }
  }
  function append(files: Attachment[]) {
    change(previous => {
      const unique = new Map(previous.map(f => [f.uri, f]));
      for (const file of files) unique.set(file.uri, file);
      return [...unique.values()];
    });
  }
  async function documents() {
    try {
      append(await pickDocuments());
    } catch {
      Alert.alert(
        'Could not attach document',
        'Choose an accessible PDF or Word file.',
      );
    }
  }
  const cover = items.find(f => f.kind === 'photo');
  return (
    <View style={local.section}>
      <Label variant="heading">Photos & documents</Label>
      <View style={styles.row}>
        <Button label="Add photos" onPress={() => browse()} />
        <Button label="Add PDF or Word" onPress={documents} />
      </View>
      {busy && <Label>Opening library…</Label>}
      {page && (
        <Modal animationType="slide" onRequestClose={() => setPage(undefined)}>
          <SafeAreaView style={[styles.fill, local.paper]}>
            <AppHeader title="Choose photos" back={() => setPage(undefined)} />
            <ScrollView contentContainerStyle={styles.page}>
              {page.length === 0 && (
                <Label>No accessible photos in your library.</Label>
              )}
              <View style={local.grid}>
                {page.map(photo => {
                  const selected = items.some(f => f.uri === photo.uri);
                  return (
                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: selected }}
                      accessibilityLabel={photo.name}
                      key={photo.uri}
                      onPress={() =>
                        selected
                          ? change(prev =>
                              prev.filter(f => f.uri !== photo.uri),
                            )
                          : append([photo])
                      }
                      style={local.tile}
                    >
                      <Image style={local.thumb} source={{ uri: photo.uri }} />
                      {selected && (
                        <View style={local.badge}>
                          <Label>✓</Label>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
              <View style={styles.row}>
                {next && (
                  <Button label="Next photos" onPress={() => browse(next)} />
                )}
                <Button
                  label="Done choosing"
                  onPress={() => setPage(undefined)}
                />
              </View>
            </ScrollView>
          </SafeAreaView>
        </Modal>
      )}
      {items.map(file => (
        <View key={file.uri} style={local.section}>
          {file.kind === 'photo' ? (
            <>
              <Image source={{ uri: file.uri }} style={local.strip} />
              <Label variant="caption">
                {cover?.uri === file.uri ? 'Cover photo' : file.name}
              </Label>
            </>
          ) : (
            <Button label={file.name} onPress={() => openDocument(file)} />
          )}
          <View style={styles.row}>
            {file.kind === 'photo' && cover?.uri !== file.uri && (
              <Button
                label="Use as cover"
                onPress={() =>
                  change(prev => [
                    file,
                    ...prev.filter(f => f.uri !== file.uri),
                  ])
                }
              />
            )}
            <Button
              label="Remove"
              onPress={() =>
                change(prev => prev.filter(f => f.uri !== file.uri))
              }
            />
          </View>
        </View>
      ))}
    </View>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    section: { gap: size(8) },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 3 },
    tile: { width: '24%', aspectRatio: 1 },
    thumb: { width: '100%', height: '100%', borderRadius: 8 },
    badge: {
      position: 'absolute',
      bottom: 3,
      right: 3,
      backgroundColor: palette.soft,
      borderRadius: 10,
      paddingHorizontal: 4,
    },
    paper: { backgroundColor: palette.bg },
    strip: { height: size(185), width: '100%', borderRadius: 12 },
  });
