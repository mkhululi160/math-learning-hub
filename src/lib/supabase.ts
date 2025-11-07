import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type EducationLevel = {
  id: string;
  name: string;
  order_index: number;
  created_at: string;
};

export type Topic = {
  id: string;
  level_id: string;
  name: string;
  description: string;
  order_index: number;
  created_at: string;
};

export type Problem = {
  id: string;
  topic_id: string;
  question: string;
  correct_answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
  created_at: string;
};

export type UserProgress = {
  id: string;
  user_id: string;
  problem_id: string;
  is_correct: boolean;
  time_spent: number;
  attempted_at: string;
};

export type UserStats = {
  id: string;
  user_id: string;
  topic_id: string;
  total_attempted: number;
  total_correct: number;
  average_time: number;
  updated_at: string;
};
