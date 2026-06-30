/**
 * Card deck management for Chance and Community Chest
 */

export interface Card {
  id: string;
  text: string;
  action: string;
  value?: number;
  destination?: number; // For "Advance to" cards
}

// Chance Cards
export const CHANCE_CARDS: Card[] = [
  {
    id: "chance-1",
    text: "Advance to GO",
    action: "advance_to_go",
    destination: 0,
    value: 200,
  },
  {
    id: "chance-2",
    text: "Advance to Illinois Avenue",
    action: "advance_to_property",
    destination: 24,
  },
  {
    id: "chance-3",
    text: "Advance to St. Charles Place",
    action: "advance_to_property",
    destination: 11,
  },
  {
    id: "chance-4",
    text: "Advance to the nearest Railroad",
    action: "advance_to_railroad",
  },
  {
    id: "chance-5",
    text: "Advance to the nearest Utility",
    action: "advance_to_utility",
  },
  {
    id: "chance-6",
    text: "Bank pays you dividend of $50",
    action: "collect_money",
    value: 50,
  },
  {
    id: "chance-7",
    text: "Get Out of Jail Free",
    action: "jail_free_card",
  },
  {
    id: "chance-8",
    text: "Go to Jail",
    action: "go_to_jail",
    destination: 10,
  },
  {
    id: "chance-9",
    text: "Go back three spaces",
    action: "go_back_three",
  },
  {
    id: "chance-10",
    text: "Make general repairs on all your properties",
    action: "pay_repairs",
    value: 25,
  },
  {
    id: "chance-11",
    text: "Pay poor tax of $15",
    action: "pay_tax",
    value: 15,
  },
  {
    id: "chance-12",
    text: "Take a trip to Reading Railroad",
    action: "advance_to_property",
    destination: 5,
  },
  {
    id: "chance-13",
    text: "Take a walk on the Boardwalk",
    action: "advance_to_property",
    destination: 39,
  },
  {
    id: "chance-14",
    text: "You have been elected Chairman of the Board",
    action: "pay_each_player",
    value: 50,
  },
  {
    id: "chance-15",
    text: "Your building loan matures",
    action: "collect_money",
    value: 150,
  },
  {
    id: "chance-16",
    text: "Speed limit fine $15",
    action: "pay_tax",
    value: 15,
  },
];

// Community Chest Cards
export const COMMUNITY_CHEST_CARDS: Card[] = [
  {
    id: "community-1",
    text: "Advance to GO",
    action: "advance_to_go",
    destination: 0,
    value: 200,
  },
  {
    id: "community-2",
    text: "Bank error in your favor",
    action: "collect_money",
    value: 200,
  },
  {
    id: "community-3",
    text: "Doctor's fee",
    action: "pay_tax",
    value: 50,
  },
  {
    id: "community-4",
    text: "From sale of stock you get $45",
    action: "collect_money",
    value: 45,
  },
  {
    id: "community-5",
    text: "Get Out of Jail Free",
    action: "jail_free_card",
  },
  {
    id: "community-6",
    text: "Go to Jail",
    action: "go_to_jail",
    destination: 10,
  },
  {
    id: "community-7",
    text: "Holiday fund matures",
    action: "collect_money",
    value: 100,
  },
  {
    id: "community-8",
    text: "Income tax refund",
    action: "collect_money",
    value: 20,
  },
  {
    id: "community-9",
    text: "It is your birthday",
    action: "collect_from_players",
    value: 10,
  },
  {
    id: "community-10",
    text: "Life insurance matures",
    action: "collect_money",
    value: 100,
  },
  {
    id: "community-11",
    text: "Pay hospital fees",
    action: "pay_tax",
    value: 100,
  },
  {
    id: "community-12",
    text: "Pay school fees",
    action: "pay_tax",
    value: 150,
  },
  {
    id: "community-13",
    text: "Receive $25 consultancy fee",
    action: "collect_money",
    value: 25,
  },
  {
    id: "community-14",
    text: "You are assessed for street repairs",
    action: "pay_repairs",
    value: 40,
  },
  {
    id: "community-15",
    text: "You have won second prize in a beauty contest",
    action: "collect_money",
    value: 10,
  },
  {
    id: "community-16",
    text: "You inherit $100",
    action: "collect_money",
    value: 100,
  },
];

/**
 * Shuffle array using Fisher-Yates algorithm
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Deck class for managing card drawing
 */
export class CardDeck {
  private cards: Card[];
  private currentIndex: number = 0;

  constructor(cards: Card[]) {
    this.cards = shuffleArray(cards);
  }

  /**
   * Draw the next card from the deck
   */
  drawCard(): Card {
    const card = this.cards[this.currentIndex];
    this.currentIndex = (this.currentIndex + 1) % this.cards.length;

    // Reshuffle when reaching the end
    if (this.currentIndex === 0) {
      this.cards = shuffleArray(this.cards);
    }

    return card;
  }

  /**
   * Get remaining cards in deck
   */
  getRemainingCards(): number {
    return this.cards.length - this.currentIndex;
  }

  /**
   * Reset the deck
   */
  reset(): void {
    this.cards = shuffleArray(this.cards);
    this.currentIndex = 0;
  }
}

/**
 * Create new deck instances
 */
export function createChanceDeck(): CardDeck {
  return new CardDeck(CHANCE_CARDS);
}

export function createCommunityChestDeck(): CardDeck {
  return new CardDeck(COMMUNITY_CHEST_CARDS);
}
