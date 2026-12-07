import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Label, Masthead, useStyles } from '../../components/ui';
import { useAppearance } from '../../theme/ThemeProvider';
import { themes, type ThemeName } from '../../theme/themes';
export function SettingsScreen({ close }: { close: () => void }) {
  const { palette, name, select, size } = useAppearance(),
    styles = useStyles();
  return (
    <Modal onRequestClose={close} animationType="slide">
      <SafeAreaView style={[styles.fill, { backgroundColor: palette.bg }]}>
        <ScrollView contentContainerStyle={styles.page}>
          <Masthead title="Settings" section="Personal journal" />
          <Label variant="heading">Appearance</Label>
          <View accessibilityRole="radiogroup" style={local.options}>
            {(Object.keys(themes) as ThemeName[]).map(option => {
              const colors = themes[option],
                checked = option === name;
              return (
                <Pressable
                  key={option}
                  accessibilityRole="radio"
                  accessibilityLabel={option}
                  accessibilityState={{ checked }}
                  onPress={() => select(option)}
                  style={[
                    local.choice,
                    {
                      padding: size(18),
                      backgroundColor: colors.bg,
                      borderColor: checked ? palette.accent : palette.rule,
                    },
                  ]}
                >
                  <View
                    style={[local.sample, { backgroundColor: colors.soft }]}
                  >
                    <Text
                      style={[
                        styles.heading,
                        { color: colors.ink, fontSize: size(24) },
                      ]}
                    >
                      Aa
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.heading,
                      styles.fill,
                      { color: colors.ink, fontSize: size(22) },
                    ]}
                  >
                    {option}
                  </Text>
                  <Text style={{ color: colors.accent, fontSize: size(22) }}>
                    {checked ? '●' : '○'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Button primary label="Done" onPress={close} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
const local = StyleSheet.create({
  options: { gap: 12 },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 8,
    borderWidth: 2,
  },
  sample: {
    width: 44,
    minHeight: 44,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
