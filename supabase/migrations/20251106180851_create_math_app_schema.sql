/*
  # Math Learning App Schema

  ## Overview
  This migration creates the complete database schema for a comprehensive math learning application
  supporting primary, high school, varsity, and college level mathematics.

  ## New Tables

  ### 1. `education_levels`
  Stores the different education levels available in the app
  - `id` (uuid, primary key)
  - `name` (text) - e.g., "Primary", "High School", "Varsity", "College"
  - `order_index` (integer) - for sorting levels
  - `created_at` (timestamptz)

  ### 2. `topics`
  Math topics/categories for each education level
  - `id` (uuid, primary key)
  - `level_id` (uuid, foreign key to education_levels)
  - `name` (text) - e.g., "Addition", "Algebra", "Calculus"
  - `description` (text)
  - `order_index` (integer)
  - `created_at` (timestamptz)

  ### 3. `problems`
  Individual math problems
  - `id` (uuid, primary key)
  - `topic_id` (uuid, foreign key to topics)
  - `question` (text) - the problem text
  - `correct_answer` (text) - the correct answer
  - `difficulty` (text) - 'easy', 'medium', 'hard'
  - `explanation` (text) - how to solve it
  - `created_at` (timestamptz)

  ### 4. `user_progress`
  Tracks individual user progress on problems
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `problem_id` (uuid, foreign key to problems)
  - `is_correct` (boolean)
  - `time_spent` (integer) - seconds spent on problem
  - `attempted_at` (timestamptz)

  ### 5. `user_stats`
  Aggregate statistics per user per topic
  - `id` (uuid, primary key)
  - `user_id` (uuid, references auth.users)
  - `topic_id` (uuid, foreign key to topics)
  - `total_attempted` (integer)
  - `total_correct` (integer)
  - `average_time` (integer)
  - `updated_at` (timestamptz)

  ## Security
  - Enable RLS on all tables
  - Public read access for education_levels, topics, and problems (learning content)
  - Authenticated users can read/write their own progress and stats only
  - Users cannot modify problem data

  ## Notes
  1. The schema supports unlimited problems per topic
  2. Progress tracking enables personalized learning paths
  3. Statistics help users identify strengths and weaknesses
*/

CREATE TABLE IF NOT EXISTS education_levels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  order_index integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS topics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  level_id uuid NOT NULL REFERENCES education_levels(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text DEFAULT '',
  order_index integer NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS problems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  question text NOT NULL,
  correct_answer text NOT NULL,
  difficulty text NOT NULL DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  explanation text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  problem_id uuid NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
  is_correct boolean NOT NULL,
  time_spent integer DEFAULT 0,
  attempted_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_stats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  topic_id uuid NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  total_attempted integer DEFAULT 0,
  total_correct integer DEFAULT 0,
  average_time integer DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, topic_id)
);

ALTER TABLE education_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE problems ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_stats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view education levels"
  ON education_levels FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view topics"
  ON topics FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view problems"
  ON problems FOR SELECT
  USING (true);

CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own stats"
  ON user_stats FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own stats"
  ON user_stats FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own stats"
  ON user_stats FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

INSERT INTO education_levels (name, order_index) VALUES
  ('Primary', 1),
  ('High School', 2),
  ('Varsity', 3),
  ('College', 4);
