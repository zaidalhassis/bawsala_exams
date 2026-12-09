/*
# Placement-exam platform tables (single-tenant, no auth)

1. Plain-English summary
   This migration creates the data backbone for the Mutah University placement
   exams app: exams, their questions, and saved exam attempts.

2. New Tables
   - `exams`: one row per placement exam (Arabic/English name, description,
     icon key, duration in minutes, display order, published flag).
   - `questions`: multiple-choice questions. Each question belongs to one exam
     (on_exam_id), has Arabic and/or English text, four options, the index of
     the correct option (1..4), and a display order. English questions render
     left-to-right inside the exam.
   - `exam_attempts`: a saved result per finished exam run (which exam, the
     score, number of questions, the chosen answers as JSON, time taken).

3. Modified Tables
   - None.

4. Security
   - Row Level Security is enabled on all three tables.
   - This app has no sign-in, so all policies target `anon, authenticated`
     and allow full CRUD. Question data is intentionally public/editable by
     the site administrators who use the "إدارة الأسئلة" screen.
   - SELECT/INSERT/UPDATE/DELETE grants are given to `anon, authenticated`
     (all columns) and to `service_role` for server-side tooling.

5. Important Notes
   - `correct_option` is 1..4 and enforced by a check constraint.
   - The `is_english` flag controls RTL/LTR rendering per question.
   - Deletes cascade: removing an exam removes its questions and attempts.
*/

CREATE TABLE IF NOT EXISTS exams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ar text NOT NULL,
  name_en text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  icon_key text NOT NULL DEFAULT 'book',
  duration_minutes integer NOT NULL DEFAULT 30,
  display_order integer NOT NULL DEFAULT 0,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id uuid NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  question_text_ar text NOT NULL DEFAULT '',
  question_text_en text NOT NULL DEFAULT '',
  option_a text NOT NULL DEFAULT '',
  option_b text NOT NULL DEFAULT '',
  option_c text NOT NULL DEFAULT '',
  option_d text NOT NULL DEFAULT '',
  correct_option smallint NOT NULL CHECK (correct_option BETWEEN 1 AND 4),
  is_english boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS exam_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  exam_id uuid NOT NULL REFERENCES exams(id) ON DELETE CASCADE,
  score integer NOT NULL DEFAULT 0,
  total_questions integer NOT NULL DEFAULT 0,
  answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  time_spent_seconds integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_questions_exam_id ON questions(exam_id);
CREATE INDEX IF NOT EXISTS idx_exam_attempts_exam_id ON exam_attempts(exam_id);

ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE exam_attempts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON exams TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON questions TO anon, authenticated;
GRANT SELECT, INSERT ON exam_attempts TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON exams TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON questions TO service_role;
GRANT SELECT, INSERT ON exam_attempts TO service_role;

DROP POLICY IF EXISTS "exams_select" ON exams;
CREATE POLICY "exams_select" ON exams FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "exams_insert" ON exams;
CREATE POLICY "exams_insert" ON exams FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "exams_update" ON exams;
CREATE POLICY "exams_update" ON exams FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "exams_delete" ON exams;
CREATE POLICY "exams_delete" ON exams FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "questions_select" ON questions;
CREATE POLICY "questions_select" ON questions FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "questions_insert" ON questions;
CREATE POLICY "questions_insert" ON questions FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "questions_update" ON questions;
CREATE POLICY "questions_update" ON questions FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "questions_delete" ON questions;
CREATE POLICY "questions_delete" ON questions FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "attempts_select" ON exam_attempts;
CREATE POLICY "attempts_select" ON exam_attempts FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "attempts_insert" ON exam_attempts;
CREATE POLICY "attempts_insert" ON exam_attempts FOR INSERT
TO anon, authenticated WITH CHECK (true);