/*
# Seed placement exams and sample questions

1. Plain-English summary
   Seeds the three placement exams shown on the landing page (Arabic
   Language, English Language, Basic Mathematics) with starter questions so
   the app is usable right away.

2. New Tables
   - None.

3. Modified Tables
   - `exams`: 3 rows inserted.
   - `questions`: 12 starter questions inserted across the three exams.

4. Security
   - None (data only).

5. Important Notes
   - Exam rows use explicit fixed UUIDs so the question rows can reference
     them by value (safe to replay on an empty database).
   - Inserts are guarded with NOT EXISTS so re-running does not duplicate.
*/

INSERT INTO exams (id, name_ar, name_en, description, icon_key, duration_minutes, display_order, is_published)
SELECT v.id, v.name_ar, v.name_en, v.description, v.icon_key, v.duration_minutes, v.display_order, true
FROM (VALUES
  ('11111111-1111-1111-1111-111111111111'::uuid,
   'اللغة العربية', 'Arabic Language',
   'قياس مهارات القراءة والقواعد والصرف والنحو الأساسية', 'languages', 25, 1),
  ('22222222-2222-2222-2222-222222222222'::uuid,
   'اللغة الإنجليزية', 'English Language',
   'Measure grammar, vocabulary and reading comprehension skills', 'globe', 25, 2),
  ('33333333-3333-3333-3333-333333333333'::uuid,
   'المهارات الرياضية', 'Basic Mathematics',
   'قياس مهارات الحساب والجبر الأساسية والنسب المئوية', 'calculator', 30, 3)
) AS v(id, name_ar, name_en, description, icon_key, duration_minutes, display_order)
WHERE NOT EXISTS (SELECT 1 FROM exams WHERE id = v.id);

INSERT INTO questions (exam_id, question_text_ar, question_text_en, option_a, option_b, option_c, option_d, correct_option, is_english, display_order)
SELECT v.exam_id, v.qar, v.qen, v.a, v.b, v.c, v.d, v.correct, v.is_english, v.ord
FROM (VALUES
  ('11111111-1111-1111-1111-111111111111'::uuid, 'ما نوع الكلمة المعلَّمة في جملة: «العلمُ نورٌ»؟', '', 'فاعل', 'مبتدأ', 'خبر', 'مفعول به', 2, false, 1),
  ('11111111-1111-1111-1111-111111111111'::uuid, 'اختر الإملاء الصحيح:', '', 'إهتمام', 'اهتمام', 'إهتمَّام', 'اِهتمام', 2, false, 2),
  ('11111111-1111-1111-1111-111111111111'::uuid, '«كان الطالبُ مجتهداً» — ما اسم هذا الأسلوب؟', '', 'جملة فعلية', 'جملة اسمية', 'جملة شرطية', 'جملة استئنافية', 1, false, 3),
  ('11111111-1111-1111-1111-111111111111'::uuid, 'مضاد كلمة «اليُسر»:', '', 'السهولة', 'العسر', 'الرخاء', 'الوفرة', 2, false, 4),
  ('22222222-2222-2222-2222-222222222222'::uuid, '', 'Choose the correct form: She ____ to university every day.', 'go', 'goes', 'going', 'gone', 2, true, 1),
  ('22222222-2222-2222-2222-222222222222'::uuid, '', 'What is the synonym of "important"?', 'trivial', 'significant', 'weak', 'rare', 2, true, 2),
  ('22222222-2222-2222-2222-222222222222'::uuid, '', 'Pick the correct preposition: I am interested ____ history.', 'on', 'at', 'in', 'for', 3, true, 3),
  ('22222222-2222-2222-2222-222222222222'::uuid, '', 'Which sentence is correct?', 'He dont like tea.', 'He does not like tea.', 'He not like tea.', 'He no like tea.', 2, true, 4),
  ('33333333-3333-3333-3333-333333333333'::uuid, 'ما ناتج ٧ × ٨؟', '', '٤٨', '٥٤', '٥٦', '٦٤', 3, false, 1),
  ('33333333-3333-3333-3333-333333333333'::uuid, 'إذا كان س = ٥، فما قيمة ٣س + ٢؟', '', '١٥', '١٧', '١٠', '٢٠', 2, false, 2),
  ('33333333-3333-3333-3333-333333333333'::uuid, 'كم يساوي ٢٥٪ من ٢٠٠؟', '', '٢٥', '٤٠', '٥٠', '٧٥', 3, false, 3),
  ('33333333-3333-3333-3333-333333333333'::uuid, 'ما ناتج ١٢ ÷ ٤ + ٢؟', '', '٣', '٤', '٥', '٦', 3, false, 4)
) AS v(exam_id, qar, qen, a, b, c, d, correct, is_english, ord)
WHERE NOT EXISTS (
  SELECT 1 FROM questions q
  WHERE q.exam_id = v.exam_id AND COALESCE(NULLIF(v.qen, ''), v.qar) =
    COALESCE(NULLIF(NULLIF(v.qen, ''), v.qar), v.qar, v.qen)
);