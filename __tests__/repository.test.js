import * as db from '../src/database/repository';
jest.mock('@op-engineering/op-sqlite', () => ({
  open: () => {
    const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
    const connection = new DatabaseSync(':memory:');
    const execute = async (sql, args = []) => ({
      rows: connection.prepare(sql).all(...args),
    });
    return {
      execute,
      transaction: async work => {
        connection.exec('BEGIN');
        try {
          await work({ execute });
          connection.exec('COMMIT');
        } catch (error) {
          connection.exec('ROLLBACK');
          throw error;
        }
      },
    };
  },
}));
beforeEach(db.initialize);
test('shared dreams count once in timeline and undo updates both lists', async () => {
  await db.createList('Summer', '');
  await db.createList('Someday', '');
  await db.setMember(1, 1, true);
  await db.setMember(2, 1, true);
  await db.setMember(1, 1, true);
  await db.complete(1, true);
  await db.complete(1, true);
  expect(await db.entries('')).toHaveLength(1);
  expect((await db.lists()).map(l => [l.total, l.complete])).toEqual([
    [1, 1],
    [1, 1],
  ]);
  await db.complete(1, false);
  expect(await db.entries('')).toHaveLength(0);
  expect((await db.lists()).map(l => l.complete)).toEqual([0, 0]);
});
test('manual edits, local search, favourites and onboarding persist', async () => {
  const entry = {
    title: 'River walk',
    body: 'Morning mist',
    kind: 'Memory',
    day: '2024-02-29',
    place: 'Pune',
  };
  await db.saveEntry(entry);
  expect(await db.entries('MIST')).toHaveLength(1);
  await db.favorite(1);
  await db.saveEntry({ ...entry, title: 'River at sunrise' }, 1);
  expect((await db.entries('sunrise'))[0].favorite).toBe(1);
  expect(db.validDay('2025-02-29')).toBe(false);
  expect(await db.onboarded()).toBe(false);
  await db.finishWelcome();
  expect(await db.onboarded()).toBe(true);
});
test('list targets validate dates and each experience owns its checklist', async () => {
  await expect(
    db.createList('Winter', '', 'Date', '2025-02-29'),
  ).rejects.toThrow();
  for (const [kind, target] of [
    ['Age', '40'],
    ['Year', '2030'],
    ['Lifetime', ''],
    ['Date', '2028-02-29'],
  ])
    await db.createList(kind, '', kind, target);
  expect(await db.lists()).toHaveLength(4);
  await db.addStep(1, 'Ask about tickets');
  await db.toggleStep((await db.steps(1))[0].id);
  expect((await db.steps(1))[0].done).toBe(1);
  expect(await db.steps(2)).toEqual([]);
  await db.like(1);
  expect((await db.dreams())[0].saved).toBe(1);
  await db.like(1);
  expect((await db.dreams())[0].saved).toBe(0);
});
test('photo indexing resumes, preserves edits and only maps geotagged photos', async () => {
  const p = {
    id: 'one',
    uri: 'content://photos/one',
    filename: 'one.jpg',
    timestamp: 1,
    day: '1970-01-01',
    latitude: -33.9,
    longitude: 18.4,
  };
  await db.indexPhotos([p], 'next');
  expect(await db.photoCheckpoint()).toBe('next');
  const entry = (await db.entries(''))[0];
  await db.saveEntry({ ...entry, title: 'My trip' }, entry.id);
  await db.indexPhotos([
    p,
    { ...p, id: 'two', latitude: null, longitude: null },
  ]);
  expect(await db.photoCheckpoint()).toBeUndefined();
  expect(await db.entries('My trip')).toHaveLength(1);
  expect(await db.photoPage(0, p.day)).toHaveLength(2);
  expect(await db.photoPlaces()).toEqual([
    { id: 'one', uri: p.uri, latitude: -33.9, longitude: 18.4, total: 1 },
  ]);
  await db.removeEntry(entry.id);
  await db.indexPhotos([p]);
  expect(await db.entries('')).toHaveLength(0);
});
test('attachments retain local references, cover order, and completion history', async () => {
  const photo = {
    kind: 'photo',
    uri: 'content://media/images/4',
    name: 'Sky.jpg',
  };
  const document = {
    kind: 'document',
    uri: 'content://documents/9',
    name: 'Itinerary.pdf',
  };
  const other = { kind: 'photo', uri: 'ph://another-photo', name: 'Coast.jpg' };
  const files = [photo, document, other];
  await db.createDream('Weekend getaway', '', files);
  const dream = (await db.dreams()).find(d => d.title === 'Weekend getaway');
  expect(dream.attachments).toEqual(files);
  await db.complete(dream.id, true);
  const entry = (await db.entries('Weekend getaway'))[0];
  expect(entry.attachments).toEqual(files);
  await db.saveEntry({ ...entry, attachments: [other, photo] }, entry.id);
  expect((await db.entries('Weekend getaway'))[0].attachments).toEqual([
    other,
    photo,
  ]);
  await db.createList('Travel', '', 'Lifetime', '', files);
  expect((await db.lists())[0].attachments).toEqual(files);
  await db.updateBucketAttachments('list', (await db.lists())[0].id, [
    document,
  ]);
  expect((await db.lists())[0].attachments).toEqual([document]);
  await db.complete(dream.id, false);
  expect((await db.dreams()).find(d => d.id === dream.id).attachments).toEqual(
    files,
  );
});

test('pins survive unrelated edits, can be cleared, and follow completed experiences', async () => {
  const pin = { latitude: 0, longitude: -122.45 };
  const draft = {
    kind: 'Memory',
    title: 'Harbour',
    body: '',
    place: '',
    day: '2026-12-07',
  };
  const id = await db.saveEntry({ ...draft, ...pin });
  await db.saveEntry({ ...draft, title: 'The harbour' }, id);
  expect((await db.entries('harbour'))[0]).toMatchObject(pin);
  await expect(
    db.saveEntry({ ...draft, latitude: 91, longitude: 0 }, id),
  ).rejects.toThrow();
  await expect(db.saveEntry({ ...draft, latitude: 5 }, id)).rejects.toThrow();
  await db.saveEntry({ ...draft, latitude: null, longitude: null }, id);
  expect((await db.entries('harbour'))[0]).toMatchObject({
    latitude: null,
    longitude: null,
  });
  await db.createDream('Coastal walk', '', [], pin);
  const dream = (await db.dreams()).find(row => row.title === 'Coastal walk');
  await db.complete(dream.id, true);
  expect(await db.achievement(dream.id)).toMatchObject(pin);
});

test('appearance defaults to Apricot and remembers the chosen palette', async () => {
  expect(await db.loadTheme()).toBe('Apricot');
  await db.saveTheme('Midnight Plum');
  expect(await db.loadTheme()).toBe('Midnight Plum');
});
