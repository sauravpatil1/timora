import React, { useEffect, useState } from 'react';
import { FlatList, View, Alert } from 'react-native';
import { Button, Card, Field, Label, styles } from '../components/ui';
import * as db from '../database/repository';
import { Checklist } from './Checklist';
export function Bucket({
  revision,
  refresh,
  create,
}: {
  revision: number;
  refresh: () => void;
  create: (kind: 'Experience' | 'Bucket list') => void;
}) {
  const [checklist, showChecklist] = useState<db.Dream>();
  const [mode, setMode] = useState<'Discover' | 'Saved' | 'Lists'>('Discover'),
    [selected, select] = useState<number>(),
    [all, setAll] = useState<db.Dream[]>([]),
    [lists, setLists] = useState<db.Collection[]>([]),
    [members, setMembers] = useState<number[]>([]),
    [query, search] = useState(''),
    [adding, setAdding] = useState(false);
  useEffect(() => {
    let live = true;
    Promise.all([
      db.dreams(),
      db.lists(),
      selected ? db.membership(selected) : Promise.resolve([]),
    ])
      .then(([d, l, m]) => {
        if (live) {
          setAll(d);
          setLists(l);
          setMembers(m);
        }
      })
      .catch(() => Alert.alert('Could not read bucket lists'));
    return () => {
      live = false;
    };
  }, [revision, selected]);
  async function change(p: Promise<unknown>) {
    try {
      await p;
      refresh();
    } catch {
      Alert.alert('Could not save this change');
    }
  }
  const list = lists.find(l => l.id === selected),
    visible = all.filter(
      d =>
        (!list || adding || members.includes(d.id)) &&
        (mode !== 'Saved' || d.saved) &&
        [d.title, d.category]
          .join(' ')
          .toLowerCase()
          .includes(query.toLowerCase()),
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
          <Label variant="caption">{d.category}</Label>
          <Label variant="heading">{d.title}</Label>
          {!!d.body && <Label>{d.body}</Label>}
          <View style={styles.row}>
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
