import {
  parsePoint,
  placesViewport,
  project,
  unproject,
} from '../src/utils/coordinates';

test('typed coordinates accept signed decimals and require a complete valid pair', () => {
  expect(parsePoint(' 0 ', '-73.9')).toEqual({ latitude: 0, longitude: -73.9 });
  for (const [lat, lon] of [
    ['', ''],
    ['1', ''],
    ['NaN', '23'],
    ['90.1', '0'],
    ['0', '181'],
  ])
    expect(parsePoint(lat, lon)).toBeNull();
});
test('map taps round-trip across hemispheres and nearby date-line pins share a viewport', () => {
  const p = { latitude: -33.92, longitude: 18.42 };
  const { x, y } = project(p);
  expect(unproject(x, y).latitude).toBeCloseTo(p.latitude, 8);
  expect(unproject(x, y).longitude).toBeCloseTo(p.longitude, 8);
  const viewport = placesViewport(
    [
      { latitude: 0, longitude: -179.9 },
      { latitude: 0, longitude: 179.9 },
    ],
    390,
    400,
  );
  expect(Math.abs(viewport.center.longitude)).toBeCloseTo(180);
  expect(viewport.zoom).toBeGreaterThan(8);
});
