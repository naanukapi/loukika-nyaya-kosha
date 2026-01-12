export interface Nyaya {
  id: number;
  sanskritName: string;
  transliteration: string;
  meaning: string;
  explanation: string;
  category: string; // Alphabetical grouping A-D, E-H, etc.
}

export type ViewState = 'home' | 'library' | 'flashcards' | 'ask-ai' | 'about';

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}