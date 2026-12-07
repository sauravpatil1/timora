import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import React, { useState } from 'react';
import { FlatList, View, Pressable, Image } from 'react-native';
import {
  Button,
  Card,
  Field,
  Label,
  Masthead,
  palette,
  styles,
} from '../../components/ui';
import * as db from '../../database/repository';
import { ExperienceScreen } from './Experience.screen';
import { JournalCover } from '../../components/JournalCover';
import { coverOf } from '../../utils/journal';
import { useWorkspace } from '../../navigation/workspace';
import { useBucketList } from './hooks/useBucketList';
import {
  EditAttachments,
  type AttachmentTarget,
} from './components/EditAttachments';
export function BucketListScreen() {
  const { revision, refresh, openEditor: create } = useWorkspace();
  const [target, setTarget] = useState<AttachmentTarget>();
  const [experience, showExperience] = useState<number>();
  const {
    mode,
    setMode,
    select,
    lists,
    all,
    members,
    query,
    search,
    adding,
    setAdding,
    change,
    list,
    visible,
  } = useBucketList(revision, refresh);
  if (target)
    return (
      <EditAttachments
        target={target}
        close={() => setTarget(undefined)}
        saved={() => {
          setTarget(undefined);
          refresh();
        }}
      />
    );
  const active = all.find(d => d.id === experience);
  return (
    <>
      {active && (
        <ExperienceScreen
          dream={active}
          close={() => showExperience(undefined)}
        />
      )}
      <FlatList
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.page}
        data={mode === 'Lists' && !list ? [] : visible}
        keyExtractor={d => String(d.id)}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            <Masthead
              section="Future chapters"
              title={list?.title ?? 'Bucket list'}
            />
            {list ? (
              <>
                <AttachmentGallery items={list.attachments} />
                <Button
                  label="Edit attachments"
                  onPress={() => setTarget({ ...list, owner: 'list' })}
                />
                <Label>{list.body}</Label>
                <Label variant="caption">
                  {list.target_kind} {list.target}
                </Label>
                <Label>
                  {list.complete} of {list.total} completed
                </Label>
                <View style={{ height: 5, backgroundColor: palette.soft }}>
                  <View
                    style={{
                      height: 5,
                      backgroundColor: palette.green,
                      width: `${
                        list.total ? (100 * list.complete) / list.total : 0
                      }%`,
                    }}
                  />
                </View>
                <Button
                  label={adding ? 'Show my list' : 'Choose experiences'}
                  onPress={() => setAdding(!adding)}
                />
                <Button label="All lists" onPress={() => select(undefined)} />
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
              onPress={() => showExperience(d.id)}
              style={{ gap: 6 }}
            >
              {coverOf(d) ? (
                <JournalCover uri={coverOf(d)} title={d.title} />
              ) : d.id === 1 ? (
                <Image
                  source={require('../../assets/art/sleeper.jpg')}
                  style={{ width: '100%', aspectRatio: 2, borderRadius: 4 }}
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
