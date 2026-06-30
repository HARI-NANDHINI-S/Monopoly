/**
 * Monopoly Game Logic and State Management
 */

export interface Property {
  id: number;
  name: string;
  position: number;
  color: string;
  price: number;
  baseRent: number;
  owner: number | null;
  houses: number;
  hotels: number;
}

export interface Player {
  id: number;
  name: string;
  token: string;
  tokenIndex: number;
  position: number;
  balance: number;
  properties: number[];
  inJail: boolean;
  jailTurns: number;
  isEliminated: boolean;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  properties: Property[];
  diceResult: [number, number] | null;
  gamePhase: "setup" | "rolling" | "moving" | "action" | "end" | "victory";
  lastAction: string;
  transactionLog: Transaction[];
}

export interface Transaction {
  timestamp: number;
  type: "payment" | "collection" | "purchase" | "rent";
  fromPlayer: number | null;
  toPlayer: number | null;
  amount: number;
  description: string;
}

// All 40 properties on a Monopoly board
export const MONOPOLY_PROPERTIES: Property[] = [
  { id: 0, name: "GO", position: 0, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 1, name: "Mediterranean Ave", position: 1, color: "brown", price: 60, baseRent: 2, owner: null, houses: 0, hotels: 0 },
  { id: 2, name: "Community Chest", position: 2, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 3, name: "Baltic Ave", position: 3, color: "brown", price: 60, baseRent: 4, owner: null, houses: 0, hotels: 0 },
  { id: 4, name: "Income Tax", position: 4, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 5, name: "Reading Railroad", position: 5, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 6, name: "Oriental Ave", position: 6, color: "light-blue", price: 100, baseRent: 6, owner: null, houses: 0, hotels: 0 },
  { id: 7, name: "Chance", position: 7, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 8, name: "Vermont Ave", position: 8, color: "light-blue", price: 100, baseRent: 6, owner: null, houses: 0, hotels: 0 },
  { id: 9, name: "Connecticut Ave", position: 9, color: "light-blue", price: 120, baseRent: 8, owner: null, houses: 0, hotels: 0 },
  { id: 10, name: "Jail", position: 10, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 11, name: "St. Charles Pl", position: 11, color: "pink", price: 140, baseRent: 10, owner: null, houses: 0, hotels: 0 },
  { id: 12, name: "Electric Co", position: 12, color: "black", price: 150, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 13, name: "States Ave", position: 13, color: "pink", price: 140, baseRent: 10, owner: null, houses: 0, hotels: 0 },
  { id: 14, name: "Virginia Ave", position: 14, color: "pink", price: 160, baseRent: 12, owner: null, houses: 0, hotels: 0 },
  { id: 15, name: "Pennsylvania RR", position: 15, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 16, name: "St. James Pl", position: 16, color: "orange", price: 180, baseRent: 14, owner: null, houses: 0, hotels: 0 },
  { id: 17, name: "Community Chest", position: 17, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 18, name: "Tennessee Ave", position: 18, color: "orange", price: 180, baseRent: 14, owner: null, houses: 0, hotels: 0 },
  { id: 19, name: "New York Ave", position: 19, color: "orange", price: 200, baseRent: 16, owner: null, houses: 0, hotels: 0 },
  { id: 20, name: "Free Parking", position: 20, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 21, name: "Kentucky Ave", position: 21, color: "red", price: 220, baseRent: 18, owner: null, houses: 0, hotels: 0 },
  { id: 22, name: "Chance", position: 22, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 23, name: "Indiana Ave", position: 23, color: "red", price: 220, baseRent: 18, owner: null, houses: 0, hotels: 0 },
  { id: 24, name: "Illinois Ave", position: 24, color: "red", price: 240, baseRent: 20, owner: null, houses: 0, hotels: 0 },
  { id: 25, name: "B&O Railroad", position: 25, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 26, name: "Atlantic Ave", position: 26, color: "yellow", price: 260, baseRent: 22, owner: null, houses: 0, hotels: 0 },
  { id: 27, name: "Ventnor Ave", position: 27, color: "yellow", price: 260, baseRent: 22, owner: null, houses: 0, hotels: 0 },
  { id: 28, name: "Water Works", position: 28, color: "black", price: 150, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 29, name: "Marvin Gardens", position: 29, color: "yellow", price: 280, baseRent: 24, owner: null, houses: 0, hotels: 0 },
  { id: 30, name: "Go To Jail", position: 30, color: "white", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 31, name: "Pacific Ave", position: 31, color: "green", price: 300, baseRent: 26, owner: null, houses: 0, hotels: 0 },
  { id: 32, name: "North Carolina Ave", position: 32, color: "green", price: 300, baseRent: 26, owner: null, houses: 0, hotels: 0 },
  { id: 33, name: "Community Chest", position: 33, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 34, name: "Pennsylvania Ave", position: 34, color: "green", price: 320, baseRent: 28, owner: null, houses: 0, hotels: 0 },
  { id: 35, name: "Short Line", position: 35, color: "black", price: 200, baseRent: 25, owner: null, houses: 0, hotels: 0 },
  { id: 36, name: "Chance", position: 36, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 37, name: "Park Place", position: 37, color: "blue", price: 350, baseRent: 35, owner: null, houses: 0, hotels: 0 },
  { id: 38, name: "Luxury Tax", position: 38, color: "gray", price: 0, baseRent: 0, owner: null, houses: 0, hotels: 0 },
  { id: 39, name: "Boardwalk", position: 39, color: "blue", price: 400, baseRent: 50, owner: null, houses: 0, hotels: 0 },
];

