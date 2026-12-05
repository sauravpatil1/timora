import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Pressable,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  Button,
  Card,
  Field,
  Label,
  styles,
  usePalette,
} from './src/components/ui';
import * as db from './src/database/repository';
import { Bucket } from './src/features/Bucket';
import { Editor, type FormKind } from './src/features/Editor';
import { Gallery } from './src/features/gallery/Gallery';
import { Places } from './src/features/gallery/Places';
const localStyles = StyleSheet.create({
  cover: { width: '100%', height: 160, borderRadius: 16 },
});
const tabs = [
  'Timeline',
  'Memories',
  'Create',
  'Places',
  'Bucket list',
] as const;
function Timory({ nativeMapEnabled = false }: { nativeMapEnabled?: boolean }) {
  const [gallery, setGallery] = useState<{
    day?: string;
    location?: db.PhotoLocation;
  }>();
  const p = usePalette(),
    [stage, setStage] = useState<'Loading' | 'Welcome' | 'Ready' | 'Error'>(
      'Loading',
    ),
    [tab, setTab] = useState<(typeof tabs)[number]>('Timeline'),
    [revision, revise] = useState(0),
    [query, search] = useState(''),
    [items, setItems] = useState<db.Entry[]>([]),
    [sheet, showSheet] = useState(false),
    [form, setForm] = useState<FormKind>(),
    [editing, edit] = useState<db.Entry>(),
    [place, selectPlace] = useState('');
  const refresh = useCallback(() => revise(value => value + 1), []);
  async function start() {
    setStage('Loading');
    try {
      await db.initialize();
      setStage((await db.onboarded()) ? 'Ready' : 'Welcome');
    } catch {
      setStage('Error');
    }
  }
  useEffect(() => {
    start();
  }, []);
  useEffect(() => {
    if (stage !== 'Ready') return;
    let live = true;
    const timer = setTimeout(() => {
      db.entries(query)
        .then(rows => {
          if (live) setItems(rows);
        })
        .catch(() => Alert.alert('Could not read your timeline'));
    }, 150);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [revision, query, stage]);
  async function mutate(task: Promise<unknown>) {
    try {
      await task;
      refresh();
    } catch {
      Alert.alert('Could not save this change');
    }
  }
  const visible = items.filter(i =>
    tab === 'Memories'
      ? i.favorite
      : tab === 'Places'
      ? i.place && (!place || i.place === place)
      : true,
  );
  const places = [...new Set(items.map(i => i.place).filter(Boolean))];
  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: p.bg }]}>
      <StatusBar
        barStyle={p.bg === '#14131A' ? 'light-content' : 'dark-content'}
      />
      {stage !== 'Ready' ? (
        <View style={[styles.page, styles.fill, { justifyContent: 'center' }]}>
          <Label variant="caption">TIMORY</Label>
          <Label variant="title">
            {stage === 'Welcome'
              ? 'Your life has a story.'
              : stage === 'Error'
              ? 'Your journal couldn’t open.'
              : 'Opening your journal…'}
          </Label>
          {stage === 'Welcome' && (
            <>
              <Label>Dream it. Live it. Remember it.</Label>
              <Card>
                <Label>
                  Keep a private timeline, collect experiences you want to try,
                  and remember the day you lived them. Your entries stay on this
                  device.
                </Label>
              </Card>
              <Button
                primary
                label="Start my timeline"
                onPress={() =>
                  db
                    .finishWelcome()
                    .then(() => setStage('Ready'))
                    .catch(() => setStage('Error'))
                }
              />
            </>
          )}
          {stage === 'Error' && <Button label="Try again" onPress={start} />}
        </View>
      ) : (
        <>
          {tab === 'Bucket list' ? (
            <Bucket revision={revision} refresh={refresh} create={setForm} />
          ) : (
            <FlatList
              data={visible}
              contentContainerStyle={styles.page}
              keyboardShouldPersistTaps="handled"
              keyExtractor={i => String(i.id)}
              ListHeaderComponent={
                <View style={styles.page}>
                  <Label variant="caption">TIMORY</Label>
                  <Label variant="title">
                    {tab === 'Timeline'
                      ? 'My timeline'
                      : tab === 'Memories'
                      ? 'Favourite memories'
                      : 'My places'}
                  </Label>
                  {tab === 'Places' ? (
                    <Places
                      revision={revision}
                      enabled={nativeMapEnabled}
                      open={location => setGallery({ location })}
                    />
                  ) : (
                    <Button label="Photos" onPress={() => setGallery({})} />
                  )}
                  <Field
                    label="Search your entries"
                    value={query}
                    change={search}
                  />
                  {tab === 'Places' && (
                    <View style={styles.row}>
                      {places.map(name => (
                        <Button
                          key={name}
                          primary={name === place}
                          label={name}
                          onPress={() =>
                            selectPlace(place === name ? '' : name)
                          }
                        />
                      ))}
                    </View>
                  )}
                </View>
              }
              ListEmptyComponent={
                <Card>
                  <Label variant="heading">
                    {query
                      ? 'No matching entries'
                      : tab === 'Timeline'
                      ? 'What would you like to remember?'
                      : tab === 'Memories'
                      ? 'Keep a favourite here'
                      : 'Where did it happen?'}
                  </Label>
                  <Label>
                    {tab === 'Memories'
                      ? 'Tap Favourite on any timeline entry.'
                      : tab === 'Places'
                      ? 'Add a place to a memory to see it here.'
                      : 'Capture a moment, milestone or private journal entry.'}
                  </Label>
                  <Button
                    label="Create a memory"
                    onPress={() => setForm('Memory')}
                  />
                </Card>
              }
              renderItem={({ item }) => (
                <Card>
                  <Label variant="caption">
                    {[item.day, item.kind, item.place]
                      .filter(Boolean)
                      .join('  ·  ')}
                  </Label>
                  {item.coverUri && (
                    <Image
                      source={{ uri: item.coverUri }}
                      accessibilityLabel="Photo memory cover"
                      style={localStyles.cover}
                    />
                  )}
                  <Label variant="heading">{item.title}</Label>
                  {item.photoDay && (
                    <Button
                      label="View photos"
                      onPress={() => setGallery({ day: item.photoDay })}
                    />
                  )}
                  {!!item.body && <Label>{item.body}</Label>}
                  <View style={styles.row}>
                    <Button
                      label={item.favorite ? 'Unfavourite' : 'Favourite'}
                      onPress={() => mutate(db.favorite(item.id))}
                    />
                    <Button
                      label="Edit"
                      onPress={() => {
                        edit(item);
                        setForm(item.kind);
                      }}
                    />
                    <Button
                      label="Share"
                      onPress={() =>
                        Share.share({
                          message: [item.title, item.body]
                            .filter(Boolean)
                            .join('\n'),
                        }).catch(() => Alert.alert('Sharing unavailable'))
                      }
                    />
                    <Button
                      label="Delete"
                      onPress={() =>
                        Alert.alert(
                          'Delete this entry?',
                          item.kind === 'Achievement'
                            ? 'This also undoes completion of the experience.'
                            : 'This removes the saved entry.',
                          [
                            { text: 'Cancel' },
                            {
                              text: 'Delete',
                              style: 'destructive',
                              onPress: () => mutate(db.removeEntry(item.id)),
                            },
                          ],
                        )
                      }
                    />
                  </View>
                </Card>
              )}
            />
          )}
          <View style={{ flexDirection: 'row', backgroundColor: p.surface }}>
            {tabs.map((t, i) => (
              <Pressable
                key={t}
                accessibilityRole="button"
                accessibilityState={{ selected: t === tab }}
                style={{
                  flex: 1,
                  minHeight: 58,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => {
                  if (t === 'Create') showSheet(true);
                  else {
                    setTab(t);
                    search('');
                    selectPlace('');
                  }
                }}
              >
                <Text style={{ color: p.accent, fontSize: 20 }}>
                  {['◷', '♡', '＋', '◎', '☆'][i]}
                </Text>
                <Text
                  style={{
                    color: t === tab ? p.accent : p.muted,
                    fontSize: 11,
                  }}
                >
                  {t}
                </Text>
              </Pressable>
            ))}
          </View>
        </>
      )}
      {sheet && (
        <Modal
          transparent
          animationType="slide"
          onRequestClose={() => showSheet(false)}
        >
          <SafeAreaView
            style={[
              styles.fill,
              { justifyContent: 'flex-end', backgroundColor: '#0006' },
            ]}
          >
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
                    showSheet(false);
                    setForm(kind);
                  }}
                />
              ))}
              <Button
                label="Import photos"
                onPress={() => {
                  showSheet(false);
                  setGallery({});
                }}
              />
              <Button label="Cancel" onPress={() => showSheet(false)} />
            </View>
          </SafeAreaView>
        </Modal>
      )}
      {gallery && (
        <Gallery
          day={gallery.day}
          location={gallery.location}
          changed={refresh}
          close={() => setGallery(undefined)}
        />
      )}
      {form && (
        <Editor
          kind={form}
          entry={editing}
          close={() => {
            setForm(undefined);
            edit(undefined);
          }}
          saved={() => {
            setTab(
              form === 'Bucket list' || form === 'Experience'
                ? 'Bucket list'
                : 'Timeline',
            );
            search('');
            setForm(undefined);
            edit(undefined);
            refresh();
          }}
        />
      )}
    </SafeAreaView>
  );
}
export default function App(props: { nativeMapEnabled?: boolean } = {}) {
  return (
    <SafeAreaProvider>
      <Timory {...props} />
    </SafeAreaProvider>
  );
}
