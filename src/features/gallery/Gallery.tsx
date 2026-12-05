import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Linking,
  Modal,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Label, styles, usePalette } from '../../components/ui';
import * as db from '../../database/repository';
import { requestAccess, scan } from './library';
export function Gallery({
  day,
  location,
  close,
  changed,
}: {
  day?: string;
  location?: db.PhotoLocation;
  close: () => void;
  changed: () => void;
}) {
  const [photos, setPhotos] = useState<db.Photo[]>([]),
    [selected, select] = useState<db.Photo>(),
    [status, report] = useState(''),
    [busy, setBusy] = useState(false),
    [more, setMore] = useState(false);
  const stop = useRef(false),
    live = useRef(true),
    running = useRef(false),
    paging = useRef(false),
    p = usePalette();
  const reload = useCallback(async () => {
    const rows = await db.photoPage(0, day, location);
    if (live.current) {
      setPhotos(rows);
      setMore(rows.length === 48);
    }
  }, [day, location]);
  useEffect(() => {
    live.current = true;
    reload().catch(() => report('Could not read photos.'));
    return () => {
      live.current = false;
      stop.current = true;
    };
  }, [reload]);
  async function sync() {
    if (running.current) return;
    running.current = true;
    stop.current = false;
    setBusy(true);
    try {
      if (!(await requestAccess())) {
        report('Photo access is turned off. You can change it in Settings.');
        return;
      }
      const complete = await scan(
        () => stop.current,
        count => {
          if (live.current) report('Indexed ' + count + ' photos this scan…');
          changed();
        },
      );
      if (live.current) {
        report(
          complete
            ? 'Library scan complete.'
            : 'Scan paused. Resume to continue.',
        );
        await reload();
      }
    } catch {
      if (live.current) report('Could not finish the scan. Retry to continue.');
    } finally {
      running.current = false;
      if (live.current) setBusy(false);
    }
  }
  async function next() {
    if (paging.current || !more || busy) return;
    paging.current = true;
    try {
      const rows = await db.photoPage(photos.length, day, location);
      setPhotos(prev => [...prev, ...rows]);
      setMore(rows.length === 48);
    } catch {
      report('Could not load more photos.');
    } finally {
      paging.current = false;
    }
  }
  return (
    <Modal onRequestClose={() => (selected ? select(undefined) : close())}>
      <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
        {selected ? (
          <View style={[styles.page, styles.fill]}>
            <Label variant="heading">{selected.filename || 'Photo'}</Label>
            <Image
              accessibilityLabel="Selected library photo"
              source={{ uri: selected.uri }}
              resizeMode="contain"
              style={styles.fill}
              onError={() =>
                report('This photo is unavailable on this device.')
              }
            />
            <Label>{status}</Label>
            <Button label="Back to photos" onPress={() => select(undefined)} />
          </View>
        ) : (
          <FlatList
            data={photos}
            numColumns={3}
            keyExtractor={photo => photo.id}
            contentContainerStyle={styles.page}
            ListHeaderComponent={
              <View style={styles.page}>
                <Label variant="title">
                  {day || (location ? 'Photos here' : 'My photos')}
                </Label>
                <Label>
                  Index accessible photos on this device. Saved photo locations
                  appear in Places. Originals stay in your library.
                </Label>
                {!day && !location && (
                  <Button
                    primary
                    label={busy ? 'Pause scan' : 'Scan photo library'}
                    onPress={
                      busy
                        ? () => {
                            stop.current = true;
                          }
                        : sync
                    }
                  />
                )}
                <Label>{status}</Label>
                {status.includes('Settings') && (
                  <Button
                    label="Open Settings"
                    onPress={() =>
                      Linking.openSettings().catch(() =>
                        Alert.alert('Settings unavailable'),
                      )
                    }
                  />
                )}
                <Button label="Close" onPress={close} />
              </View>
            }
            ListEmptyComponent={<Label>No indexed photos here yet.</Label>}
            ListFooterComponent={
              more ? (
                <Button label="Load more photos" onPress={next} />
              ) : undefined
            }
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={item.filename || 'Open photo'}
                onPress={() => {
                  report('');
                  select(item);
                }}
                style={local.tile}
              >
                <Image source={{ uri: item.uri }} style={styles.fill} />
              </Pressable>
            )}
          />
        )}
      </SafeAreaView>
    </Modal>
  );
}
const local = StyleSheet.create({
  tile: { width: '33.33%', aspectRatio: 1, padding: 2 },
});
