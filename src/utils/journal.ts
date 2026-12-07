import type { Attachment, Entry } from '../database/repository';
export function coverOf(item: {
  attachments?: Attachment[];
  coverUri?: string;
}) {
  return item.attachments?.find(a => a.kind === 'photo')?.uri ?? item.coverUri;
}
export function monthName(day: string, short = false) {
  return new Date(day + 'T12:00:00').toLocaleDateString(
    'en-US',
    short ? { month: 'short' } : { month: 'long', year: 'numeric' },
  );
}

export function photoCaption(entry: Entry) {
  const total =
    (entry.attachments?.filter(a => a.kind === 'photo').length ?? 0) +
    (entry.indexedPhotos ?? 0);
  return total ? `   /   ${total} ${total === 1 ? 'PHOTO' : 'PHOTOS'}` : '';
}
