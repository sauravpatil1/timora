import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useColorScheme,
  TextInput,
  Platform,
} from 'react-native';
export function usePalette() {
  return useColorScheme() === 'dark'
    ? {
        bg: '#14131A',
        surface: '#22202B',
        ink: '#F8F4EF',
        muted: '#C0B9CB',
        accent: '#C8B6FF',
        soft: '#322840',
      }
    : {
        bg: '#FAF8F4',
        surface: '#FFFFFF',
        ink: '#24202B',
        muted: '#675F70',
        accent: '#6746A6',
        soft: '#EDE6F8',
      };
}
export function Label({
  children,
  variant = 'body',
}: {
  children: React.ReactNode;
  variant?: 'title' | 'body' | 'caption' | 'heading';
}) {
  const p = usePalette();
  return (
    <Text
      style={[
        styles[variant],
        { color: variant === 'caption' ? p.muted : p.ink },
      ]}
    >
      {children}
    </Text>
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
  const p = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[styles.button, { backgroundColor: primary ? p.accent : p.soft }]}
    >
      <Text style={{ fontWeight: '600', color: primary ? p.bg : p.ink }}>
        {label}
      </Text>
    </Pressable>
  );
}
export function Card({ children }: { children: React.ReactNode }) {
  const p = usePalette();
  return (
    <View style={[styles.card, { backgroundColor: p.surface }]}>
      {children}
    </View>
  );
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
  const p = usePalette();
  return (
    <TextInput
      accessibilityLabel={label}
      placeholder={label}
      placeholderTextColor={p.muted}
      multiline={multiline}
      value={value}
      onChangeText={change}
      style={[styles.field, { color: p.ink, backgroundColor: p.surface }]}
    />
  );
}
const serif = Platform.select({ ios: 'Georgia', android: 'serif' });
export const styles = StyleSheet.create({
  title: { fontFamily: serif, fontSize: 42, lineHeight: 49 },
  heading: { fontFamily: serif, fontSize: 24 },
  caption: { fontSize: 13, letterSpacing: 0.5 },
  body: { fontSize: 16, lineHeight: 23 },
  button: {
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { borderRadius: 22, padding: 20, gap: 9, marginBottom: 12 },
  field: { minHeight: 48, borderRadius: 14, padding: 12, fontSize: 16 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  page: { padding: 18, gap: 12 },
  fill: { flex: 1 },
});
