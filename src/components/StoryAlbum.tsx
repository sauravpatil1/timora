import { useThemedStyles } from '../theme/ThemeProvider';
import type { Tokens } from '../theme/themes';
import React from 'react';
import {
  BackHandler,
  FlatList,
  Pressable,
  View,
  StyleSheet,
} from 'react-native';
import { Button, Label, Masthead, useStyles } from './ui';
import { JournalCover } from './JournalCover';
import { coverOf } from '../utils/journal';
import type { Entry } from '../database/repository';
import { useWorkspace } from '../navigation/workspace';
import { useFocusEffect } from '@react-navigation/native';
export function StoryAlbum({
  title,
  section,
  back,
  close,
  entries,
}: {
  title: string;
  section: string;
  back: string;
  close: () => void;
  entries: Entry[];
}) {
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  useFocusEffect(
    React.useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        close();
        return true;
      });
      return () => sub.remove();
    }, [close]),
  );
  const { openEntry } = useWorkspace();
  return (
    <FlatList
      contentContainerStyle={styles.page}
      data={entries}
      keyExtractor={e => String(e.id)}
      ListHeaderComponent={
        <View style={local.header}>
          <Button label={'‹  ' + back} onPress={close} />
          <Masthead title={title} section={section} />
          <Label variant="caption">
            {entries.length} {entries.length === 1 ? 'STORY' : 'STORIES'}
          </Label>
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => openEntry(item)}
          style={local.row}
        >
          <View style={local.cover}>
            <JournalCover uri={coverOf(item)} title={item.title} ratio={1.25} />
          </View>
          <View style={styles.fill}>
            <Label variant="heading">{item.title}</Label>
            <Label variant="caption">
              {[item.day, item.place].filter(Boolean).join('   /   ')}
            </Label>
          </View>
        </Pressable>
      )}
    />
  );
}
const makeLocal = ({ size }: Tokens) =>
  StyleSheet.create({
    header: { gap: size(14) },
    row: {
      flexDirection: 'row',
      gap: size(14),
      alignItems: 'center',
      paddingVertical: size(8),
    },
    cover: { width: '34%' },
  });
