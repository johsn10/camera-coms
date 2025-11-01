# Quick Start Guide

Get up and running with Camera Coms in 5 minutes!

## 1. Install Dependencies

```bash
cd web
npm install
```

## 2. Create Supabase Project

1. Visit [supabase.com](https://supabase.com) and create a new project
2. Copy your **Project URL** and **anon key** from Project Settings → API

## 3. Configure Environment

Edit `web/.env.local`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Set Up Database

1. Go to SQL Editor in Supabase dashboard
2. Copy contents of `supabase/migrations/20250102000000_initial_schema.sql`
3. Paste and run in SQL Editor

## 5. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` and you're ready!

## Test Connection

Open browser console and run:
```javascript
testSupabase()
```

You should see: `✅ All tests passed!`

## What's Next?

- See [SETUP.md](SETUP.md) for detailed documentation
- Check [docs/plans/architecture.md](docs/plans/architecture.md) for the full system design
- See [supabase/README.md](supabase/README.md) for database details

## Key Files

- **Supabase Client:** [web/src/lib/supabase.ts](web/src/lib/supabase.ts)
- **Main App:** [web/src/App.tsx](web/src/App.tsx)
- **Messages Hook:** [web/src/hooks/useMessages.ts](web/src/hooks/useMessages.ts)
- **Database Schema:** [supabase/migrations/20250102000000_initial_schema.sql](supabase/migrations/20250102000000_initial_schema.sql)
