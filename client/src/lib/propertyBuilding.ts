/**
 * Property building management for houses and hotels
 */

export const BUILDING_COSTS = {
  house: {
    brown: 50,
    "light-blue": 100,
    pink: 150,
    orange: 150,
    red: 200,
    yellow: 200,
    green: 200,
    blue: 200,
  },
  hotel: {
    brown: 50,
    "light-blue": 100,
    pink: 150,
    orange: 150,
    red: 200,
    yellow: 200,
    green: 200,
    blue: 200,
  },
};

export const RENT_MULTIPLIERS = {
  1: 1.5, // 1 house: 1.5x base rent
  2: 2.0, // 2 houses: 2x base rent
  3: 2.5, // 3 houses: 2.5x base rent
  4: 3.0, // 4 houses: 3x base rent
  5: 4.0, // Hotel: 4x base rent
};

export interface PropertyBuildingState {
  propertyId: string;
  houses: number;
  hotels: number;
}

/**
 * Check if a player can build a house on a property
 */
export function canBuildHouse(
  playerBalance: number,
  currentHouses: number,
  currentHotels: number,
  houseCost: number
): boolean {
  return playerBalance >= houseCost && currentHouses < 4 && currentHotels === 0;
}

/**
 * Check if a player can build a hotel on a property
 */
export function canBuildHotel(
  playerBalance: number,
  currentHouses: number,
  currentHotels: number,
  hotelCost: number
): boolean {
  return playerBalance >= hotelCost && currentHouses === 4 && currentHotels === 0;
}

/**
 * Calculate rent with buildings
 */
export function calculateRentWithBuildings(
  baseRent: number,
  houses: number,
  hotels: number
): number {
  if (hotels > 0) {
    return baseRent * RENT_MULTIPLIERS[5];
  }
  if (houses > 0) {
    return baseRent * RENT_MULTIPLIERS[houses as keyof typeof RENT_MULTIPLIERS];
  }
  return baseRent;
}

/**
 * Get building cost for a property color
 */
export function getBuildingCost(
  color: string,
  type: "house" | "hotel"
): number {
  const costs = BUILDING_COSTS[type] as Record<string, number>;
  return costs[color] || 100;
}

/**
 * Get rent multiplier for buildings
 */
export function getRentMultiplier(houses: number, hotels: number): number {
  if (hotels > 0) return RENT_MULTIPLIERS[5];
  if (houses > 0) return RENT_MULTIPLIERS[houses as keyof typeof RENT_MULTIPLIERS];
  return 1;
}

/**
 * Format building display string
 */
export function formatBuildingDisplay(houses: number, hotels: number): string {
  if (hotels > 0) return "🏨 Hotel";
  if (houses > 0) return `🏠 ${houses} House${houses > 1 ? "s" : ""}`;
  return "No buildings";
}

/**
 * Get total building value for a property
 */
export function getTotalBuildingValue(
  houses: number,
  hotels: number,
  houseCost: number,
  hotelCost: number
): number {
  return houses * houseCost + hotels * hotelCost;
}