// Chance cards
export const CHANCE_CARDS = [
  { text: "Advance to GO", action: "moveToGO" },
  { text: "Advance to Illinois Ave", action: "moveToPosition", position: 24 },
  { text: "Advance to St. Charles Pl", action: "moveToPosition", position: 11 },
  { text: "Advance to Reading Railroad", action: "moveToPosition", position: 5 },
  { text: "Advance to Boardwalk", action: "moveToPosition", position: 39 },
  { text: "Go back 3 spaces", action: "moveBack", spaces: 3 },
  { text: "Go to Jail", action: "goToJail" },
  { text: "Collect $50", action: "collectMoney", amount: 50 },
  { text: "Pay $15", action: "payMoney", amount: 15 },
  { text: "Pay $50 or take Chance", action: "payOrChance", amount: 50 },
  { text: "Get out of Jail Free", action: "getOutOfJail" },
];

// Community Chest cards
export const COMMUNITY_CHEST_CARDS = [
  { text: "Advance to GO", action: "moveToGO" },
  { text: "Bank error in your favor - Collect $200", action: "collectMoney", amount: 200 },
  { text: "Doctor's fee - Pay $50", action: "payMoney", amount: 50 },
  { text: "From sale of stock - Collect $50", action: "collectMoney", amount: 50 },
  { text: "Go to Jail", action: "goToJail" },
  { text: "Holiday fund matures - Collect $100", action: "collectMoney", amount: 100 },
  { text: "Income tax refund - Collect $20", action: "collectMoney", amount: 20 },
  { text: "It is your birthday - Collect $10 from each player", action: "collectFromPlayers", amount: 10 },
  { text: "Life insurance matures - Collect $100", action: "collectMoney", amount: 100 },
  { text: "Pay hospital fees - Pay $100", action: "payMoney", amount: 100 },
  { text: "Pay school fees - Pay $150", action: "payMoney", amount: 150 },
  { text: "Receive $25 consultancy fee", action: "collectMoney", amount: 25 },
  { text: "You have won a crossword competition - Collect $100", action: "collectMoney", amount: 100 },
  { text: "You inherit $100", action: "collectMoney", amount: 100 },
  { text: "Get out of Jail Free", action: "getOutOfJail" },
];

/**
 * Calculate rent based on property ownership and houses/hotels
 */
export function calculateRent(property: Property, diceSum?: number): number {
  if (!property.owner || property.price === 0) return 0;

  if (property.hotels > 0) {
    return property.baseRent * 40; // Hotel rent
  }

  if (property.houses > 0) {
    const houseMultipliers = [0, 1, 3, 9, 27, 37]; // Multipliers for 1-5 houses
    return property.baseRent * (houseMultipliers[property.houses] || 37);
  }

  // Utility rent (based on dice)
  if (property.name.includes("Co") || property.name.includes("Works")) {
    return diceSum ? diceSum * 4 : 4;
  }

  // Railroad rent (based on number owned)
  if (property.color === "black" && property.name.includes("Railroad")) {
    return property.baseRent;
  }

  return property.baseRent;
}

/**
 * Move player and handle landing logic
 */
export function movePlayer(
  gameState: GameState,
  steps: number
): { newState: GameState; passedGO: boolean } {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];

  const oldPosition = player.position;
  player.position = (player.position + steps) % 40;
  const passedGO = player.position < oldPosition;

  if (passedGO) {
    player.balance += 200;
    newState.transactionLog.push({
      timestamp: Date.now(),
      type: "collection",
      fromPlayer: null,
      toPlayer: newState.currentPlayerIndex,
      amount: 200,
      description: `${player.name} passed GO and collected $200`,
    });
  }

  return { newState, passedGO };
}

