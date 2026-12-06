import { AttachmentGallery } from '../../components/attachments/AttachmentGallery';
import React, { useState } from 'react';
import { FlatList, View } from 'react-native';
import { Button, Card, Field, Label, styles } from '../../components/ui';
import * as db from '../../database/repository';
import { Checklist } from './components/Checklist';
import { useWorkspace } from '../../navigation/workspace';
import { useBucketList } from './hooks/useBucketList';
import {
  EditAttachments,
  type AttachmentTarget,
} from './components/EditAttachments';
export function BucketListScreen() {
  const { revision, refresh, openEditor: create } = useWorkspace();
  const [target, setTarget] = useState<AttachmentTarget>();
  const [checklist, showChecklist] = useState<db.Dream>();
  const {
    mode,
    setMode,
    select,
    lists,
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
  if (checklist)
    return (
      <Checklist dream={checklist} close={() => showChecklist(undefined)} />
    );
  return (
    <FlatList
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.page}
      data={mode === 'Lists' && !list ? [] : visible}
      keyExtractor={d => String(d.id)}
      ListHeaderComponent={
        <View style={styles.page}>
          <Label variant="title">{list?.title ?? 'Bucket list'}</Label>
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
          <AttachmentGallery items={d.attachments} />
          <Label variant="caption">{d.category}</Label>
          <Label variant="heading">{d.title}</Label>
          {!!d.body && <Label>{d.body}</Label>}
          <View style={styles.row}>
            <Button
              label="Attachments"
              onPress={() => setTarget({ ...d, owner: 'dream' })}
            />
            <Button label="Checklist" onPress={() => showChecklist(d)} />
            <Button
              label={d.saved ? 'Unsave' : 'Save'}
              onPress={() => change(db.like(d.id))}
            />
            <Button
              primary
              label={d.done ? 'Undo completion' : 'Mark complete'}
              onPress={() => change(db.complete(d.id, !d.done))}
            />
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
  );
}
