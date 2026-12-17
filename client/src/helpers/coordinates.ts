import * as Yup from "yup";
import { DEFAULT_VIEWPORT, TENANT_METADATA } from "./Constants";
import { haversineDistanceInMiles } from "./index";

/** Center of the current site's map. Los Angeles, Hawaii, McKinney, and Santa Barbara each have their own. */
export const SERVICE_AREA_CENTER = DEFAULT_VIEWPORT.center;

export const FAR_FROM_CENTER_MILES = 100;

export const FAR_FROM_CENTER_WARNING = `Warning: This location is over 100 miles from the center of ${TENANT_METADATA.tenantName}. Please confirm the address is correct before saving.`;

export function isOver100MilesFromServiceCenter(
  latitude: number | string | null | undefined,
  longitude: number | string | null | undefined
): boolean {
  if (
    latitude === null ||
    latitude === undefined ||
    latitude === "" ||
    longitude === null ||
    longitude === undefined ||
    longitude === ""
  ) {
    return false;
  }

  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return false;
  }

  return (
    haversineDistanceInMiles(
      lat,
      lng,
      SERVICE_AREA_CENTER.latitude,
      SERVICE_AREA_CENTER.longitude
    ) > FAR_FROM_CENTER_MILES
  );
}

// Coordinates are required, but a point outside the old bounding box is still
// valid. Distance is a warning only and must not block save.
export const latitudeSchema = Yup.number().required("Latitude is required.");
export const longitudeSchema = Yup.number().required("Longitude is required.");
