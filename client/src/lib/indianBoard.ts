/**
 * Indian Monopoly Board - States and Cities
 */

export interface IndianProperty {
  id: number;
  name: string;
  position: number;
  type: "state" | "city" | "utility" | "railroad" | "tax" | "special";
  color: string;
  price: number;
  baseRent: number;
  emoji: string;
  owner: number | null;
  houses: number;
  hotels: number;
  isMortgaged?: boolean;
  houseCost?: number;
  hotelCost?: number;
}

// Indian Monopoly Board - 40 squares
export const INDIAN_BOARD: IndianProperty[] = [
  // Corner squares
  { id: 0, name: "START", position: 0, type: "special", color: "white", price: 0, baseRent: 0, emoji: "🎯", owner: null, houses: 0, hotels: 0 },
  
  // Brown properties (Budget)
  { id: 1, name: "Patna", position: 1, type: "city", color: "brown", price: 60, baseRent: 2, emoji: "🏛️", owner: null, houses: 0, hotels: 0, houseCost: 50, hotelCost: 50 },
  { id: 2, name: "Community Chest", position: 2, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "📦", owner: null, houses: 0, hotels: 0 },
  { id: 3, name: "Ranchi", position: 3, type: "city", color: "brown", price: 60, baseRent: 4, emoji: "⛰️", owner: null, houses: 0, hotels: 0, houseCost: 50, hotelCost: 50 },
  { id: 4, name: "Income Tax", position: 4, type: "tax", color: "gray", price: 0, baseRent: 0, emoji: "💸", owner: null, houses: 0, hotels: 0 },
  
  // Railroad 1
  { id: 5, name: "Delhi Railway", position: 5, type: "railroad", color: "black", price: 200, baseRent: 25, emoji: "🚂", owner: null, houses: 0, hotels: 0 },
  
  // Light Blue properties
  { id: 6, name: "Jaipur", position: 6, type: "city", color: "light-blue", price: 100, baseRent: 6, emoji: "🏰", owner: null, houses: 0, hotels: 0, houseCost: 100, hotelCost: 100 },
  { id: 7, name: "Chance", position: 7, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "🎲", owner: null, houses: 0, hotels: 0 },
  { id: 8, name: "Lucknow", position: 8, type: "city", color: "light-blue", price: 100, baseRent: 6, emoji: "🕌", owner: null, houses: 0, hotels: 0, houseCost: 100, hotelCost: 100 },
  { id: 9, name: "Kanpur", position: 9, type: "city", color: "light-blue", price: 120, baseRent: 8, emoji: "🏭", owner: null, houses: 0, hotels: 0, houseCost: 100, hotelCost: 100 },
  
  // Jail
  { id: 10, name: "Jail", position: 10, type: "special", color: "white", price: 0, baseRent: 0, emoji: "🔒", owner: null, houses: 0, hotels: 0 },
  
  // Pink properties
  { id: 11, name: "Indore", position: 11, type: "city", color: "pink", price: 140, baseRent: 10, emoji: "🏙️", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  { id: 12, name: "Power Plant", position: 12, type: "utility", color: "black", price: 150, baseRent: 0, emoji: "⚡", owner: null, houses: 0, hotels: 0 },
  { id: 13, name: "Nagpur", position: 13, type: "city", color: "pink", price: 140, baseRent: 10, emoji: "🌆", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  { id: 14, name: "Pune", position: 14, type: "city", color: "pink", price: 160, baseRent: 12, emoji: "🎓", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  
  // Railroad 2
  { id: 15, name: "Mumbai Railway", position: 15, type: "railroad", color: "black", price: 200, baseRent: 25, emoji: "🚆", owner: null, houses: 0, hotels: 0 },
  
  // Orange properties
  { id: 16, name: "Ahmedabad", position: 16, type: "city", color: "orange", price: 180, baseRent: 14, emoji: "🧵", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  { id: 17, name: "Community Chest", position: 17, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "📦", owner: null, houses: 0, hotels: 0 },
  { id: 18, name: "Surat", position: 18, type: "city", color: "orange", price: 180, baseRent: 14, emoji: "💎", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  { id: 19, name: "Vadodara", position: 19, type: "city", color: "orange", price: 200, baseRent: 16, emoji: "🏛️", owner: null, houses: 0, hotels: 0, houseCost: 150, hotelCost: 150 },
  
  // Free Parking
  { id: 20, name: "Free Parking", position: 20, type: "special", color: "white", price: 0, baseRent: 0, emoji: "🅿️", owner: null, houses: 0, hotels: 0 },
  
  // Red properties
  { id: 21, name: "Hyderabad", position: 21, type: "city", color: "red", price: 220, baseRent: 18, emoji: "🏢", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 22, name: "Chance", position: 22, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "🎲", owner: null, houses: 0, hotels: 0 },
  { id: 23, name: "Bangalore", position: 23, type: "city", color: "red", price: 220, baseRent: 18, emoji: "💻", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 24, name: "Chennai", position: 24, type: "city", color: "red", price: 240, baseRent: 20, emoji: "🌊", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  
  // Railroad 3
  { id: 25, name: "Kolkata Railway", position: 25, type: "railroad", color: "black", price: 200, baseRent: 25, emoji: "🚃", owner: null, houses: 0, hotels: 0 },
  
  // Yellow properties
  { id: 26, name: "Kochi", position: 26, type: "city", color: "yellow", price: 260, baseRent: 22, emoji: "🌴", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 27, name: "Thiruvananthapuram", position: 27, type: "city", color: "yellow", price: 260, baseRent: 22, emoji: "🏖️", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 28, name: "Water Works", position: 28, type: "utility", color: "black", price: 150, baseRent: 0, emoji: "💧", owner: null, houses: 0, hotels: 0 },
  { id: 29, name: "Coimbatore", position: 29, type: "city", color: "yellow", price: 280, baseRent: 24, emoji: "🏭", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  
  // Go to Jail
  { id: 30, name: "Go to Jail", position: 30, type: "special", color: "white", price: 0, baseRent: 0, emoji: "⚠️", owner: null, houses: 0, hotels: 0 },
  
  // Green properties
  { id: 31, name: "Visakhapatnam", position: 31, type: "city", color: "green", price: 300, baseRent: 26, emoji: "⛴️", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 32, name: "Bhopal", position: 32, type: "city", color: "green", price: 300, baseRent: 26, emoji: "🌳", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 33, name: "Community Chest", position: 33, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "📦", owner: null, houses: 0, hotels: 0 },
  { id: 34, name: "Goa", position: 34, type: "city", color: "green", price: 320, baseRent: 28, emoji: "🏝️", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  
  // Railroad 4
  { id: 35, name: "Bangalore Railway", position: 35, type: "railroad", color: "black", price: 200, baseRent: 25, emoji: "🚄", owner: null, houses: 0, hotels: 0 },
  
  // Dark Blue properties (Premium)
  { id: 36, name: "Chance", position: 36, type: "special", color: "gray", price: 0, baseRent: 0, emoji: "🎲", owner: null, houses: 0, hotels: 0 },
  { id: 37, name: "Delhi", position: 37, type: "city", color: "blue", price: 350, baseRent: 35, emoji: "🕌", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
  { id: 38, name: "Luxury Tax", position: 38, type: "tax", color: "gray", price: 0, baseRent: 0, emoji: "💰", owner: null, houses: 0, hotels: 0 },
  { id: 39, name: "Mumbai", position: 39, type: "city", color: "blue", price: 400, baseRent: 50, emoji: "🌃", owner: null, houses: 0, hotels: 0, houseCost: 200, hotelCost: 200 },
];

// Property colors with their display styles
export const COLOR_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  brown: { bg: "bg-amber-700", text: "text-amber-100", border: "border-amber-600" },
  "light-blue": { bg: "bg-sky-400", text: "text-sky-900", border: "border-sky-300" },
  pink: { bg: "bg-pink-500", text: "text-pink-50", border: "border-pink-400" },
  orange: { bg: "bg-orange-500", text: "text-orange-50", border: "border-orange-400" },
  red: { bg: "bg-red-600", text: "text-red-50", border: "border-red-500" },
  yellow: { bg: "bg-yellow-400", text: "text-yellow-900", border: "border-yellow-300" },
  green: { bg: "bg-green-600", text: "text-green-50", border: "border-green-500" },
  blue: { bg: "bg-blue-900", text: "text-blue-50", border: "border-blue-800" },
  black: { bg: "bg-slate-800", text: "text-slate-100", border: "border-slate-700" },
  white: { bg: "bg-slate-100", text: "text-slate-900", border: "border-slate-300" },
  gray: { bg: "bg-slate-500", text: "text-slate-50", border: "border-slate-400" },
};

/**
 * Get property by ID
 */
export function getPropertyById(id: number): IndianProperty | undefined {
  return INDIAN_BOARD.find((p) => p.id === id);
}

/**
 * Get all properties of a specific color
 */
export function getPropertiesByColor(color: string): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => p.color === color && p.type === "city");
}

/**
 * Get all purchasable properties
 */
export function getPurchasableProperties(): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => p.price > 0);
}

/**
 * Get all railroads
 */
export function getRailroads(): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => p.type === "railroad");
}

/**
 * Get all utilities
 */
export function getUtilities(): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => p.type === "utility");
}

/**
 * Get property group (all properties of same color)
 */
export function getPropertyGroup(color: string): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => p.color === color && p.price > 0);
}

/**
 * Check if player owns all properties in a color group
 */
export function ownsColorGroup(playerProperties: number[], color: string): boolean {
  const colorGroup = getPropertyGroup(color);
  return colorGroup.length > 0 && colorGroup.every((p) => playerProperties.includes(p.id));
}

/**
 * Get all owned properties by a player
 */
export function getPlayerProperties(playerProperties: number[]): IndianProperty[] {
  return INDIAN_BOARD.filter((p) => playerProperties.includes(p.id));
}
