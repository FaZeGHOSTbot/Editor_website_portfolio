/*
  # Create project_inquiries table

  1. New Tables
    - `project_inquiries`
      - `id` (uuid, primary key)
      - `name` (text, required)
      - `email` (text, required)
      - `company` (text)
      - `project_details` (text, required)
      - `budget_range` (text)
      - `timeline` (text)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `project_inquiries` table
    - Add policy allowing anyone to create inquiries (public submissions)
*/

CREATE TABLE IF NOT EXISTS project_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  project_details text NOT NULL,
  budget_range text,
  timeline text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE project_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create project inquiries"
  ON project_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