/**
 * Handle property purchase
 */
export function purchaseProperty(
  gameState: GameState,
  propertyId: number
): GameState {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];
  const property = newState.properties[propertyId];

  if (property.owner !== null || property.price === 0) {
    return newState; // Can't purchase
  }

  if (player.balance < property.price) {
    return newState; // Not enough money
  }

  player.balance -= property.price;
  player.properties.push(propertyId);
  property.owner = newState.currentPlayerIndex;

  newState.transactionLog.push({
    timestamp: Date.now(),
    type: "purchase",
    fromPlayer: newState.currentPlayerIndex,
    toPlayer: null,
    amount: property.price,
    description: `${player.name} purchased ${property.name}`,
  });

  return newState;
}

/**
 * Handle rent payment
 */
export function payRent(
  gameState: GameState,
  propertyId: number,
  diceSum?: number
): GameState {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];
  const property = newState.properties[propertyId];

  if (property.owner === null || property.owner === newState.currentPlayerIndex) {
    return newState; // No rent to pay
  }

  const rent = calculateRent(property, diceSum);
  const owner = newState.players[property.owner];

  if (player.balance < rent) {
    // Player can't pay full rent - they're eliminated
    player.isEliminated = true;
    owner.balance += player.balance;
    player.balance = 0;
  } else {
    player.balance -= rent;
    owner.balance += rent;
  }

  newState.transactionLog.push({
    timestamp: Date.now(),
    type: "rent",
    fromPlayer: newState.currentPlayerIndex,
    toPlayer: property.owner,
    amount: rent,
    description: `${player.name} paid $${rent} rent to ${owner.name} for ${property.name}`,
  });

  return newState;
}

/**
 * Send player to jail
 */
export function sendToJail(gameState: GameState): GameState {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];

  player.position = 10; // Jail position
  player.inJail = true;
  player.jailTurns = 3;

  newState.lastAction = `${player.name} sent to Jail`;
  return newState;
}

/**
 * Build house on property
 */
export function buildHouse(
  gameState: GameState,
  propertyId: number
): GameState {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];
  const property = newState.properties[propertyId];
  const HOUSE_COST = property.price / 2;

  if (property.owner !== newState.currentPlayerIndex || property.hotels > 0) {
    return newState; // Can't build
  }

  if (property.houses >= 4 || player.balance < HOUSE_COST) {
    return newState; // Can't build more or not enough money
  }

  player.balance -= HOUSE_COST;
  property.houses += 1;

  newState.transactionLog.push({
    timestamp: Date.now(),
    type: "payment",
    fromPlayer: newState.currentPlayerIndex,
    toPlayer: null,
    amount: HOUSE_COST,
    description: `${player.name} built a house on ${property.name}`,
  });

  return newState;
}

/**
 * Build hotel on property
 */
export function buildHotel(
  gameState: GameState,
  propertyId: number
): GameState {
  const newState = JSON.parse(JSON.stringify(gameState)) as GameState;
  const player = newState.players[newState.currentPlayerIndex];
  const property = newState.properties[propertyId];
  const HOTEL_COST = property.price;

  if (
    property.owner !== newState.currentPlayerIndex ||
    property.houses < 4 ||
    property.hotels > 0
  ) {
    return newState; // Can't build
  }

  if (player.balance < HOTEL_COST) {
    return newState; // Not enough money
  }

  player.balance -= HOTEL_COST;
  property.houses = 0;
  property.hotels = 1;

  newState.transactionLog.push({
    timestamp: Date.now(),
    type: "payment",
    fromPlayer: newState.currentPlayerIndex,
    toPlayer: null,
    amount: HOTEL_COST,
    description: `${player.name} built a hotel on ${property.name}`,
  });

  return newState;
}

/**
 * Check if game is over (only one player left)
 */
export function checkGameOver(gameState: GameState): boolean {
  const activePlayers = gameState.players.filter((p) => !p.isEliminated);
  return activePlayers.length === 1;
}

/**
 * Get winner
 */
export function getWinner(gameState: GameState): Player | null {
  const activePlayers = gameState.players.filter((p) => !p.isEliminated);
  if (activePlayers.length === 1) {
    return activePlayers[0];
  }
  return null;
}

/**
 * Calculate total wealth (balance + property value)
 */
export function calculateWealth(player: Player, properties: Property[]): number {
  let wealth = player.balance;
  player.properties.forEach((propId) => {
    const prop = properties[propId];
    wealth += prop.price;
    wealth += prop.houses * (prop.price / 2);
    wealth += prop.hotels * prop.price;
  });
  return wealth;
}
