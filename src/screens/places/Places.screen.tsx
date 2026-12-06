import React, { useState } from 'react';
import { View } from 'react-native';
import { useWorkspace } from '../../navigation/workspace';
import { Button, styles } from '../../components/ui';
import { PhotoPlaces } from './components/PhotoPlaces';
import { EntryFeed } from '../timeline/components/EntryFeed';
import { useEntries } from '../timeline/hooks/useEntries';
export function PlacesScreen() {
  const { items, query, search } = useEntries();
  const [place, select] = useState('');
  const { openGallery, nativeMapEnabled, revision } = useWorkspace();
  const names = [...new Set(items.map(item => item.place).filter(Boolean))];
  return (
    <EntryFeed
      title="My places"
      entries={items.filter(
        item => item.place && (!place || item.place === place),
      )}
      query={query}
      search={search}
      emptyTitle="Where did it happen?"
      emptyHint="Add a place to a memory to see it here."
      header={
        <PhotoPlaces
          enabled={nativeMapEnabled}
          revision={revision}
          open={location => openGallery({ location })}
        />
      }
      filters={
        <View style={styles.row}>
          {names.map(name => (
            <Button
              key={name}
              label={name}
              primary={place === name}
              onPress={() => select(name === place ? '' : name)}
            />
          ))}
        </View>
      }
    />
  );
}
