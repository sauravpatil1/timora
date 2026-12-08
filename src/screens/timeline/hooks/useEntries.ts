import { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { Alert } from 'react-native';
import * as db from '../../../database/repository';
import { useWorkspace } from '../../../navigation/workspace';
export function useEntries(initialQuery = '') {
  const focused = useIsFocused();
  const { revision } = useWorkspace();
  const [items, setItems] = useState<db.Entry[]>([]),
    [query, search] = useState(initialQuery);
  useEffect(() => {
    if (!focused) return;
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
  }, [focused, revision, query]);
  return { items, query, search };
}
