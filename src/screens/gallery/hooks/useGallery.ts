import { useCallback, useEffect, useState, useRef } from 'react';
import * as db from '../../../database/repository';
import { requestAccess, scan } from '../services/library';
export function useGallery(
  day: string | undefined,
  location: db.PhotoLocation | undefined,
  changed: () => void,
) {
  const [photos, setPhotos] = useState<db.Photo[]>([]),
    [selected, select] = useState<db.Photo>(),
    [status, report] = useState(''),
    [busy, setBusy] = useState(false),
    [more, setMore] = useState(false);
  const stop = useRef(false),
    live = useRef(true),
    running = useRef(false),
    paging = useRef(false);
  const reload = useCallback(async () => {
    const rows = await db.photoPage(0, day, location);
    if (live.current) {
      setPhotos(rows);
      setMore(rows.length === 48);
    }
  }, [day, location]);
  useEffect(() => {
    live.current = true;
    reload().catch(() => report('Could not read photos.'));
    return () => {
      live.current = false;
      stop.current = true;
    };
  }, [reload]);
  async function sync() {
    if (running.current) return;
    running.current = true;
    stop.current = false;
    setBusy(true);
    try {
      if (!(await requestAccess())) {
        report('Photo access is turned off. You can change it in Settings.');
        return;
      }
      const complete = await scan(
        () => stop.current,
        count => {
          if (live.current) report('Indexed ' + count + ' photos this scan…');
          changed();
        },
      );
      if (live.current) {
        report(
          complete
            ? 'Library scan complete.'
            : 'Scan paused. Resume to continue.',
        );
        await reload();
      }
    } catch {
      if (live.current) report('Could not finish the scan. Retry to continue.');
    } finally {
      running.current = false;
      if (live.current) setBusy(false);
    }
  }
  async function next() {
    if (paging.current || !more || busy) return;
    paging.current = true;
    try {
      const rows = await db.photoPage(photos.length, day, location);
      setPhotos(prev => [...prev, ...rows]);
      setMore(rows.length === 48);
    } catch {
      report('Could not load more photos.');
    } finally {
      paging.current = false;
    }
  }
  return {
    photos,
    selected,
    select,
    status,
    report,
    busy,
    more,
    stop,
    sync,
    next,
  };
}
