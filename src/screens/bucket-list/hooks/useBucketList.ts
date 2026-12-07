import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import * as db from '../../../database/repository';
export function useBucketList(revision: number, refresh: () => void) {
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
  return {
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
  };
}
