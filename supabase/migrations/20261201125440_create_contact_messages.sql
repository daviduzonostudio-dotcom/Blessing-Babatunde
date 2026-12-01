/*
# Create contact_messages table

1. Purpose
- Stores messages submitted through the website contact form so the studio
  never loses an inquiry, even without an email service configured.

2. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's name
  - `email` (text, not null) — sender's email address
  - `subject` (text, not null) — message subject line
  - `message` (text, not null) — message body
  - `created_at` (timestamptz, default now) — when the message was submitted

3. Security
- RLS enabled on `contact_messages`.
- Grant INSERT to `anon` + `authenticated` so visitors (no sign-in) can submit.
- Grant SELECT to `service_role` only — messages are private to the studio;
  the public cannot read them back.
- Insert policy: anon + authenticated may insert rows where name, email,
  subject and message are all present and within sane length limits.

4. Notes
- Single-tenant site, no sign-in. There is intentionally no public SELECT,
  UPDATE or DELETE policy: visitors can only submit, never read or modify.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;
GRANT SELECT ON contact_messages TO service_role;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;

CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) <= 120
  AND length(email) <= 254
  AND length(subject) <= 200
  AND length(message) <= 5000
);
