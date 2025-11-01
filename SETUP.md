# Camera Coms Setup Guide

This guide will walk you through setting up the Camera Coms project with Supabase integration.

## Prerequisites

- Node.js (v18 or higher)
- npm
- A Supabase account (free tier is fine)

## Step 1: Install Dependencies

```bash
cd web
npm install
```

## Step 2: Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click **"New Project"**
4. Fill in the project details:
   - **Name:** `camera-coms` (or your preference)
   - **Database Password:** Choose a strong password and save it securely
   - **Region:** Select the region closest to you
5. Click **"Create new project"**
6. Wait for the project to be created (~2 minutes)

## Step 3: Get API Credentials

1. In your Supabase dashboard, go to **Project Settings** (gear icon in sidebar)
2. Click on **API** in the left menu
3. You'll need two values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

## Step 4: Configure Environment Variables

1. Open `web/.env.local` in your text editor
2. Replace the placeholder values with your actual Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Important:** The `.env.local` file is already in `.gitignore`, so your credentials won't be committed to version control.

## Step 5: Create Database Schema

### Option A: Using Supabase Dashboard (Recommended)

1. In your Supabase dashboard, click on **SQL Editor** in the left sidebar
2. Click **"New Query"**
3. Open the file `supabase/migrations/20250102000000_initial_schema.sql` in your editor
4. Copy the entire contents
5. Paste into the SQL editor in Supabase
6. Click **"Run"** to execute the migration

You should see a success message. The schema includes:
- `devices` table
- `messages` table
- Row Level Security (RLS) policies
- Indexes for performance
- Automatic trigger to update device `last_seen` timestamp

### Option B: Using Supabase CLI

```bash
# Install Supabase CLI globally
npm install -g supabase

# Login to Supabase
supabase login

# Link your project (get your project ref from dashboard URL)
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

## Step 6: Verify Setup

### Start the Development Server

```bash
cd web
npm run dev
```

The app should start at `http://localhost:5173`

### Test Supabase Connection

1. Open your browser to `http://localhost:5173`
2. Open the browser console (F12 or Cmd+Option+I)
3. Type the following command and press Enter:

```javascript
testSupabase()
```

You should see output like:
```
Testing Supabase connection...
1. Testing connection...
✓ Connected successfully!
...
✅ All tests passed! Supabase is configured correctly.
```

If you see any errors, check:
- Your `.env.local` file has the correct credentials
- You ran the database migration successfully
- Your Supabase project is active

## Step 7: Verify Real-time Updates

1. With the app running, keep it open in your browser
2. Go to your Supabase dashboard
3. Click on **Table Editor** in the left sidebar
4. Select the **messages** table
5. Click **"Insert row"** and fill in:
   - `device_id`: Select from existing devices or create a new device first
   - `content`: "Test message from dashboard"
   - `type`: "test"
   - `is_urgent`: false
6. Click **"Save"**

The new message should appear immediately in your React app without refreshing!

## Project Structure

```
camera-coms/
├── web/                              # React frontend
│   ├── src/
│   │   ├── lib/
│   │   │   ├── supabase.ts          # Supabase client instance
│   │   │   └── database.types.ts    # TypeScript types for DB schema
│   │   ├── hooks/
│   │   │   └── useMessages.ts       # React hook for messages + realtime
│   │   ├── utils/
│   │   │   └── testSupabase.ts      # Connection test utility
│   │   ├── App.tsx                  # Main dashboard component
│   │   └── main.tsx                 # App entry point
│   ├── .env.local                   # Your Supabase credentials (gitignored)
│   ├── .env.example                 # Template for env vars
│   └── package.json
│
├── supabase/
│   ├── migrations/
│   │   └── 20250102000000_initial_schema.sql  # Database schema
│   └── README.md                    # Supabase-specific docs
│
└── docs/
    └── plans/
        └── architecture.md          # System architecture plan
```

## Key Files

- **[web/src/lib/supabase.ts](web/src/lib/supabase.ts)** - Supabase client configuration
- **[web/src/lib/database.types.ts](web/src/lib/database.types.ts)** - TypeScript types for database schema
- **[web/src/hooks/useMessages.ts](web/src/hooks/useMessages.ts)** - React hook for fetching and subscribing to messages
- **[web/src/App.tsx](web/src/App.tsx)** - Main dashboard UI
- **[supabase/migrations/20250102000000_initial_schema.sql](supabase/migrations/20250102000000_initial_schema.sql)** - Database schema and RLS policies

## Database Schema

### `devices` Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key (auto-generated) |
| name | TEXT | Device name/identifier |
| last_seen | TIMESTAMP | Last activity timestamp |

### `messages` Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key (auto-generated) |
| device_id | UUID | Foreign key to devices |
| content | TEXT | Message content |
| type | TEXT | Message type (e.g., "shorthand", "urgent") |
| is_urgent | BOOLEAN | Urgent flag for alerts |
| created_at | TIMESTAMP | Message creation time |

## Features Implemented

✅ Supabase client configuration with TypeScript types
✅ Real-time message subscriptions
✅ Dashboard UI with message display
✅ Urgent message highlighting with pulse animation
✅ Error handling and loading states
✅ Row Level Security (RLS) policies
✅ Automatic device `last_seen` updates via trigger
✅ Test utility for verifying connection

## Next Steps

Now that Supabase is connected to your React app, you can:

1. **Phase 0 (Proof of Concept):**
   - Test sending messages from the Supabase dashboard
   - Verify real-time updates work correctly

2. **Phase 1 (Pico W Integration):**
   - Set up Raspberry Pi Pico W device
   - Write MicroPython code to send HTTP POST requests to Supabase
   - Test end-to-end message flow: Pico → Supabase → React Dashboard

3. **Future Enhancements:**
   - Add authentication for dashboard
   - Implement message history filtering
   - Add device status indicators
   - Create preset message buttons
   - Add sound alerts for urgent messages

## Troubleshooting

### "Missing Supabase environment variables"
- Check that `web/.env.local` exists and has the correct variable names
- Restart the dev server after changing `.env.local`

### Messages not appearing in real-time
- Check browser console for errors
- Verify RLS policies are enabled (run the migration again if needed)
- Check Supabase dashboard → Database → Replication to ensure realtime is enabled

### Can't connect to Supabase
- Verify your credentials in `.env.local` are correct
- Check that your Supabase project is active (not paused)
- Try accessing the Supabase URL directly in a browser

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Realtime Guide](https://supabase.com/docs/guides/realtime)
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
