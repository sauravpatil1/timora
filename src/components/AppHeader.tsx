import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppearance } from '../theme/ThemeProvider';
export function AppHeader({
  title,
  back,
  settings,
}: {
  title: string;
  back?: () => void;
  settings?: () => void;
}) {
  const { palette, size } = useAppearance();
  return (
    <View
      style={[
        local.bar,
        {
          backgroundColor: palette.bg,
          borderColor: palette.rule,
          paddingHorizontal: size(16),
        },
      ]}
    >
      {back && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={back}
          style={local.control}
        >
          <View style={[local.arrow, { borderColor: palette.ink }]} />
        </Pressable>
      )}
      <Text
        accessibilityRole="header"
        numberOfLines={2}
        style={[local.title, { color: palette.ink, fontSize: size(29) }]}
      >
        {title}
      </Text>
      {settings && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Settings"
          onPress={settings}
          style={local.control}
        >
          <Image
            source={require('../assets/icons/settings.png')}
            style={{
              width: size(24),
              height: size(24),
              tintColor: palette.ink,
            }}
          />
        </Pressable>
      )}
    </View>
  );
}
const local = StyleSheet.create({
  bar: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingVertical: 4,
    gap: 6,
  },
  title: { flex: 1, fontFamily: 'DMSerifDisplay-Regular' },
  control: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arrow: {
    width: 12,
    height: 12,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
  },
});
