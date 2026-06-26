/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type JejumCategory = 'motivacao' | 'disciplina' | 'comunhao' | 'expectativa';

export interface Question {
  id: number;
  text: string;
  options: string[];
  type: 'multiple_choice' | 'text' | 'interactive';
  category: JejumCategory;
  optionWeights: number[];
}

export type JourneyStepType = 
  | 'question'
  | 'interstitial'
  | 'transition'
  | 'information' 
  | 'engagement'
  | 'milestone'
  | 'feedback'
  | 'preview';

export type IllustrationType = 
  | 'shield'
  | 'heart'
  | 'book'
  | 'cross'
  | 'stars'
  | 'alert'
  | 'quote'
  | 'swords';

export interface JourneyStep {
  id: string;
  type: JourneyStepType;
  questionId?: number; // associated with a Question
  title?: string;
  subtitle?: string;
  content?: string;
  illustrationType?: IllustrationType;
  accentText?: string;
  buttonText?: string;
  quoteAuthor?: string;
}

export interface QuizResult {
  scoreMin: number;
  scoreMax: number;
  title: string;
  badge: string;
  description: string;
  advice: string[];
  actionPlan: string[];
}

export interface LeadData {
  nome: string;
  email: string;
  whatsapp: string;
  score: number;
  timestamp: string;
  pilarScores: {
    motivacao: number;
    disciplina: number;
    comunhao: number;
    expectativa: number;
  };
}
