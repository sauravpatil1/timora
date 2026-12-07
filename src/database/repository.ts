import { isTheme, type ThemeName } from '../theme/themes';
import { open } from '@op-engineering/op-sqlite';
import { validPoint } from '../utils/coordinates';
import catalogue from '../features/catalogue.json';

export type EntryKind = 'Memory' | 'Milestone' | 'Journal' | 'Achievement';
export type Attachment = {
  kind: 'photo' | 'document';
  uri: string;
  name: string;
  bookmark?: string;
};
type WithCoordinates = { latitude?: number | null; longitude?: number | null };
type WithAttachments = { attachments?: Attachment[] };
function unpack<T>(rows: Record<string, unknown>[]): T[] {
  return rows.map(({ attachment_refs, ...record }) => ({
    ...record,
    attachments: JSON.parse(String(attachment_refs)),
  })) as T[];
}
export type Entry = WithCoordinates &
  WithAttachments & {
    id: number;
    title: string;
    body: string;
    day: string;
    kind: EntryKind;
    place: string;
    photoDay?: string;
    coverUri?: string;
    indexedPhotos?: number;
    favorite: number;
  };
export type Dream = WithCoordinates &
  WithAttachments & {
    id: number;
    title: string;
    body: string;
    category: string;
    saved: number;
    done: number;
  };
