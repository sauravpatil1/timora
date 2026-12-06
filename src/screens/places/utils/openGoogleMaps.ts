import { Alert, Linking } from 'react-native';
import type { PhotoLocation } from '../../../database/repository';
export function openGoogleMaps(place: PhotoLocation) {
  return Linking.openURL(
    'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(place.latitude + ',' + place.longitude),
  ).catch(() => Alert.alert('Could not open Google Maps'));
}
