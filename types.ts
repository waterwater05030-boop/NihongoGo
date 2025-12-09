import React from 'react';

export enum Tab {
  HOME = 'HOME',
  KANA = 'KANA',
  TRAVEL = 'TRAVEL',
  QUIZ = 'QUIZ'
}

export interface KanaChar {
  char: string;
  romaji: string;
  type: 'hiragana' | 'katakana';
  group: string; // e.g., 'a', 'ka', 'sa'
}

export interface Phrase {
  id: string;
  japanese: string;
  romaji: string;
  chinese: string;
  category: 'Universal' | 'Shopping' | 'Help' | 'Dining';
}

export interface RoadmapStep {
  title: string;
  duration: string;
  description: string;
  color: string;
  icon: React.ReactNode;
}