-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create devices table
CREATE TABLE devices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  last_seen TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  device_id UUID NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  type TEXT NOT NULL,
  is_urgent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on messages for faster queries
CREATE INDEX messages_created_at_idx ON messages(created_at DESC);
CREATE INDEX messages_device_id_idx ON messages(device_id);
CREATE INDEX messages_is_urgent_idx ON messages(is_urgent);

-- Enable Row Level Security
ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies for devices table
-- Allow anonymous users to insert and update devices (for Pico devices)
CREATE POLICY "Allow anonymous insert devices"
  ON devices
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow anonymous update devices"
  ON devices
  FOR UPDATE
  TO anon
  USING (true);

-- Allow anyone to read devices
CREATE POLICY "Allow read devices"
  ON devices
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- RLS Policies for messages table
-- Allow anonymous users to insert messages (for Pico devices)
CREATE POLICY "Allow anonymous insert messages"
  ON messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anyone to read messages
CREATE POLICY "Allow read messages"
  ON messages
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create a function to update device last_seen timestamp
CREATE OR REPLACE FUNCTION update_device_last_seen()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE devices
  SET last_seen = NOW()
  WHERE id = NEW.device_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to update device last_seen on new message
CREATE TRIGGER update_device_last_seen_trigger
  AFTER INSERT ON messages
  FOR EACH ROW
  EXECUTE FUNCTION update_device_last_seen();
