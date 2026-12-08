import { useAppNavigation } from '../../navigation/routes';
import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import React from 'react';
import { StyleSheet, FlatList, View, Pressable, Image } from 'react-native';
import { Button, Card, Field, Label, useStyles } from '../../components/ui';
import * as db from '../../database/repository';
import { JournalCover } from '../../components/JournalCover';
import { coverOf } from '../../utils/journal';
import { useWorkspace } from '../../navigation/workspace';
import { useBucketList } from './hooks/useBucketList';
export function BucketListScreen({ listId }: { listId?: number } = {}) {
  const nav = useAppNavigation();
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  const { revision, refresh, openEditor: create } = useWorkspace();
  const {
    mode,
    setMode,
    lists,
    members,
    query,
    search,
    adding,
    setAdding,
    change,
    list,
    visible,
  } = useBucketList(revision, refresh, listId);
  function select(id: number) {
    const item = lists.find(l => l.id === id);
    if (item) nav.push('Collection', { id, title: item.title });
  }
  return (
    <>
      <FlatList
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.page}
        data={mode === 'Lists' && !list ? [] : visible}
        keyExtractor={d => String(d.id)}
        ListHeaderComponent={
          <View style={local.header}>
            {!list && mode === 'Discover' && lists[0] && (
              <Pressable
                accessibilityRole="button"
                style={local.tile}
                onPress={() => {
                  select(lists[0].id);
                  setAdding(false);
                  search('');
                }}
              >
                <Label variant="caption">MY LIST</Label>
                <Label variant="heading">{lists[0].title} ›</Label>
                <Label>
                  {lists[0].complete} of {lists[0].total} experiences complete
                </Label>
                <View style={local.track}>
                  <View
                    style={[
                      local.progress,
                      {
                        width: `${
                          lists[0].total
                            ? (100 * lists[0].complete) / lists[0].total
                            : 0
                        }%`,
                      },
                    ]}
                  />
                </View>
              </Pressable>
            )}
            {list ? (
              <>
                <AttachmentGallery items={list.attachments} />
                <Button
                  label="Edit attachments"
                  onPress={() =>
                    nav.push('Attachments', {
                      target: { ...list, owner: 'list' },
                    })
                  }
                />
                <Label>{list.body}</Label>
                <Label variant="caption">
                  {list.target_kind} {list.target}
                </Label>
                <Label>
                  {list.complete} of {list.total} completed
                </Label>
                <View style={local.track}>
                  <View
                    style={[
                      local.progress,
                      {
                        width: `${
                          list.total ? (100 * list.complete) / list.total : 0
                        }%`,
                      },
                    ]}
                  />
                </View>
                <Button
                  label={adding ? 'Show my list' : 'Choose experiences'}
                  onPress={() => setAdding(!adding)}
                />
              </>
            ) : (
              <>
                <View style={styles.row}>
                  {(['Discover', 'Saved', 'Lists'] as const).map(m => (
                    <Button
                      key={m}
                      primary={mode === m}
                      label={m}
                      onPress={() => setMode(m)}
                    />
                  ))}
                </View>
                <Button
                  label={
                    mode === 'Lists'
                      ? 'Create a bucket list'
                      : 'Create an experience'
                  }
                  onPress={() =>
                    create(mode === 'Lists' ? 'Bucket list' : 'Experience')
                  }
                />
              </>
            )}
            {mode === 'Lists' && !list ? (
              lists.map(l => (
                <Card key={l.id}>
                  <AttachmentGallery items={l.attachments} />
                  <Label variant="heading">{l.title}</Label>
                  <Label>
                    {l.complete} of {l.total} completed
                  </Label>
                  <Button
                    label="Open list"
                    onPress={() => {
                      select(l.id);
                      setAdding(false);
                      search('');
                    }}
                  />
                </Card>
              ))
            ) : (
              <Field
                label="Search experiences or categories"
                value={query}
                change={search}
              />
            )}
          </View>
        }
        ListEmptyComponent={
          <Label>
            {mode === 'Lists' && !list
              ? lists.length
                ? ''
                : 'Create a list for your next chapter.'
              : 'No matching experiences.'}
          </Label>
        }
        renderItem={({ item: d }) => (
          <Card>
            <Pressable
              accessibilityRole="button"
              onPress={() => nav.push('Experience', { dream: d })}
              style={local.tile}
            >
              {coverOf(d) ? (
                <JournalCover uri={coverOf(d)} title={d.title} />
              ) : d.id === 1 ? (
                <Image
                  source={require('../../assets/art/sleeper.jpg')}
                  style={local.cover}
                />
              ) : null}
              <Label variant="caption">
                {d.category.toUpperCase()} / {d.done ? 'LIVED' : 'EXPERIENCE'}
              </Label>
              <Label variant="heading">{d.title} ›</Label>
            </Pressable>
            <View style={styles.row}>
              {list && (
                <Button
                  label={
                    members.includes(d.id) ? 'Remove from list' : 'Add to list'
                  }
                  onPress={() =>
                    change(db.setMember(list.id, d.id, !members.includes(d.id)))
                  }
                />
              )}
            </View>
          </Card>
        )}
      />
    </>
  );
}

const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    progress: { height: 5, backgroundColor: palette.green },
    header: { gap: size(14) },
    track: { height: 5, backgroundColor: palette.soft },
    tile: { gap: size(6) },
    cover: {
      width: '100%',
      height: undefined,
      aspectRatio: 2,
      borderRadius: 4,
    },
  });
