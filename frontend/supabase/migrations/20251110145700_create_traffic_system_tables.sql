/*
  # Smart Traffic Signal Control System Schema

  1. New Tables
    - `user_profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text)
      - `full_name` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `traffic_sessions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `session_name` (text)
      - `created_at` (timestamp)
      - `is_active` (boolean)
    
    - `lane_predictions`
      - `id` (uuid, primary key)
      - `session_id` (uuid, references traffic_sessions)
      - `lane` (text) - A, B, C, or D
      - `duration` (integer) - seconds for green signal
      - `image_url` (text, optional)
      - `prediction_data` (jsonb, optional)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users to manage their own data
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Create traffic_sessions table
CREATE TABLE IF NOT EXISTS traffic_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES user_profiles(id) ON DELETE CASCADE NOT NULL,
  session_name text DEFAULT 'Traffic Session',
  created_at timestamptz DEFAULT now(),
  is_active boolean DEFAULT true
);

ALTER TABLE traffic_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own sessions"
  ON traffic_sessions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own sessions"
  ON traffic_sessions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own sessions"
  ON traffic_sessions FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own sessions"
  ON traffic_sessions FOR DELETE
  TO authenticated
  USING (user_id = auth.uid());

-- Create lane_predictions table
CREATE TABLE IF NOT EXISTS lane_predictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid REFERENCES traffic_sessions(id) ON DELETE CASCADE NOT NULL,
  lane text NOT NULL CHECK (lane IN ('A', 'B', 'C', 'D')),
  duration integer NOT NULL CHECK (duration > 0),
  image_url text,
  prediction_data jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE lane_predictions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view predictions from own sessions"
  ON lane_predictions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM traffic_sessions
      WHERE traffic_sessions.id = lane_predictions.session_id
      AND traffic_sessions.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert predictions to own sessions"
  ON lane_predictions FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM traffic_sessions
      WHERE traffic_sessions.id = lane_predictions.session_id
      AND traffic_sessions.user_id = auth.uid()
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_traffic_sessions_user_id ON traffic_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_lane_predictions_session_id ON lane_predictions(session_id);
CREATE INDEX IF NOT EXISTS idx_lane_predictions_created_at ON lane_predictions(created_at DESC);