export type Collection = WithAttachments & {
  target: string;
  target_kind: TargetKind;
  id: number;
  title: string;
  body: string;
  total: number;
  complete: number;
};
let database: ReturnType<typeof open>;
export async function initialize() {
  database = open({ name: 'timory.sqlite' });
  await database.execute('PRAGMA foreign_keys=ON');
  await database.execute('PRAGMA journal_mode=WAL');
  const version = Number(
    (await database.execute('PRAGMA user_version')).rows[0].user_version,
  );
  if (version > 6) throw Error('Unsupported version');
  if (version === 0)
    await database.transaction(async tx => {
      for (const sql of [
        'CREATE TABLE dreams(id INTEGER PRIMARY KEY,title TEXT NOT NULL,body TEXT NOT NULL,category TEXT NOT NULL,saved INTEGER NOT NULL DEFAULT 0)',
        'CREATE TABLE lists(id INTEGER PRIMARY KEY,title TEXT NOT NULL,body TEXT NOT NULL)',
        'CREATE TABLE members(list_id INTEGER REFERENCES lists ON DELETE CASCADE,dream_id INTEGER REFERENCES dreams ON DELETE CASCADE,PRIMARY KEY(list_id,dream_id))',
        `CREATE TABLE entries(id INTEGER PRIMARY KEY,title TEXT NOT NULL,body TEXT NOT NULL,kind TEXT NOT NULL,day TEXT NOT NULL,place TEXT NOT NULL DEFAULT '',favorite INTEGER NOT NULL DEFAULT 0,dream_id INTEGER UNIQUE REFERENCES dreams)`,
        'CREATE TABLE preferences(key TEXT PRIMARY KEY,value TEXT NOT NULL)',
        'CREATE INDEX chronological ON entries(day DESC,id DESC)',
      ])
        await tx.execute(sql);
      for (const item of catalogue)
        await tx.execute(
          'INSERT INTO dreams(id,title,body,category) VALUES(?,?,?,?)',
          [item.id, item.title, item.description, item.category],
        );
      await tx.execute('PRAGMA user_version=1');
    });
  if (version < 2)
    await database.transaction(async tx => {
      await tx.execute(
        "ALTER TABLE lists ADD COLUMN target_kind TEXT NOT NULL DEFAULT 'Lifetime'",
      );
      await tx.execute(
        "ALTER TABLE lists ADD COLUMN target TEXT NOT NULL DEFAULT ''",
      );
      await tx.execute(
        'CREATE TABLE steps(id INTEGER PRIMARY KEY,dream_id INTEGER NOT NULL REFERENCES dreams ON DELETE CASCADE,title TEXT NOT NULL,done INTEGER NOT NULL DEFAULT 0)',
      );
      await tx.execute('CREATE INDEX steps_by_dream ON steps(dream_id,id)');
      await tx.execute('PRAGMA user_version=2');
    });
  if (version < 3)
    await database.transaction(async tx => {
      await tx.execute(
        'CREATE TABLE photos(id TEXT PRIMARY KEY, uri TEXT NOT NULL, filename TEXT, timestamp REAL, latitude REAL, longitude REAL, day TEXT)',
      );
      await tx.execute(
        'CREATE INDEX photos_by_date ON photos(timestamp DESC,id)',
      );
      await tx.execute(
        'CREATE TABLE photo_days(day TEXT PRIMARY KEY,entry_id INTEGER REFERENCES entries ON DELETE SET NULL)',
      );
      await tx.execute('PRAGMA user_version=3');
    });
  if (version < 4)
    await database.transaction(async tx => {
      await tx.execute(
        'CREATE INDEX photos_by_day ON photos(day,timestamp DESC,id)',
      );
      await tx.execute(
        'CREATE INDEX located_photos ON photos(ROUND(latitude,3),ROUND(longitude,3)) WHERE latitude IS NOT NULL AND longitude IS NOT NULL',
      );
      await tx.execute('PRAGMA user_version=4');
    });
  if (version < 5)
    await database.transaction(async tx => {
      for (const table of ['entries', 'dreams', 'lists'])
        await tx.execute(
          `ALTER TABLE ${table} ADD COLUMN attachment_refs TEXT NOT NULL DEFAULT '[]'`,
        );
      await tx.execute('PRAGMA user_version=5');
    });
  if (version < 6)
    await database.transaction(async tx => {
      for (const table of ['entries', 'dreams']) {
        await tx.execute('ALTER TABLE ' + table + ' ADD COLUMN latitude REAL');
        await tx.execute('ALTER TABLE ' + table + ' ADD COLUMN longitude REAL');
      }
      await tx.execute('PRAGMA user_version=6');
    });
}
function validateLocation({ latitude, longitude }: WithCoordinates) {
  if (
    (latitude === undefined && longitude === undefined) ||
    (latitude === null && longitude === null)
  )
    return;
  if (latitude == null || longitude == null || !validPoint(latitude, longitude))
    throw Error('Invalid location');
}
export type TargetKind = 'Lifetime' | 'Age' | 'Year' | 'Date';
export function validTarget(kind: TargetKind, value: string) {
  switch (kind) {
    case 'Age':
      return /^[1-9]\d{0,2}$/.test(value) && Number(value) <= 125;
    case 'Year':
      return /^[1-9]\d{3}$/.test(value);
    case 'Date':
      return validDay(value);
    case 'Lifetime':
      return value === '';
  }
}
export function today() {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}
export function validDay(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return (
    Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
  );
}
export async function entries(query: string) {
  return unpack<Entry>(
    (
      await database.execute(
        'SELECT entries.*,photo_days.day photoDay,(SELECT COUNT(*) FROM photos WHERE photos.day=photo_days.day) indexedPhotos,(SELECT uri FROM photos WHERE photos.day=photo_days.day ORDER BY timestamp DESC,id LIMIT 1) coverUri FROM entries LEFT JOIN photo_days ON photo_days.entry_id=entries.id WHERE instr(lower(title || char(10) || body || char(10) || place || entries.day),lower(?))>0 ORDER BY entries.day DESC,id DESC',
        [query],
      )
    ).rows,
  );
}
export async function saveEntry(
  entry: Omit<Entry, 'favorite' | 'id'>,
  id?: number,
) {
  if (!entry.title.trim() || !validDay(entry.day)) throw Error('Invalid entry');
  validateLocation(entry);
  const args = [
    entry.title.trim(),
    entry.body,
    entry.day,
    entry.place,
    entry.kind,
  ];
  if (id) {
    await database.execute(
      'UPDATE entries SET title=?,body=?,day=?,place=?,kind=?,latitude=CASE WHEN ? THEN ? ELSE latitude END,longitude=CASE WHEN ? THEN ? ELSE longitude END,attachment_refs=COALESCE(?,attachment_refs) WHERE id=?',
      [
        ...args,
        Number(entry.latitude !== undefined),
        entry.latitude ?? null,
        Number(entry.longitude !== undefined),
        entry.longitude ?? null,
        entry.attachments ? JSON.stringify(entry.attachments) : null,
        id,
      ],
    );
    return id;
  }
  const result = await database.execute(
    'INSERT INTO entries(title,body,day,place,kind,latitude,longitude,attachment_refs) VALUES(?,?,?,?,?,?,?,?) RETURNING id',
    [
      ...args,
      entry.latitude ?? null,
      entry.longitude ?? null,
      JSON.stringify(entry.attachments ?? []),
    ],
  );
  return Number(result.rows[0].id);
}
export async function achievement(dreamId: number) {
  return unpack<Entry>(
    (
      await database.execute('SELECT * FROM entries WHERE dream_id=?', [
        dreamId,
      ])
    ).rows,
  )[0];
}
export async function memoriesForPhoto(photo: Photo) {
  // A photo can belong to its indexed day and to multiple hand-picked stories.
  return unpack<Entry>(
    (
      await database.execute(
        `SELECT e.*, p.day photoDay, ? coverUri
    FROM entries e LEFT JOIN photo_days p ON p.entry_id=e.id
    WHERE p.day=? OR EXISTS (SELECT 1 FROM json_each(e.attachment_refs) a WHERE json_extract(a.value,'$.uri')=?)
    ORDER BY (p.day IS NULL) DESC,e.day DESC,e.id DESC`,
        [photo.uri, photo.day, photo.uri],
      )
    ).rows,
  );
}
export const favorite = (id: number) =>
  database.execute('UPDATE entries SET favorite=1-favorite WHERE id=?', [id]);
