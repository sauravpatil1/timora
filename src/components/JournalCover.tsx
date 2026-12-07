import { useThemedStyles } from '../theme/ThemeProvider';
import type { Tokens } from '../theme/themes';
import React, { useState } from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export function JournalCover({
  uri,
  title,
  ratio = 1.8,
}: {
  uri?: string;
  title: string;
  ratio?: number;
}) {
  const local = useThemedStyles(makeLocal);
  const [failed, fail] = useState<string>();
  return (
    <View style={[local.frame, { aspectRatio: ratio }]}>
      {uri && uri !== failed ? (
        <Image
          resizeMode="cover"
          style={StyleSheet.absoluteFill}
          source={{ uri }}
          accessibilityLabel={title + ' cover'}
          onError={() => fail(uri)}
        />
      ) : (
        <>
          <View style={local.lines} />
          <Text accessible={false} style={local.initial}>
            {title.trim().slice(0, 1).toUpperCase()}
          </Text>
        </>
      )}
    </View>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    frame: {
      width: '100%',
      backgroundColor: palette.soft,
      borderRadius: 4,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
    },
    lines: {
      position: 'absolute',
      left: 8,
      top: 8,
      right: 8,
      bottom: 8,
      borderColor: palette.rule,
      borderWidth: 1,
    },
    initial: {
      fontFamily: 'DMSerifDisplay-Regular',
      fontSize: size(36),
      color: palette.green,
    },
  });
