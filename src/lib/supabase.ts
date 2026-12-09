import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Exam = {
  id: string;
  name_ar: string;
  name_en: string;
  description: string;
  icon_key: string;
  duration_minutes: number;
  display_order: number;
  is_published: boolean;
};

export type Question = {
  id: string;
  exam_id: string;
  question_text_ar: string;
  question_text_en: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: number;
  is_english: boolean;
  display_order: number;
  explanation: string;
};

export type QuestionDraft = Omit<Question, 'id' | 'exam_id'>;