export const removeEntry = (id: number) =>
  database.execute('DELETE FROM entries WHERE id=?', [id]);
export async function dreams() {
  return unpack<Dream>(
    (
      await database.execute(
        'SELECT d.*, EXISTS(SELECT 1 FROM entries e WHERE e.dream_id=d.id) AS done FROM dreams d ORDER BY d.id',
      )
    ).rows,
  );
}
export async function lists() {
  return unpack<Collection>(
    (
      await database.execute(
        'SELECT l.*,COUNT(m.dream_id) total,COUNT(e.id) complete FROM lists l LEFT JOIN members m ON m.list_id=l.id LEFT JOIN entries e ON e.dream_id=m.dream_id GROUP BY l.id ORDER BY l.id DESC',
      )
    ).rows,
  );
}
export async function membership(listId: number) {
  return (
    await database.execute('SELECT dream_id FROM members WHERE list_id=?', [
      listId,
    ])
  ).rows.map(r => Number(r.dream_id));
}
export async function createList(
  title: string,
  body: string,
  kind: TargetKind = 'Lifetime',
  value = '',
  attachments: Attachment[] = [],
) {
  if (!validTarget(kind, value)) throw Error('Invalid target');
  await database.execute(
    'INSERT INTO lists(title,body,target_kind,target,attachment_refs) VALUES(?,?,?,?,?)',
    [title.trim(), body, kind, value, JSON.stringify(attachments)],
  );
}
export type Step = { id: number; title: string; done: number };
export async function steps(id: number) {
  return (
    await database.execute('SELECT * FROM steps WHERE dream_id=? ORDER BY id', [
      id,
    ])
  ).rows as Step[];
}
export async function addStep(id: number, title: string) {
  if (title.trim())
    await database.execute('INSERT INTO steps(dream_id,title) VALUES(?,?)', [
      id,
      title.trim(),
    ]);
}
export const toggleStep = (id: number) =>
  database.execute('UPDATE steps SET done=1-done WHERE id=?', [id]);
export function createDream(
  title: string,
  body: string,
  attachments: Attachment[] = [],
  point?: PhotoLocation | null,
) {
  if (point) validateLocation(point);
  return database.execute(
    'INSERT INTO dreams(title,body,category,saved,attachment_refs,latitude,longitude) VALUES(?,?,?,1,?,?,?)',
    [
      title.trim(),
      body,
      'Personal',
      JSON.stringify(attachments),
      point?.latitude ?? null,
      point?.longitude ?? null,
    ],
  );
}
export const like = (id: number) =>
  database.execute('UPDATE dreams SET saved=1-saved WHERE id=?', [id]);
export const setMember = (list: number, dream: number, add: boolean) =>
  database.execute(
    add
      ? 'INSERT OR IGNORE INTO members VALUES(?,?)'
      : 'DELETE FROM members WHERE list_id=? AND dream_id=?',
    [list, dream],
  );
