import React from 'react';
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
import {
  Button,
  Label,
  Masthead,
  usePalette,
  useStyles,
} from '../../components/ui';
import * as db from '../../database/repository';
import { useGallery } from './hooks/useGallery';
import { useWorkspace } from '../../navigation/workspace';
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
  const styles = useStyles();
  const p = usePalette();
  const { openEntry } = useWorkspace();
  const {
    photos,
    selected,
    select,
    status,
    report,
    busy,
    more,
    stop,
    sync,
    next,
  } = useGallery(day, location, changed);
  const [related, setRelated] = React.useState<db.Entry[]>([]);
  React.useEffect(() => {
    let live = true;
    setRelated([]);
    if (selected)
      db.memoriesForPhoto(selected)
        .then(rows => {
          if (live) setRelated(rows);
        })
        .catch(() => {
          if (live) report('Could not read linked memories.');
        });
    return () => {
      live = false;
    };
  }, [selected, report]);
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
            {related.map(entry => (
              <Button
                key={entry.id}
                label={'Read memory · ' + entry.title}
                onPress={() => openEntry(entry)}
              />
            ))}
            <Button label="Back to photos" onPress={() => select(undefined)} />
          </View>
        ) : (
          <FlatList
            data={photos}
            numColumns={3}
            keyExtractor={photo => photo.id}
            contentContainerStyle={styles.page}
            ListHeaderComponent={
              <View style={local.header}>
                <Masthead
                  title={day || (location ? 'Photos here' : 'My photos')}
                  section={location ? 'Place album' : 'Photo library'}
                />
                {location && (
                  <Label variant="caption">
                    {location.latitude}°, {location.longitude}°
                  </Label>
                )}
                {!location && !day && (
                  <Label>
                    Index accessible photos on this device. Saved photo
                    locations appear in Places. Originals stay in your library.
                  </Label>
                )}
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
  header: { gap: 12, marginBottom: 12 },
  tile: { width: '33.33%', aspectRatio: 1, padding: 2 },
});
