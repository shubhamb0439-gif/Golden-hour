/*
  # Golden Hour Medical Emergency App Database Schema

  ## Overview
  This migration creates the complete database schema for the Golden Hour medical emergency application,
  including user management, health reports, vital metrics, AI recommendations, and emergency contacts.

  ## New Tables

  1. **profiles**
     - `id` (uuid, primary key, references auth.users)
     - `email` (text)
     - `full_name` (text)
     - `phone` (text)
     - `emergency_contact_name` (text)
     - `emergency_contact_phone` (text)
     - `blood_group` (text)
     - `date_of_birth` (date)
     - `gender` (text)
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  2. **reports**
     - `id` (uuid, primary key)
     - `user_id` (uuid, references profiles)
     - `file_name` (text)
     - `file_url` (text)
     - `upload_date` (timestamptz)
     - `analysis_status` (text: pending, processing, completed, failed)
     - `ai_summary` (text)
     - `health_score` (integer, 0-100)
     - `risk_level` (text: low, moderate, high, critical)

  3. **vitals**
     - `id` (uuid, primary key)
     - `user_id` (uuid, references profiles)
     - `report_id` (uuid, references reports, nullable)
     - `recorded_date` (timestamptz)
     - `blood_pressure_systolic` (integer)
     - `blood_pressure_diastolic` (integer)
     - `blood_sugar` (decimal)
     - `cholesterol_total` (decimal)
     - `cholesterol_ldl` (decimal)
     - `cholesterol_hdl` (decimal)
     - `triglycerides` (decimal)
     - `heart_rate` (integer)
     - `weight` (decimal)
     - `bmi` (decimal)

  4. **recommendations**
     - `id` (uuid, primary key)
     - `user_id` (uuid, references profiles)
     - `report_id` (uuid, references reports, nullable)
     - `category` (text: diet, exercise, medication, lifestyle)
     - `title` (text)
     - `description` (text)
     - `priority` (text: low, medium, high)
     - `created_at` (timestamptz)
     - `is_read` (boolean)

  5. **lifestyle_tracking**
     - `id` (uuid, primary key)
     - `user_id` (uuid, references profiles)
     - `tracking_date` (date)
     - `meals_logged` (jsonb)
     - `exercise_minutes` (integer)
     - `sleep_hours` (decimal)
     - `water_intake_ml` (integer)
     - `medication_taken` (boolean)
     - `stress_level` (integer, 1-10)
     - `notes` (text)

  6. **emergency_events**
     - `id` (uuid, primary key)
     - `user_id` (uuid, references profiles)
     - `event_time` (timestamptz)
     - `location_lat` (decimal)
     - `location_lng` (decimal)
     - `symptoms` (text array)
     - `emergency_contact_notified` (boolean)
     - `hospital_contacted` (boolean)
     - `resolved` (boolean)

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Add policies for authenticated users to manage their own data
  - Add policies for users to read their own profile and health data
  - Restrict emergency events to user's own records
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text,
  full_name text,
  phone text,
  emergency_contact_name text,
  emergency_contact_phone text,
  blood_group text,
  date_of_birth date,
  gender text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_url text,
  upload_date timestamptz DEFAULT now(),
  analysis_status text DEFAULT 'pending',
  ai_summary text,
  health_score integer,
  risk_level text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports"
  ON reports FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own reports"
  ON reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own reports"
  ON reports FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reports"
  ON reports FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create vitals table
CREATE TABLE IF NOT EXISTS vitals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  report_id uuid REFERENCES reports(id) ON DELETE SET NULL,
  recorded_date timestamptz DEFAULT now(),
  blood_pressure_systolic integer,
  blood_pressure_diastolic integer,
  blood_sugar decimal,
  cholesterol_total decimal,
  cholesterol_ldl decimal,
  cholesterol_hdl decimal,
  triglycerides decimal,
  heart_rate integer,
  weight decimal,
  bmi decimal,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE vitals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own vitals"
  ON vitals FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own vitals"
  ON vitals FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own vitals"
  ON vitals FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own vitals"
  ON vitals FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create recommendations table
CREATE TABLE IF NOT EXISTS recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  report_id uuid REFERENCES reports(id) ON DELETE SET NULL,
  category text NOT NULL,
  title text NOT NULL,
  description text,
  priority text DEFAULT 'medium',
  created_at timestamptz DEFAULT now(),
  is_read boolean DEFAULT false
);

ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own recommendations"
  ON recommendations FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendations"
  ON recommendations FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recommendations"
  ON recommendations FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own recommendations"
  ON recommendations FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create lifestyle_tracking table
CREATE TABLE IF NOT EXISTS lifestyle_tracking (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  tracking_date date DEFAULT CURRENT_DATE,
  meals_logged jsonb DEFAULT '[]'::jsonb,
  exercise_minutes integer DEFAULT 0,
  sleep_hours decimal DEFAULT 0,
  water_intake_ml integer DEFAULT 0,
  medication_taken boolean DEFAULT false,
  stress_level integer,
  notes text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, tracking_date)
);

ALTER TABLE lifestyle_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own lifestyle data"
  ON lifestyle_tracking FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own lifestyle data"
  ON lifestyle_tracking FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own lifestyle data"
  ON lifestyle_tracking FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own lifestyle data"
  ON lifestyle_tracking FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create emergency_events table
CREATE TABLE IF NOT EXISTS emergency_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_time timestamptz DEFAULT now(),
  location_lat decimal,
  location_lng decimal,
  symptoms text[],
  emergency_contact_notified boolean DEFAULT false,
  hospital_contacted boolean DEFAULT false,
  resolved boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE emergency_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own emergency events"
  ON emergency_events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own emergency events"
  ON emergency_events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own emergency events"
  ON emergency_events FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_reports_user_id ON reports(user_id);
CREATE INDEX IF NOT EXISTS idx_vitals_user_id ON vitals(user_id);
CREATE INDEX IF NOT EXISTS idx_vitals_recorded_date ON vitals(recorded_date);
CREATE INDEX IF NOT EXISTS idx_recommendations_user_id ON recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_lifestyle_user_date ON lifestyle_tracking(user_id, tracking_date);
CREATE INDEX IF NOT EXISTS idx_emergency_user_id ON emergency_events(user_id);
