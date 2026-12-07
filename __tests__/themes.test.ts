import { screenScale } from '../src/theme/themes';

test('device scaling uses both dimensions and stays bounded', () => {
  expect(screenScale(390, 844)).toBe(1);
  expect(screenScale(320, 640)).toBe(0.88);
  expect(screenScale(390, 740)).toBeLessThan(1);
  expect(screenScale(440, 844)).toBeGreaterThan(1);
  expect(screenScale(1024, 1366)).toBe(1.35);
  expect(screenScale(844, 390)).toBe(screenScale(390, 844));
});
