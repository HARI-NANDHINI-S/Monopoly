/**
 * Mortgage and property sale management system
 */

export interface MortgageState {
  propertyId: number;
  isMortgaged: boolean;
  mortgageValue: number;
}

export interface PropertySale {
  propertyId: number;
  saleType: "house" | "hotel" | "mortgage";
  amount: number;
  timestamp: number;
}

/**
 * Calculate mortgage value (50% of property price)
 */
export function calculateMortgageValue(propertyPrice: number): number {
  return Math.floor(propertyPrice / 2);
}

/**
 * Calculate redemption cost (110% of mortgage value)
 */
export function calculateRedemptionCost(mortgageValue: number): number {
  return Math.floor(mortgageValue * 1.1);
}

/**
 * Calculate house sale value (50% of building cost)
 */
export function calculateHouseSaleValue(houseCost: number): number {
  return Math.floor(houseCost / 2);
}

/**
 * Calculate hotel sale value (50% of hotel cost)
 */
export function calculateHotelSaleValue(hotelCost: number): number {
  return Math.floor(hotelCost / 2);
}

/**
 * Check if player can mortgage a property
 */
export function canMortgageProperty(
  propertyPrice: number,
  isMortgaged: boolean,
  hasBuildings: boolean
): boolean {
  return !isMortgaged && !hasBuildings && propertyPrice > 0;
}

/**
 * Check if player can redeem a mortgaged property
 */
export function canRedeemProperty(
  playerBalance: number,
  mortgageValue: number,
  isMortgaged: boolean
): boolean {
  const redemptionCost = calculateRedemptionCost(mortgageValue);
  return isMortgaged && playerBalance >= redemptionCost;
}

/**
 * Check if player can sell a house
 */
export function canSellHouse(
  playerBalance: number,
  houses: number
): boolean {
  return houses > 0;
}

/**
 * Check if player can sell a hotel
 */
export function canSellHotel(
  playerBalance: number,
  hotels: number
): boolean {
  return hotels > 0;
}

/**
 * Get mortgage status text
 */
export function getMortgageStatusText(isMortgaged: boolean): string {
  return isMortgaged ? "Mortgaged" : "Available";
}

/**
 * Get property status with buildings
 */
export function getPropertyStatusText(
  isMortgaged: boolean,
  houses: number,
  hotels: number
): string {
  if (isMortgaged) return "🏦 Mortgaged";
  if (hotels > 0) return "🏨 Hotel";
  if (houses > 0) return `🏠 ${houses} House${houses > 1 ? "s" : ""}`;
  return "Available";
}

/**
 * Calculate total property value (price + buildings)
 */
export function calculateTotalPropertyValue(
  propertyPrice: number,
  houses: number,
  hotels: number,
  houseCost: number,
  hotelCost: number
): number {
  const buildingValue = houses * houseCost + hotels * hotelCost;
  return propertyPrice + buildingValue;
}

/**
 * Get all mortgageable properties for a player
 */
export function getMortgageableProperties(
  playerProperties: number[],
  properties: Array<{ id: number; price: number; houses: number; hotels: number; isMortgaged: boolean }>
): number[] {
  return playerProperties.filter((propId) => {
    const prop = properties.find((p) => p.id === propId);
    return prop && canMortgageProperty(prop.price, prop.isMortgaged, prop.houses > 0 || prop.hotels > 0);
  });
}

/**
 * Get all redeemable properties for a player
 */
export function getRedeemableProperties(
  playerProperties: number[],
  properties: Array<{ id: number; isMortgaged: boolean }>
): number[] {
  return playerProperties.filter((propId) => {
    const prop = properties.find((p) => p.id === propId);
    return prop && prop.isMortgaged;
  });
}

/**
 * Calculate total mortgage value for all mortgaged properties
 */
export function calculateTotalMortgageValue(
  properties: Array<{ isMortgaged: boolean; mortgageValue: number }>
): number {
  return properties
    .filter((p) => p.isMortgaged)
    .reduce((sum, p) => sum + p.mortgageValue, 0);
}
