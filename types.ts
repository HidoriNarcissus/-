
export enum Suit {
  MAJOR = 'Major Arcana',
  WANDS = 'Wands',
  CUPS = 'Cups',
  SWORDS = 'Swords',
  PENTACLES = 'Pentacles'
}

export interface TarotCardData {
  id: string;
  name: string;
  suit: Suit;
  value: number | string;
  image: string;
  description: string;
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  positions: string[];
}

export interface DrawnCard {
  card: TarotCardData;
  position: string;
  isReversed: boolean;
}

export interface TarotReading {
  summary: string;
  cardInterpretations: {
    position: string;
    cardName: string;
    meaning: string;
  }[];
  advice: string;
}
