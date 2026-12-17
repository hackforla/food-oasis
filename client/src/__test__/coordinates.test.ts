import {
  FAR_FROM_LOS_ANGELES_WARNING,
  isOver100MilesFromLosAngelesCenter,
  latitudeSchema,
  longitudeSchema,
} from "../helpers/coordinates";

describe("organization coordinates", () => {
  const losAngeles = { latitude: 34.05, longitude: -118.25 };
  const santaAna = { latitude: 33.7455, longitude: -117.8677 };
  const sanBernardino = { latitude: 34.1083, longitude: -117.2898 };
  const imperialValley = { latitude: 32.792, longitude: -115.563 };

  test("warns only when a point is over 100 miles from the center of Los Angeles", () => {
    expect(
      isOver100MilesFromLosAngelesCenter(
        losAngeles.latitude,
        losAngeles.longitude
      )
    ).toBe(false);
    expect(
      isOver100MilesFromLosAngelesCenter(santaAna.latitude, santaAna.longitude)
    ).toBe(false);
    expect(
      isOver100MilesFromLosAngelesCenter(
        sanBernardino.latitude,
        sanBernardino.longitude
      )
    ).toBe(false);
    expect(
      isOver100MilesFromLosAngelesCenter(
        imperialValley.latitude,
        imperialValley.longitude
      )
    ).toBe(true);
    expect(isOver100MilesFromLosAngelesCenter("", "")).toBe(false);
    expect(isOver100MilesFromLosAngelesCenter(null, null)).toBe(false);
  });

  test("uses the agreed warning copy", () => {
    expect(FAR_FROM_LOS_ANGELES_WARNING).toContain(
      "over 100 miles from the center of Los Angeles"
    );
  });

  test("accepts distant coordinates and still requires both fields", async () => {
    await expect(
      latitudeSchema.validate(imperialValley.latitude)
    ).resolves.toBe(imperialValley.latitude);
    await expect(
      longitudeSchema.validate(imperialValley.longitude)
    ).resolves.toBe(imperialValley.longitude);
    await expect(latitudeSchema.validate(undefined)).rejects.toThrow(
      "Latitude is required."
    );
    await expect(longitudeSchema.validate(undefined)).rejects.toThrow(
      "Longitude is required."
    );
  });
});
