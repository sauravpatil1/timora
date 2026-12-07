import type { PhotoLocation } from '../database/repository';

export const initialMapCenter = { latitude: 18.521, longitude: 73.855 };

export function validPoint(latitude: number, longitude: number) {
  return (
    Number.isFinite(latitude) &&
    Math.abs(latitude) <= 90 &&
    Number.isFinite(longitude) &&
    Math.abs(longitude) <= 180
  );
}
export function parsePoint(lat: string, lon: string): PhotoLocation | null {
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
  if (!decimal.test(lat.trim()) || !decimal.test(lon.trim())) return null;
  const latitude = Number(lat),
    longitude = Number(lon);
  return validPoint(latitude, longitude) ? { latitude, longitude } : null;
}
// Fractional coordinates in the Web Mercator world, before scaling to tile pixels.
export function project({ latitude, longitude }: PhotoLocation) {
  const sin = Math.sin(
    (Math.max(-85.05112878, Math.min(85.05112878, latitude)) * Math.PI) / 180,
  );
  return {
    x: (longitude + 180) / 360,
    y: 0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI),
  };
}
export function unproject(x: number, y: number): PhotoLocation {
  return {
    latitude:
      (Math.atan(Math.sinh(Math.PI * (1 - 2 * Math.min(1, Math.max(0, y))))) *
        180) /
      Math.PI,
    longitude: (((x % 1) + 1) % 1) * 360 - 180,
  };
}

// Fit the smallest longitude interval, including trips across the date line.
export function placesViewport(
  points: PhotoLocation[],
  width: number,
  height: number,
) {
  if (points.length < 2)
    return {
      center: points[0] ?? initialMapCenter,
      zoom: 13,
    };
  const projected = points.map(project).sort((a, b) => a.x - b.x);
  let start = 0,
    largestGap = 0,
    minY = 1,
    maxY = 0;
  for (let i = 0; i < projected.length; i++) {
    const current = projected[i],
      next = (i + 1) % projected.length;
    const gap = projected[next].x + (next === 0 ? 1 : 0) - current.x;
    if (gap > largestGap) {
      largestGap = gap;
      start = next;
    }
    minY = Math.min(minY, current.y);
    maxY = Math.max(maxY, current.y);
  }
  const spanX = 1 - largestGap;
  const scale = Math.min(
    Math.max(80, width - 140) / (256 * spanX),
    Math.max(80, height - 190) / (256 * (maxY - minY)),
  );
  return {
    center: unproject(projected[start].x + spanX / 2, (minY + maxY) / 2),
    zoom: Math.max(1, Math.min(17, Math.floor(Math.log2(scale)))),
  };
}
