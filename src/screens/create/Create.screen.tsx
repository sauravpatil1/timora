import React from 'react';
import { ScrollView, Pressable, View } from 'react-native';
import { Button, Label, Masthead, useStyles } from '../../components/ui';
import { useWorkspace } from '../../navigation/workspace';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
export function CreateScreen() {
  const styles = useStyles();
  const { openEditor, openGallery } = useWorkspace();
  const nav =
    useNavigation<BottomTabNavigationProp<{ 'Bucket list': undefined }>>();
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Masthead settings section="New entry" title="Create" />
      <Label variant="heading">What are you keeping?</Label>
      {(
        [
          ['Memory', 'A memory', 'A moment worth coming back to.'],
          ['Milestone', 'A milestone', 'Mark a first, a finish, or a change.'],
          ['Journal', 'A journal entry', 'Keep a few words from today.'],
        ] as const
      ).map(([kind, title, hint], i) => (
        <Pressable
          accessibilityRole="button"
          key={kind}
          onPress={() => openEditor(kind)}
          style={[styles.card, styles.row]}
        >
          <Label variant="caption">0{i + 1}</Label>
          <View style={styles.fill}>
            <Label variant="heading">{title}</Label>
            <Label>{hint}</Label>
          </View>
          <Label>›</Label>
        </Pressable>
      ))}
      <Label variant="heading">Your bucket list</Label>
      <Button
        primary
        label="Explore experiences   →"
        onPress={() => nav.navigate('Bucket list')}
      />
      <View style={styles.row}>
        <Button label="New list" onPress={() => openEditor('Bucket list')} />
        <Button
          label="New experience"
          onPress={() => openEditor('Experience')}
        />
      </View>
      <Button label="Import photos" onPress={() => openGallery({})} />
    </ScrollView>
  );
}
