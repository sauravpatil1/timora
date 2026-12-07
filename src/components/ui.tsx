import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  TextInput,
  Platform,
} from 'react-native';
export const palette = {
  bg: '#F7F3E8',
  surface: '#FBF8EF',
  ink: '#23362E',
  muted: '#556557',
  accent: '#A34427',
  green: '#385847',
  soft: '#E8E3D3',
  rule: '#CECDBD',
};
export function usePalette() {
  return palette;
}
const sans = Platform.OS === 'ios' ? 'DM Sans' : 'DMSans';
export function Label({
  children,
  variant = 'body',
}: {
  children: React.ReactNode;
  variant?: 'title' | 'body' | 'caption' | 'heading';
}) {
  return <Text style={styles[variant]}>{children}</Text>;
}
export function Rule() {
  return <View style={styles.rule} />;
}
export function Masthead({
  section,
  title,
}: {
  section: string;
  title: string;
}) {
  return (
    <View style={styles.header}>
      <Label variant="caption">TIMORY / {section.toUpperCase()}</Label>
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
export const styles = StyleSheet.create({
  buttonLabel: { fontSize: 15 },
  title: {
    fontFamily: 'DMSerifDisplay-Regular',
    fontSize: 45,
    lineHeight: 53,
    color: palette.ink,
  },
  heading: {
    fontFamily: 'DMSerifDisplay-Regular',
    fontSize: 25,
    lineHeight: 31,
    color: palette.ink,
  },
  caption: {
    fontFamily: 'SpaceMono-Regular',
    fontSize: 11,
    letterSpacing: 0.5,
    color: palette.muted,
  },
  body: { fontFamily: sans, fontSize: 16, lineHeight: 23, color: palette.ink },
  button: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    paddingVertical: 18,
    gap: 9,
    borderBottomColor: palette.rule,
    borderBottomWidth: 1,
  },
  field: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderColor: palette.rule,
    paddingVertical: 10,
    color: palette.ink,
    fontFamily: sans,
    fontSize: 17,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  page: { paddingHorizontal: 24, paddingVertical: 24, gap: 16 },
  fill: { flex: 1 },
  rule: { height: 1, backgroundColor: palette.rule },
  header: { gap: 12, marginBottom: 4 },
});
