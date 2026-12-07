import type { Attachment } from '../database/repository';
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
