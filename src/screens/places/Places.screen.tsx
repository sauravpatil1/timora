import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useWorkspace } from '../../navigation/workspace';
import { Button, Field, Label, Masthead, useStyles } from '../../components/ui';
import { JournalMap } from '../../components/map/JournalMap';
import { placesViewport } from '../../utils/coordinates';
import { type PlacePin } from '../../components/map/PinPrint';
import { JournalCover } from '../../components/JournalCover';
import { StoryAlbum } from '../../components/StoryAlbum';
import { coverOf } from '../../utils/journal';
import { useEntries } from '../timeline/hooks/useEntries';
import { photoPlaces, type Entry } from '../../database/repository';
import { openGoogleMaps } from './utils/openGoogleMaps';
type PhotoPlace = Awaited<ReturnType<typeof photoPlaces>>[number];
type Place = PlacePin & { entries: Entry[]; photos?: PhotoPlace };
function buildPlaces(entries: Entry[], photos: PhotoPlace[]) {
  const groups = new Map<string, Place>();
  for (const entry of entries) {
    const { latitude, longitude } = entry,
      name = entry.place.trim();
    if (latitude == null || longitude == null) {
      if (!name) continue;
    }
    const located = latitude != null && longitude != null;
    const id = located
      ? latitude.toFixed(3) + ',' + longitude.toFixed(3)
      : 'name:' + name;
    const group: Place = groups.get(id) ?? {
      id,
      latitude: latitude ?? 0,
      longitude: longitude ?? 0,
      label: name || entry.title,
      cover: coverOf(entry),
      entries: [],
    };
    group.entries.push(entry);
    group.cover ??= coverOf(entry);
    groups.set(id, group);
  }
  for (const photo of photos) {
    const id = photo.latitude.toFixed(3) + ',' + photo.longitude.toFixed(3);
    const group: Place = groups.get(id) ?? {
      id,
      latitude: photo.latitude,
      longitude: photo.longitude,
      label: photo.total === 1 ? '1 photo' : photo.total + ' photos',
      entries: [],
    };
    group.photos = photo;
    group.cover ??= photo.uri;
    groups.set(id, group);
  }
  return [...groups.values()];
}
export function PlacesScreen() {
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  const { items } = useEntries(),
    { revision, openGallery, openEditor } = useWorkspace();
  const [photos, setPhotos] = useState<PhotoPlace[]>([]),
    [selected, select] = useState(''),
    [browse, setBrowse] = useState(false),
    [query, search] = useState(''),
    [mapTouch, touch] = useState(false);
  const { height, width } = useWindowDimensions();
  const mapHeight = Math.min(465, Math.max(245, height * 0.48));
  useEffect(() => {
    let live = true;
    photoPlaces()
      .then(rows => {
        if (live) setPhotos(rows);
      })
      .catch(() => Alert.alert('Could not read photo locations'));
    return () => {
      live = false;
    };
  }, [revision]);
  const groups = useMemo(() => buildPlaces(items, photos), [items, photos]),
    pins = groups.filter(g => !g.id.startsWith('name:')),
    active = groups.find(g => g.id === selected);
  const viewport = placesViewport(pins, width, mapHeight);
  useFocusEffect(
    React.useCallback(() => {
      if (!browse || active) return;
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        setBrowse(false);
        return true;
      });
      return () => sub.remove();
    }, [browse, active]),
  );
  if (active)
    return (
      <View style={styles.fill}>
        <StoryAlbum
          title={active.label}
          section="Place album"
          entries={active.entries}
          back="Places"
          close={() => select('')}
        />
        <View style={local.actions}>
          {active.photos && (
            <Button
              primary
              label={'View photos here · ' + active.photos.total}
              onPress={() => openGallery({ location: active.photos })}
            />
          )}
          {!active.id.startsWith('name:') && (
            <Button
              label="Open in Google Maps"
              onPress={() => openGoogleMaps(active)}
            />
          )}
        </View>
      </View>
    );
  if (browse)
    return (
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.page}
      >
        <Button label="‹  Places map" onPress={() => setBrowse(false)} />
        <Masthead settings title="Place albums" section="Location index" />
        <Field label="Find a place" value={query} change={search} />
        {groups
          .filter(g => g.label.toLowerCase().includes(query.toLowerCase()))
          .map(g => (
            <Pressable
              accessibilityRole="button"
              key={g.id}
              style={local.row}
              onPress={() => select(g.id)}
            >
              <View style={local.thumb}>
                <JournalCover title={g.label} uri={g.cover} ratio={1} />
              </View>
              <View style={styles.fill}>
                <Label variant="heading">{g.label}</Label>
                <Label variant="caption">
                  {g.entries.length} STORIES
                  {g.photos ? '   /   ' + g.photos.total + ' PHOTOS' : ''}
                </Label>
              </View>
            </Pressable>
          ))}
        <Button label="Browse photo library" onPress={() => openGallery({})} />
      </ScrollView>
    );
  const headline =
    groups.length === 0
      ? 'Your places'
      : groups.length === 1
      ? 'One place to revisit'
      : groups.length === 2
      ? 'Two places to revisit'
      : groups.length + ' places to revisit';
  return (
    <ScrollView scrollEnabled={!mapTouch} contentContainerStyle={local.page}>
      <View style={local.header}>
        <Masthead settings title="Places" section="Location index" />
      </View>
      <View
        style={[local.map, { height: mapHeight }]}
        onTouchStart={() => touch(true)}
        onTouchCancel={() => touch(false)}
        onTouchEnd={() => touch(false)}
      >
        <JournalMap
          key={
            viewport.center.latitude +
            ',' +
            viewport.center.longitude +
            ',' +
            viewport.zoom
          }
          {...viewport}
          pins={pins}
          onPin={select}
        />
      </View>
      <View style={local.summary}>
        <Label variant="caption">
          {(pins[0]?.entries[0]?.place || 'MEMORY MAP').toUpperCase()}
        </Label>
        <Label variant="heading">{headline}</Label>
        <Label>
          {pins.length
            ? 'Tap a pin to see its photos and memories.'
            : 'Choose a map pin when you save a memory, or scan photos with location data.'}
        </Label>
        {groups.length > 0 ? (
          <Button
            label="Browse place memories   →"
            onPress={() => setBrowse(true)}
          />
        ) : (
          <Button
            primary
            label="Create a memory"
            onPress={() => openEditor('Memory')}
          />
        )}
        <Button label="Browse photo library" onPress={() => openGallery({})} />
      </View>
    </ScrollView>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    page: { paddingBottom: size(20) },
    header: {
      paddingHorizontal: size(24),
      paddingTop: size(24),
      paddingBottom: size(16),
    },
    map: { backgroundColor: palette.soft, overflow: 'hidden' },
    summary: { padding: size(24), gap: size(12) },
    row: { flexDirection: 'row', gap: size(12), alignItems: 'center' },
    thumb: { width: size(72) },
    actions: { gap: size(8), padding: size(16) },
  });
