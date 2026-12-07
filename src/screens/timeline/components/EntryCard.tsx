import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import type { Entry } from '../../../database/repository';
import { useWorkspace } from '../../../navigation/workspace';
import { JournalCover } from '../../../components/JournalCover';
import { Label, palette, styles } from '../../../components/ui';
import { coverOf, monthName, photoCaption } from '../../../utils/journal';
export function EntryCard({
  item,
  hero = false,
}: {
  item: Entry;
  hero?: boolean;
}) {
  const { openEntry } = useWorkspace();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={() => openEntry(item)}
      style={local.row}
    >
      <View style={local.date}>
        <Label variant="heading">{item.day.slice(8)}</Label>
        <Label variant="caption">
          {monthName(item.day, true).toUpperCase()}
        </Label>
      </View>
      <View style={local.spine}>
        <View style={local.dot} />
      </View>
      <View style={[local.content, !hero && local.compact]}>
        {(hero || coverOf(item)) && (
          <View style={!hero && local.thumb}>
            <JournalCover
              uri={coverOf(item)}
              title={item.title}
              ratio={hero ? 1.8 : 1}
            />
          </View>
        )}
        <View style={styles.fill}>
          <Label variant="caption">
            {item.kind.toUpperCase()}
            {photoCaption(item)}
          </Label>
          <Label variant="heading">{item.title}</Label>
          {!!item.place && <Label variant="caption">{item.place}</Label>}
        </View>
      </View>
    </Pressable>
  );
}
const local = StyleSheet.create({
  row: { flexDirection: 'row' },
  date: { width: 43 },
  spine: { width: 16, borderLeftWidth: 1, borderColor: palette.rule },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: palette.accent,
    marginLeft: -5,
    marginTop: 9,
  },
  content: { gap: 9, flex: 1, paddingBottom: 40 },
  compact: { flexDirection: 'row' },
  thumb: { width: 76 },
});
