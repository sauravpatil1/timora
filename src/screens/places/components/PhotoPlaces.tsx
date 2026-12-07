import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Button, Label, palette, styles } from '../../../components/ui';
import { photoPlaces } from '../../../database/repository';
import { openGoogleMaps } from '../utils/openGoogleMaps';
type Place = Awaited<ReturnType<typeof photoPlaces>>[number];
export function PhotoPlaces({
  revision,
  enabled,
  open,
}: {
  revision: number;
  enabled: boolean;
  open: (place?: Place) => void;
}) {
  const [places, setPlaces] = useState<Place[]>([]),
    [index, page] = useState(0);
  useEffect(() => {
    let live = true;
    photoPlaces()
      .then(rows => {
        if (live) {
          setPlaces(rows);
          page(i => Math.max(0, Math.min(i, rows.length - 1)));
        }
      })
      .catch(() => Alert.alert('Could not read photo locations'));
    return () => {
      live = false;
    };
  }, [revision]);
  const current = places[index];
  return (
    <View style={local.header}>
      <Label variant="caption">PHOTO ATLAS / {places.length} LOCATIONS</Label>
      {current && (enabled || Platform.OS === 'ios') ? (
        <MapView
          key={current.id}
          style={local.map}
          initialRegion={{
            latitude: current.latitude,
            longitude: current.longitude,
            latitudeDelta: 0.09,
            longitudeDelta: 0.09,
          }}
        >
          {places.map(pt => (
            <Marker
              key={pt.id}
              coordinate={pt}
              title={pt.total + ' photos'}
              onPress={() => open(pt)}
            >
              <Image source={{ uri: pt.uri }} style={local.pin} />
            </Marker>
          ))}
        </MapView>
      ) : (
        <View style={local.atlas}>
          <Image
            source={require('../../../assets/art/atlas.png')}
            resizeMode="stretch"
            style={local.baseMap}
          />
          {places.map((pt, i) => (
            <Pressable
              key={pt.id}
              accessibilityRole="button"
              accessibilityLabel={'Open location ' + (i + 1)}
              onPress={() => open(pt)}
              style={[
                local.atlasPin,
                i === index && local.front,
                {
                  left: `${(180 + pt.longitude) / 3.6}%`,
                  top: `${(90 - pt.latitude) / 1.8}%`,
                },
              ]}
            >
              <Image source={{ uri: pt.uri }} style={local.pin} />
            </Pressable>
          ))}
        </View>
      )}
      {current ? (
        <>
          <Label variant="heading">
            {current.total} {current.total === 1 ? 'photo' : 'photos'} here
          </Label>
          <Label variant="caption">
            {current.latitude}°, {current.longitude}°
          </Label>
          <View style={styles.row}>
            <Button
              primary
              label="View photos here"
              onPress={() => open(current)}
            />
            <Button
              label="Google Maps"
              onPress={() => openGoogleMaps(current)}
            />
            {places.length > 1 && (
              <Button
                label={'Next place · ' + (index + 1) + '/' + places.length}
                onPress={() => page((index + 1) % places.length)}
              />
            )}
          </View>
        </>
      ) : (
        <Label>Scan your library to map photos with a saved location.</Label>
      )}
      <Button label="Browse photo library" onPress={() => open()} />
    </View>
  );
}
const local = StyleSheet.create({
  front: { zIndex: 1 },
  header: { gap: 12 },
  baseMap: { width: '100%', height: '100%' },
  atlas: {
    width: '100%',
    aspectRatio: 2,
    overflow: 'hidden',
    borderRadius: 6,
    backgroundColor: palette.soft,
  },
  map: { height: 285, width: '100%' },
  atlasPin: { position: 'absolute', marginLeft: -18, marginTop: -28 },
  pin: {
    width: 36,
    height: 36,
    borderRadius: 5,
    borderColor: 'white',
    borderWidth: 2,
    backgroundColor: palette.accent,
  },
});
