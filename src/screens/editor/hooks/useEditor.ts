import { useState, useRef } from 'react';
import { Alert } from 'react-native';
import * as db from '../../../database/repository';
export type FormKind = db.EntryKind | 'Bucket list' | 'Experience';
export function useEditor(
  kind: FormKind,
  entry: db.Entry | undefined,
  saved: (entry?: db.Entry) => void,
) {
  const [title, setTitle] = useState(entry?.title ?? ''),
    [body, setBody] = useState(entry?.body ?? ''),
    [place, setPlace] = useState(entry?.place ?? ''),
    [day, setDay] = useState(entry?.day ?? db.today());
  const [targetKind, setTargetKind] = useState<db.TargetKind>('Lifetime'),
    [target, setTarget] = useState('');
  const [attachments, setAttachments] = useState<db.Attachment[]>(
    entry?.attachments ?? [],
  );
  const [location, setLocation] = useState<db.PhotoLocation | null>(
    entry?.latitude != null && entry.longitude != null
      ? { latitude: entry.latitude, longitude: entry.longitude }
      : null,
  );
  const coordinates = {
    latitude: location?.latitude ?? null,
    longitude: location?.longitude ?? null,
  };
  const busy = useRef(false);
  const dated = kind !== 'Bucket list' && kind !== 'Experience';
  async function save() {
    if (busy.current) return;
    if (!title.trim() || (dated && !db.validDay(day)))
      return Alert.alert(
        'Check your entry',
        'Enter a title and a valid date in YYYY-MM-DD format.',
      );
    if (kind === 'Bucket list' && !db.validTarget(targetKind, target))
      return Alert.alert(
        'Check your target',
        'Enter a valid age, four-digit year or date.',
      );
    busy.current = true;
    try {
      if (kind === 'Bucket list')
        await db.createList(title, body, targetKind, target, attachments);
      else if (kind === 'Experience')
        await db.createDream(title, body, attachments, location);
      else {
        const id = await db.saveEntry(
          { title, body, kind, day, place, attachments, ...coordinates },
          entry?.id,
        );
        saved({
          id,
          ...coordinates,
          title: title.trim(),
          body,
          kind,
          day,
          place,
          attachments,
          favorite: entry?.favorite ?? 0,
          photoDay: entry?.photoDay,
          coverUri: entry?.coverUri,
        });
        return;
      }
      saved();
    } catch {
      Alert.alert(
        'Could not save',
        'Your draft is still here. Please try again.',
      );
    } finally {
      busy.current = false;
    }
  }
  return {
    title,
    setTitle,
    body,
    setBody,
    place,
    setPlace,
    day,
    setDay,
    targetKind,
    setTargetKind,
    target,
    setTarget,
    attachments,
    setAttachments,
    dated,
    location,
    setLocation,
    save,
  };
}
