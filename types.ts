export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
}

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
  feedback: string;
}

export interface Question {
  id: string;
  question: string;
  options: Option[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface ContentSection {
  title?: string;
  text: string; // Supports markdown-like minimal styling
  image?: string;
  imageCaption?: string;
  list?: string[];
}

export interface Chapter {
  id: string;
  title: string;
  estimatedTime: number; // in minutes
  type: 'content' | 'media' | 'flashcards';
  activationQuestion?: string; // Voorkennis activeren
  content?: ContentSection[];
  hingeQuestions?: Question[]; // 3 afsluitende vragen
  mediaType?: 'video' | 'podcast';
  flashcards?: Flashcard[];
}
