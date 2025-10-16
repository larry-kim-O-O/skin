
export type QuestionType = 'single' | 'multi' | 'likert'
export type ScoringType = 'map' | 'sum' | 'hybrid' | 'baumann16'

export interface Choice { id: string; label: string; weight?: number; tags?: string[] }
export interface LikertScale { min: number; max: number; labels?: string[] }

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  choices?: Choice[];
  likertScale?: LikertScale;
  axis?: 'DO' | 'SR' | 'PN' | 'WT';
  towards?: 'D'|'O'|'S'|'R'|'P'|'N'|'W'|'T';
  required?: boolean;
  maxSelectable?: number;
}

export interface ResultBucket { id: string; label: string; description: string; range?: {min:number; max:number}; tags?: string[] }

export interface Quiz {
  slug: string;
  title: string;
  subtitle: string;
  estTimeMin: number;
  scoring: ScoringType;
  questions: Question[];
  resultBuckets: ResultBucket[];
}

export type Answer = string | string[] | number
export interface ScoreResult { bucketId: string; tagTallies?: Record<string, number> }
