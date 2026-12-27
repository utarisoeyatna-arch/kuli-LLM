import { describe, expect, it } from "vitest";
import {
  calculateDistanceMeters,
  getRegionalCulinaryProfile,
} from "@/lib/services/location-service";
import { buildGoogleMapsNavigationUrl } from "@/lib/services/maps-service";
import {
  extractDeterministicIntent,
  parseIndonesianBudget,
} from "@/lib/services/preference-service";
import {
  filterAndRankPlaces,
  pickRandomPlace,
} from "@/lib/services/recommendation-service";
import type { NormalizedPlace } from "@/lib/types/domain";

const MOCK_CANDIDATES: NormalizedPlace[] = [
  {
    provider: "google_places",
    providerPlaceId: "place_cheap_close",
    name: "Soto Ayam Segar",
    address: "Jl. Braga No. 10, Bandung",
    latitude: -6.9175,
    longitude: 107.6091,
    distanceMeters: 450,
    categories: ["restaurant", "soto"],
    primaryCategory: "Soto",
    rating: 4.6,
    ratingSource: "Google Places",
    reviewCount: 240,
    priceLevel: 1,
    priceEstimateLabel: "Kisaran Rp15.000 – Rp35.000 / orang (tingkat harga $)",
    priceSourceType: "provider_level",
    openingHours: { openNow: true, weekdayText: [], sourceLabel: "Google Places" },
    photoUrl: null,
    phone: null,
    website: null,
    sourceUpdatedAt: "2026-12-25T10:00:00Z",
    mapsNavigationUrl: "https://www.google.com/maps/dir/?api=1&destination=-6.9175,107.6091",
  },
  {
    provider: "google_places",
    providerPlaceId: "place_expensive_far",
    name: "Steakhouse Mewah",
    address: "Jl. Dago Atas No. 99, Bandung",
    latitude: -6.88,
    longitude: 107.62,
    distanceMeters: 4200,
    categories: ["restaurant", "steak_house"],
    primaryCategory: "Steakhouse",
    rating: 4.9,
    ratingSource: "Google Places",
    reviewCount: 500,
    priceLevel: 4,
    priceEstimateLabel: "Kisaran > Rp250.000 / orang (tingkat harga $$$$)",
    priceSourceType: "provider_level",
    openingHours: { openNow: true, weekdayText: [], sourceLabel: "Google Places" },
    photoUrl: null,
    phone: null,
    website: null,
    sourceUpdatedAt: "2026-12-25T10:00:00Z",
    mapsNavigationUrl: "https://www.google.com/maps/dir/?api=1&destination=-6.88,107.62",
  },
  {
    provider: "openstreetmap",
    providerPlaceId: "osm_node_12345",
    name: "Warung Vegetarian Sehat",
    address: "Jl. Asia Afrika No. 5, Bandung",
    latitude: -6.921,
    longitude: 107.608,
    distanceMeters: 900,
    categories: ["restaurant", "vegetarian"],
    primaryCategory: "Vegetarian",
    rating: null,
    ratingSource: null,
    reviewCount: null,
    priceLevel: null,
    priceEstimateLabel: null,
    priceSourceType: "unavailable",
    openingHours: null,
    photoUrl: null,
    phone: null,
    website: null,
    sourceUpdatedAt: "2026-12-25T10:00:00Z",
    mapsNavigationUrl: "https://www.google.com/maps/dir/?api=1&destination=-6.921,107.608",
  },
];

describe("Core Food Assistant Domain Services", () => {
  it("parses Indonesian budget phrases accurately", () => {
    expect(parseIndonesianBudget("Makanan berat di bawah 30 ribu").budgetMax).toBe(30_000);
    expect(parseIndonesianBudget("Budget 50rb pedas").budgetMax).toBe(50_000);
    expect(parseIndonesianBudget("sekitar Rp25.000").budgetMax).toBe(25_000);
    expect(parseIndonesianBudget("cari yang murah").budgetMax).toBe(35_000);
  });

  it("extracts category, taste, dietary, and location intent deterministically", () => {
    const intent = extractDeterministicIntent(
      "Cari soto yang gurih di Bandung budget 30 ribu untuk keluarga",
    );
    expect(intent.foodCategory).toBe("soto");
    expect(intent.preferences).toContain("gurih");
    expect(intent.budgetMax).toBe(30_000);
    expect(intent.situation).toBe("family");
    expect(intent.locationLabel?.toLowerCase()).toContain("bandung");
  });

  it("applies strict budget & dietary filters without assuming unknown attributes pass", () => {
    const affordable = filterAndRankPlaces(MOCK_CANDIDATES, {
      budgetMax: 35_000,
      categories: [],
      tastePreferences: [],
      dietaryPreferences: [],
      radiusMeters: 5000,
      sortBy: "recommended",
    });

    expect(affordable.some((p) => p.providerPlaceId === "place_cheap_close")).toBe(true);
    expect(affordable.some((p) => p.providerPlaceId === "place_expensive_far")).toBe(false);

    // Dietary filter must exclude places without explicit vegetarian attribute
    const vegOnly = filterAndRankPlaces(MOCK_CANDIDATES, {
      categories: [],
      tastePreferences: [],
      dietaryPreferences: ["vegetarian"],
      radiusMeters: 5000,
      sortBy: "recommended",
    });
    expect(vegOnly).toHaveLength(1);
    expect(vegOnly[0]?.providerPlaceId).toBe("osm_node_12345");
  });

  it("picks random place strictly from eligible list and respects exclusions", () => {
    const ranked = filterAndRankPlaces(MOCK_CANDIDATES, {
      categories: [],
      tastePreferences: [],
      dietaryPreferences: [],
      radiusMeters: 5000,
      sortBy: "recommended",
    });

    const picked = pickRandomPlace(ranked, ["place_cheap_close", "place_expensive_far"]);
    expect(picked?.providerPlaceId).toBe("osm_node_12345");
  });

  it("calculates Haversine distance, regional specialties, and Google Maps navigation links", () => {
    const dist = calculateDistanceMeters(-6.9175, 107.6091, -6.921, 107.608);
    expect(dist).toBeGreaterThan(200);
    expect(dist).toBeLessThan(700);

    const bandung = getRegionalCulinaryProfile("Braga, Bandung");
    expect(bandung?.region).toBe("Bandung");
    expect(bandung?.specialties.length).toBeGreaterThan(0);

    const url = buildGoogleMapsNavigationUrl({
      name: "Soto Ayam Segar",
      latitude: -6.9175,
      longitude: 107.6091,
      provider: "google_places",
      providerPlaceId: "ChIJ12345",
    });
    expect(url).toContain("google.com/maps/dir/");
    expect(url).toContain("destination=-6.9175%2C107.6091");
    expect(url).toContain("destination_place_id=ChIJ12345");
  });
});
