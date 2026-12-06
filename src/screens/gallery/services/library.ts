import { PermissionsAndroid, Platform, type Permission } from 'react-native';
import {
  CameraRoll,
  iosRequestReadWriteGalleryPermission,
  type PhotoIdentifier,
} from '@react-native-camera-roll/camera-roll';
import * as db from '../../../database/repository';
export async function requestAccess(includeLocation = true) {
  if (Platform.OS === 'ios') {
    const state = await iosRequestReadWriteGalleryPermission();
    return state === 'limited' || state === 'granted';
  }
  const P = PermissionsAndroid.PERMISSIONS,
    api = Number(Platform.Version);
  const permissions: Permission[] =
    api < 33 ? [P.READ_EXTERNAL_STORAGE] : [P.READ_MEDIA_IMAGES];
  if (api >= 34) permissions.push(P.READ_MEDIA_VISUAL_USER_SELECTED);
  if (includeLocation && api >= 29) permissions.push(P.ACCESS_MEDIA_LOCATION);
  const grants = await PermissionsAndroid.requestMultiple(permissions);
  return permissions.some(
    permission =>
      permission !== P.ACCESS_MEDIA_LOCATION &&
      grants[permission] === 'granted',
  );
}
export function normalize({ node }: PhotoIdentifier): db.Photo {
  const lat = node.location?.latitude,
    lon = node.location?.longitude;
  const located =
    typeof lat === 'number' &&
    Math.abs(lat) <= 90 &&
    typeof lon === 'number' &&
    Math.abs(lon) <= 180;
  const timestamp =
    Number.isFinite(node.timestamp) && node.timestamp > 0
      ? node.timestamp
      : null;
  return {
    id: node.id || node.image.uri,
    uri: node.image.uri,
    filename: node.image.filename,
    timestamp,
    day: timestamp
      ? new Date(timestamp * 1000).toISOString().slice(0, 10)
      : null,
    latitude: located ? lat : null,
    longitude: located ? lon : null,
  };
}
export async function scan(
  paused: () => boolean,
  updated: (count: number) => void,
) {
  let cursor = await db.photoCheckpoint(),
    count = 0;
  while (!paused()) {
    const page = await CameraRoll.getPhotos({
      first: 48,
      after: cursor,
      assetType: 'Photos',
      include: ['filename', 'location'],
    });
    const next = page.page_info.has_next_page
      ? page.page_info.end_cursor
      : undefined;
    if (page.page_info.has_next_page && (!next || next === cursor))
      throw Error('Invalid gallery cursor');
    await db.indexPhotos(page.edges.map(normalize), next);
    count += page.edges.length;
    updated(count);
    if (!next) return true;
    cursor = next;
  }
  return false;
}
