import * as Yup from "yup";
import { DEFAULT_VIEWPORTS } from "./Constants";
import { haversineDistanceInMiles } from "./index";

/** Center of the Los Angeles map viewport. */
export const LOS_ANGELES_CENTER = DEFAULT_VIEWPORTS[1].center;

export const FAR_FROM_LOS_ANGELES_MILES = 100;

export const FAR_FROM_LOS_ANGELES_WARNING =
  "Warning: This location is over 100 miles from the center of Los Angeles and outside the site's service area. Please confirm the address is correct before saving.";

export function isOver100MilesFromLosAngelesCenter(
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
      LOS_ANGELES_CENTER.latitude,
      LOS_ANGELES_CENTER.longitude
    ) > FAR_FROM_LOS_ANGELES_MILES
  );
}

// Coordinates are required, but a point outside the old bounding box is still
// valid. Distance is a warning only and must not block save.
export const latitudeSchema = Yup.number().required("Latitude is required.");
export const longitudeSchema = Yup.number().required("Longitude is required.");
