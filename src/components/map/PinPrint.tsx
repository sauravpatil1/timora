import React from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import type { PhotoLocation } from '../../database/repository';
import { palette } from '../ui';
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
const local = StyleSheet.create({
  pin: { alignItems: 'center', maxWidth: 125 },
  photo: {
    width: 62,
    height: 62,
    borderRadius: 7,
    borderWidth: 3,
    borderColor: '#fff',
    backgroundColor: palette.soft,
  },
  tag: {
    overflow: 'hidden',
    borderRadius: 5,
    backgroundColor: palette.green,
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.accent,
    marginTop: 2,
  },
});
