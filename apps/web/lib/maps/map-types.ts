/**
 * WAYNAH Geospatial Map Domain Contracts & Validation
 *
 * Enforces clean abstraction between UI DTOs and Leaflet / Map Provider.
 * Web UI NEVER passes Prisma DB entities directly to Map Provider.
 */

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface MapMarkerData {
  id: string;
  latitude: number;
  longitude: number;
  nameAr: string;
  nameEn?: string | null;
  categoryNameAr?: string;
  districtNameAr?: string;
  address?: string | null;
  confidenceScore?: number;
  verificationStatus?: string;
  distance_meters?: number;
}

/**
 * Validates WGS84 latitude/longitude values.
 * Coordinates must be finite numbers and must not be coerced from strings.
 */
export function isValidCoordinate(lat?: number | null, lng?: number | null): boolean {
  if (typeof lat !== 'number' || typeof lng !== 'number') return false;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

/**
 * Filters array of marker items, discarding any item with invalid or missing coordinates.
 * Null, partial, non-finite, and out-of-range locations never become map markers.
 */
export function filterValidMarkers(markers: MapMarkerData[]): MapMarkerData[] {
  return markers.filter((marker) => isValidCoordinate(marker.latitude, marker.longitude));
}

/**
 * Keeps only valid WGS84 vertices from externally supplied route geometry.
 * This function does not infer, interpolate, or repair missing coordinates.
 */
export function filterValidRouteCoordinates(
  coordinates?: ReadonlyArray<GeoPoint | null | undefined> | null,
): GeoPoint[] {
  if (!Array.isArray(coordinates)) return [];
  return coordinates.filter(
    (point): point is GeoPoint =>
      point !== null &&
      point !== undefined &&
      isValidCoordinate(point.latitude, point.longitude),
  );
}

/**
 * A route supplied by a trusted application/API contract. Coordinates are WGS84.
 * Invalid points are discarded at render time; no route is inferred from place data.
 */
export interface MapRouteData {
  id: string;
  /** Raw provider vertices may be absent or null; the renderer validates every vertex. */
  coordinates: ReadonlyArray<GeoPoint | null | undefined>;
  label?: string;
  color?: string;
}
