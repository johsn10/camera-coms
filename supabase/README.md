# Supabase Setup Guide

This directory contains the database schema and configuration for the Camera Coms project.

## Initial Setup

### 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in and click "New Project"
3. Fill in project details:
   - **Name:** `camera-coms`
   - **Database Password:** (save securely)
   - **Region:** Choose closest to your location
4. Wait for project creation (~2 minutes)

### 2. Get API Credentials

1. Go to **Project Settings → API**
2. Copy the following values:
   - **Project URL** (API URL)
   - **anon/public** key

### 3. Configure Environment Variables

1. Open `web/.env.local`
2. Replace the placeholder values:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

### 4. Run Database Migration

#### Option A: Supabase Dashboard (Recommended for first-time setup)

1. Go to **SQL Editor** in your Supabase dashboard
2. Click "New Query"
3. Copy the contents of `migrations/20250102000000_initial_schema.sql`
4. Paste into the SQL editor
5. Click "Run" to execute

#### Option B: Supabase CLI

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

## Database Schema

### Tables

#### `devices`
Stores information about each Pico W device.

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `name` | TEXT | Device name/identifier |
| `last_seen` | TIMESTAMP | Last time device sent a message |

#### `messages`
Stores all messages sent from devices.

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Primary key (auto-generated) |
| `device_id` | UUID | Foreign key to devices table |
| `content` | TEXT | Message content |
| `type` | TEXT | Message type (e.g., "shorthand", "urgent") |
| `is_urgent` | BOOLEAN | Whether message is urgent |
| `created_at` | TIMESTAMP | When message was created |

### Row Level Security (RLS)

- **Anonymous users** (Pico devices):
  - Can INSERT and UPDATE devices
  - Can INSERT messages
  - Can READ devices and messages

- **Authenticated users** (future dashboard auth):
  - Can READ devices and messages

### Triggers

- **update_device_last_seen**: Automatically updates the `last_seen` timestamp in the devices table whenever a new message is inserted.

## Testing the Connection

After setup, you can test the connection from your React app:

```typescript
import { supabase } from './lib/supabase';

// Test query
const { data, error } = await supabase
  .from('devices')
  .select('*');

if (error) {
  console.error('Error:', error);
} else {
  console.log('Connected successfully!', data);
}
```

## Realtime Subscriptions

To listen for new messages in real-time:

```typescript
const channel = supabase
  .channel('messages')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages'
    },
    (payload) => {
      console.log('New message:', payload.new);
    }
  )
  .subscribe();
```

## Security Notes

- The `anon` key is safe to use in client-side code (Pico devices and React app)
- RLS policies control what data can be accessed
- For production, consider adding authentication for the dashboard
- Never commit `.env.local` to version control (already in `.gitignore`)