export async function complete(id: number, done: boolean) {
  if (done)
    await database.execute(
      "INSERT OR IGNORE INTO entries(title,body,kind,day,dream_id,attachment_refs,latitude,longitude) SELECT title,body,'Achievement',?,id,attachment_refs,latitude,longitude FROM dreams WHERE id=?",
      [today(), id],
    );
  else await database.execute('DELETE FROM entries WHERE dream_id=?', [id]);
}

export async function onboarded() {
  return (
    (await database.execute("SELECT 1 FROM preferences WHERE key='welcome'"))
      .rows.length > 0
  );
}
export const finishWelcome = () =>
  database.execute("INSERT OR REPLACE INTO preferences VALUES('welcome','1')");

export type Photo = {
  id: string;
  uri: string;
  filename: string | null;
  timestamp: number | null;
  latitude: number | null;
  longitude: number | null;
  day: string | null;
};
export async function photoCheckpoint() {
  const row = (
    await database.execute(
      "SELECT value FROM preferences WHERE key='photo_cursor'",
    )
  ).rows[0];
  return row ? String(row.value) : undefined;
}
export async function indexPhotos(photos: Photo[], cursor?: string) {
  await database.transaction(async tx => {
    for (const p of photos) {
      await tx.execute(
        'INSERT INTO photos(id,uri,filename,timestamp,latitude,longitude,day) VALUES(?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET uri=excluded.uri,filename=excluded.filename,timestamp=excluded.timestamp,latitude=excluded.latitude,longitude=excluded.longitude,day=excluded.day',
        [p.id, p.uri, p.filename, p.timestamp, p.latitude, p.longitude, p.day],
      );
    }
    for (const day of new Set(
      photos.map(p => p.day).filter((v): v is string => !!v),
    )) {
      const existing = await tx.execute(
        'SELECT day FROM photo_days WHERE day=?',
        [day],
      );
      if (!existing.rows.length) {
        await tx.execute(
          "INSERT INTO entries(title,body,day,kind) VALUES('Photo memories','',?,'Memory')",
          [day],
        );
        await tx.execute(
          'INSERT INTO photo_days VALUES(?,last_insert_rowid())',
          [day],
        );
      }
    }
    if (cursor)
      await tx.execute(
        "INSERT OR REPLACE INTO preferences VALUES('photo_cursor',?)",
        [cursor],
      );
    else await tx.execute("DELETE FROM preferences WHERE key='photo_cursor'");
  });
}
export type PhotoLocation = { latitude: number; longitude: number };
export async function photoPage(
  offset: number,
  day?: string,
  location?: PhotoLocation,
) {
  if (location)
    return (
      await database.execute(
        'SELECT * FROM photos WHERE ROUND(latitude,3)=? AND ROUND(longitude,3)=? ORDER BY timestamp DESC,id LIMIT 48 OFFSET ?',
        [location.latitude, location.longitude, offset],
      )
    ).rows as Photo[];
  const query =
    'SELECT * FROM photos' +
    (day ? ' WHERE day=?' : '') +
    ' ORDER BY timestamp DESC,id LIMIT 48 OFFSET ?';
  return (await database.execute(query, day ? [day, offset] : [offset]))
    .rows as Photo[];
}
export async function photoPlaces() {
  return (
    await database.execute(
      'SELECT MIN(id) id, uri,ROUND(latitude,3) latitude,ROUND(longitude,3) longitude,COUNT(*) total FROM photos WHERE latitude IS NOT NULL AND longitude IS NOT NULL GROUP BY ROUND(latitude,3),ROUND(longitude,3) ORDER BY total DESC,id LIMIT 500',
    )
  ).rows as {
    id: string;
    uri: string;
    latitude: number;
    longitude: number;
    total: number;
  }[];
}

export function updateBucketAttachments(
  owner: 'dream' | 'list',
  id: number,
  items: Attachment[],
) {
  const query =
    owner === 'dream'
      ? 'UPDATE dreams SET attachment_refs=? WHERE id=?'
      : 'UPDATE lists SET attachment_refs=? WHERE id=?';
  return database.execute(query, [JSON.stringify(items), id]);
}

export async function loadTheme() {
  const row = (
    await database.execute("SELECT value FROM preferences WHERE key='theme'")
  ).rows[0];
  return isTheme(row?.value) ? row.value : 'Apricot';
}
export function saveTheme(theme: ThemeName) {
  return database.execute(
    "INSERT OR REPLACE INTO preferences(key,value) VALUES('theme',?)",
    [theme],
  );
}
