import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput,
  Platform,
} from 'react-native';
import { useAppearance, useThemedStyles } from '../theme/ThemeProvider';
import type { Tokens } from '../theme/themes';
import { useWorkspace } from '../navigation/workspace';
export function usePalette() {
  return useAppearance().palette;
}
export function useStyles() {
  return useThemedStyles(makeStyles);
}
function SettingsButton() {
  const { openSettings } = useWorkspace(),
    { palette, size } = useAppearance();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Settings"
      hitSlop={4}
      onPress={openSettings}
      style={chrome.settingsButton}
    >
      <Image
        accessible={false}
        source={require('../assets/icons/settings.png')}
        resizeMode="contain"
        style={{ width: size(24), height: size(24), tintColor: palette.ink }}
      />
    </Pressable>
  );
}
const chrome = StyleSheet.create({
  settingsButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
const sans = Platform.OS === 'ios' ? 'DM Sans' : 'DMSans';
export function Label({
  children,
  variant = 'body',
}: {
  children: React.ReactNode;
  variant?: 'title' | 'body' | 'caption' | 'heading';
}) {
  const styles = useStyles();
  return <Text style={styles[variant]}>{children}</Text>;
}
export function Rule() {
  const styles = useStyles();
  return <View style={styles.rule} />;
}
export function Masthead({
  section,
  title,
  settings = false,
}: {
  settings?: boolean;
  section: string;
  title: string;
}) {
  const styles = useStyles();
  return (
    <View style={styles.header}>
      <View style={chrome.top}>
        <Label variant="caption">TIMORY / {section.toUpperCase()}</Label>
        {settings && <SettingsButton />}
      </View>
      <Label variant="title">{title}</Label>
      <Rule />
    </View>
  );
}
export function Button({
  label,
  onPress,
  primary = false,
}: {
  label: string;
  onPress: () => void;
  primary?: boolean;
}) {
  const styles = useStyles();
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: primary ? palette.green : palette.soft,
          opacity: pressed ? 0.72 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.buttonLabel,
          {
            fontFamily: sans,
            color: primary ? palette.bg : palette.ink,
          },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function Card({ children }: { children: React.ReactNode }) {
  const styles = useStyles();
  return <View style={styles.card}>{children}</View>;
}
export function Field({
  label,
  value,
  change,
  multiline = false,
}: {
  label: string;
  value: string;
  change: (v: string) => void;
  multiline?: boolean;
}) {
  const styles = useStyles();
  const palette = usePalette();
  return (
    <View>
      <Label variant="caption">{label.toUpperCase()}</Label>
      <TextInput
        accessibilityLabel={label}
        placeholder={label}
        placeholderTextColor={palette.muted}
        multiline={multiline}
        value={value}
        onChangeText={change}
        style={styles.field}
      />
    </View>
  );
}
const makeStyles = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    buttonLabel: { fontSize: size(15) },
    title: {
      fontFamily: 'DMSerifDisplay-Regular',
      fontSize: size(45),
      lineHeight: size(53),
      color: palette.ink,
    },
    heading: {
      fontFamily: 'DMSerifDisplay-Regular',
      fontSize: size(25),
      lineHeight: size(31),
      color: palette.ink,
    },
    caption: {
      fontFamily: 'SpaceMono-Regular',
      fontSize: size(11),
      letterSpacing: 0.5,
      color: palette.muted,
    },
    body: {
      fontFamily: sans,
      fontSize: size(16),
      lineHeight: size(23),
      color: palette.ink,
    },
    button: {
      minHeight: Math.max(44, size(44)),
      paddingHorizontal: size(14),
      borderRadius: 5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    card: {
      paddingVertical: size(18),
      gap: size(9),
      borderBottomColor: palette.rule,
      borderBottomWidth: 1,
    },
    field: {
      minHeight: Math.max(44, size(48)),
      borderBottomWidth: 1,
      borderColor: palette.rule,
      paddingVertical: size(10),
      color: palette.ink,
      fontFamily: sans,
      fontSize: size(17),
    },
    row: { flexDirection: 'row', flexWrap: 'wrap', gap: size(8) },
    page: {
      paddingHorizontal: size(24),
      paddingVertical: size(24),
      gap: size(16),
    },
    fill: { flex: 1 },
    rule: { height: 1, backgroundColor: palette.rule },
    header: { gap: size(12), marginBottom: size(4) },
  });
