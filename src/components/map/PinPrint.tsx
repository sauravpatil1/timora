import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import type { PhotoLocation } from '../../database/repository';

export type PlacePin = PhotoLocation & {
  id: string;
  label: string;
  cover?: string;
};
export type MapProps = {
  center: PhotoLocation;
  zoom?: number;
  pins: PlacePin[];
  onPin?: (id: string) => void;
  onPick?: (point: PhotoLocation) => void;
};

export function PinPrint({
  pin,
  onReady,
}: {
  pin: PlacePin;
  onReady?: () => void;
}) {
  const local = useThemedStyles(makeLocal);
  return (
    <View style={local.pin}>
      {pin.cover && (
        <Image
          source={{ uri: pin.cover }}
          onLoadEnd={onReady}
          style={local.photo}
        />
      )}
      <Text numberOfLines={1} style={local.tag}>
        {pin.label}
      </Text>
      <View style={local.dot} />
    </View>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    pin: { alignItems: 'center', maxWidth: 125 },
    photo: {
      width: size(62),
      height: size(62),
      borderRadius: 7,
      borderWidth: 3,
      borderColor: '#fff',
      backgroundColor: palette.soft,
    },
    tag: {
      overflow: 'hidden',
      borderRadius: 5,
      backgroundColor: palette.green,
      color: palette.bg,
      fontWeight: '700',
      fontSize: size(12),
      paddingVertical: 4,
      paddingHorizontal: size(8),
    },
    dot: {
      width: size(8),
      height: size(8),
      borderRadius: 4,
      backgroundColor: palette.accent,
      marginTop: 2,
    },
  });
