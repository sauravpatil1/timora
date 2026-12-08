import { AppHeader } from '../AppHeader';
import React, { useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { Attachment } from '../../database/repository';
import { Button, Label, useStyles } from '../ui';
import { openDocument } from './documents';
export function AttachmentGallery({
  items = [],
  fallback,
  openFallback,
}: {
  items?: Attachment[];
  fallback?: string;
  openFallback?: () => void;
}) {
  const styles = useStyles();
  const [index, select] = useState<number>(),
    [failed, setFailed] = useState<string>();
  const photos = items.filter(f => f.kind === 'photo'),
    documents = items.filter(f => f.kind === 'document');
  const cover = photos[0]?.uri ?? fallback,
    current = index !== undefined ? photos[index] : undefined;
  return (
    <>
      {cover && (
        <Pressable
          disabled={!photos.length && !openFallback}
          accessibilityRole="imagebutton"
          accessibilityLabel={
            photos.length > 1
              ? 'View ' + photos.length + ' attached photos'
              : photos.length === 1
              ? 'View attached photo'
              : 'View photos from this day'
          }
          onPress={() => (photos.length ? select(0) : openFallback?.())}
          style={local.frame}
        >
          {failed === cover ? (
            <Label>Photo unavailable</Label>
          ) : (
            <Image
              accessibilityLabel="Cover photo"
              source={{ uri: cover }}
              onError={() => setFailed(cover)}
              resizeMode="cover"
              style={local.cover}
            />
          )}
          {photos.length > 1 && (
            <Text style={local.count}>{photos.length} photos</Text>
          )}
        </Pressable>
      )}
      {documents.map(file => (
        <Button
          key={file.uri}
          label={file.name}
          onPress={() => openDocument(file)}
        />
      ))}
      {current && index !== undefined && (
        <Modal visible onRequestClose={() => select(undefined)}>
          <SafeAreaView style={local.viewer}>
            <AppHeader title="Photo" back={() => select(undefined)} />
            <Text style={[styles.body, local.name]}>
              {current.name} · {index + 1} / {photos.length}
            </Text>
            {failed === current.uri ? (
              <Text style={[styles.body, local.name]}>Photo unavailable</Text>
            ) : (
              <Image
                source={{ uri: current.uri }}
                onError={() => setFailed(current.uri)}
                resizeMode="contain"
                style={styles.fill}
              />
            )}
            <View style={styles.row}>
              {index > 0 && (
                <Button label="Previous" onPress={() => select(index - 1)} />
              )}
              {index + 1 < photos.length && (
                <Button label="Next" onPress={() => select(index + 1)} />
              )}
              <Button label="Close" onPress={() => select(undefined)} />
            </View>
          </SafeAreaView>
        </Modal>
      )}
    </>
  );
}
const local = StyleSheet.create({
  frame: {
    width: '100%',
    aspectRatio: 1.65,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cover: { width: '100%', height: '100%' },
  count: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    color: 'white',
    backgroundColor: '#24202BD9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  viewer: { flex: 1, backgroundColor: '#17151A', padding: 16 },
  name: { color: 'white', paddingVertical: 12 },
});
