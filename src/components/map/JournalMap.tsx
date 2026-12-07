import React, { useState } from 'react';
import { Platform, StyleSheet, useWindowDimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { useWorkspace } from '../../navigation/workspace';

import { StreetMap } from './StreetMap';

import { PinPrint, type PlacePin, type MapProps } from './PinPrint';
const mapColors = [
  { elementType: 'geometry', stylers: [{ color: '#ede7d9' }] },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#faf6eb' }],
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry',
    stylers: [{ color: '#d9bc85' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#bccfd0' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#d1d9c4' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels',
    stylers: [{ visibility: 'off' }],
  },
];
export function JournalMap(props: MapProps) {
  const { nativeMapEnabled } = useWorkspace();
  return nativeMapEnabled || Platform.OS === 'ios' ? (
    <NativeMap {...props} />
  ) : (
    <StreetMap {...props} />
  );
}
function NativeMap({ center, zoom = 13, pins, onPin, onPick }: MapProps) {
  const { width } = useWindowDimensions();
  const delta = Math.min(359, (360 * width) / (256 * 2 ** zoom));
  return (
    <MapView
      style={StyleSheet.absoluteFill}
      initialRegion={{ ...center, latitudeDelta: delta, longitudeDelta: delta }}
      customMapStyle={mapColors}
      rotateEnabled={false}
      toolbarEnabled={false}
      onPress={e => {
        if (e.nativeEvent.action !== 'marker-press')
          onPick?.(e.nativeEvent.coordinate);
      }}
    >
      {pins.map(pin => (
        <JournalMarker
          key={pin.id + ':' + (pin.cover ?? '')}
          pin={pin}
          onPin={onPin}
        />
      ))}
    </MapView>
  );
}
function JournalMarker({
  pin,
  onPin,
}: {
  pin: PlacePin;
  onPin?: MapProps['onPin'];
}) {
  const [ready, setReady] = useState(false);
  return (
    <Marker
      coordinate={pin}
      title={pin.label}
      anchor={{ x: 0.5, y: 1 }}
      tracksViewChanges={!!pin.cover && !ready}
      onPress={() => onPin?.(pin.id)}
    >
      <PinPrint pin={pin} onReady={() => setReady(true)} />
    </Marker>
  );
}
