import React, { useEffect, useState } from 'react';
import { Alert, Linking, Platform, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { Button, Card, Label, styles } from '../../components/ui';
import { photoPlaces } from '../../database/repository';
type Place = Awaited<ReturnType<typeof photoPlaces>>[number];
function google(place: Place) {
  return Linking.openURL(
    'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(place.latitude + ',' + place.longitude),
  ).catch(() => Alert.alert('Could not open Google Maps'));
}
export function Places({
  revision,
  enabled,
  open,
}: {
  revision: number;
  enabled: boolean;
  open: (place?: Place) => void;
}) {
  const [places, setPlaces] = useState<Place[]>([]),
    [show, map] = useState(false),
    [index, page] = useState(0);
  useEffect(() => {
    let live = true;
    photoPlaces()
      .then(rows => {
        if (live) {
          setPlaces(rows);
          page(0);
        }
      })
      .catch(() => Alert.alert('Could not read photo locations'));
    return () => {
      live = false;
    };
  }, [revision]);
  const current = places[index];
  return (
    <Card>
      <Label variant="heading">Photo locations</Label>
      {current ? (
        <>
          <Label>
            {current.total} {current.total === 1 ? 'photo' : 'photos'} near{' '}
            {current.latitude}°, {current.longitude}°
          </Label>
          {show && (enabled || Platform.OS === 'ios') && (
            <MapView
              key={current.id}
              style={local.map}
              initialRegion={{
                latitude: current.latitude,
                longitude: current.longitude,
                latitudeDelta: 0.12,
                longitudeDelta: 0.12,
              }}
            >
              {places.map(pt => (
                <Marker
                  key={pt.id}
                  coordinate={{
                    latitude: pt.latitude,
                    longitude: pt.longitude,
                  }}
                  title={pt.total + ' photos'}
                  onCalloutPress={() => open(pt)}
                />
              ))}
            </MapView>
          )}
          <View style={styles.row}>
            {(enabled || Platform.OS === 'ios') && (
              <Button
                label={show ? 'Hide map' : 'Show map'}
                onPress={() => map(!show)}
              />
            )}
            <Button label="View photos here" onPress={() => open(current)} />
            <Button
              label="Open in Google Maps"
              onPress={() => google(current)}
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
        <Label>Photos with saved coordinates appear here after a scan.</Label>
      )}
      <Button label="Browse photo library" onPress={() => open()} />
    </Card>
  );
}
const local = StyleSheet.create({ map: { height: 280, width: '100%' } });
