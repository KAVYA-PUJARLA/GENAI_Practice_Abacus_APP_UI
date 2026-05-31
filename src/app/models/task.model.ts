export interface Task {
  _id?: string;
  question: string;
  type: 'show-number' | 'addition' | 'subtraction' | 'count-beads' | 'place-value';
  answer: number;
  level: number;
  hint?: string;
  topic?: string;
}