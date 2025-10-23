/*
  # Add First Report Upload Tracking
  
  1. Changes to profiles table
    - Add `has_uploaded_report` boolean column to track first-time report upload
    - Defaults to false for new users
  
  2. Purpose
    - Enables conditional rendering: show homepage for new users, dashboard for returning users
    - Persists user state across sessions
  
  3. Implementation Notes
    - This flag is set to true when user uploads their first report
    - Used to determine which page to show after login
*/

-- Add has_uploaded_report flag to profiles table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'has_uploaded_report'
  ) THEN
    ALTER TABLE profiles ADD COLUMN has_uploaded_report boolean DEFAULT false;
  END IF;
END $$;

-- Update existing users who have reports
UPDATE profiles
SET has_uploaded_report = true
WHERE id IN (
  SELECT DISTINCT user_id FROM reports WHERE analysis_status = 'completed'
);
