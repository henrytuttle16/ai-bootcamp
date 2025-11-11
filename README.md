# Todo App with Supabase

A simple, secure todo list application with user authentication powered by Supabase.

## Local Development

1. **Create a config file**:
   ```bash
   cp config.example.js config.js
   ```

2. **Add your Supabase credentials** to `config.js`:
   - Get these from Supabase Dashboard → Settings → API
   - Replace `url` and `anonKey` with your values

3. **Open the app**:
   ```bash
   open index.html
   ```

## Deploying to Vercel

### Step 1: Set Environment Variables

In your Vercel project dashboard:

1. Go to **Settings → Environment Variables**
2. Add the following variables:

   - **Variable name**: `SUPABASE_URL`
     - **Value**: Your Supabase project URL (e.g., `https://xxxxx.supabase.co`)

   - **Variable name**: `SUPABASE_ANON_KEY`
     - **Value**: Your Supabase anon/public key

3. Make sure to select all environments (Production, Preview, Development)

### Step 2: Deploy

Push to your connected Git repository, or use the Vercel CLI:

```bash
vercel --prod
```

Vercel will:
1. Run `npm install` (no dependencies needed, but required for build script)
2. Run `npm run build` (injects environment variables into HTML)
3. Serve the built `public/index.html`

### How It Works

- **Local development**: `index.html` loads credentials from `config.js` (gitignored)
- **Production**: Build script (`build.js`) injects environment variables into placeholders
- **Security**: Your credentials are never committed to Git

## Project Structure

```
├── index.html          # Main app (source file with placeholders)
├── config.js           # Local credentials (gitignored, create from example)
├── config.example.js   # Template for local config
├── build.js            # Build script that injects env vars
├── package.json        # NPM scripts
├── vercel.json         # Vercel configuration
└── public/             # Build output (gitignored, created by build.js)
    └── index.html      # Production-ready HTML with injected credentials
```

## Security Notes

- The Supabase anon key is **designed to be public** - Row Level Security (RLS) protects your data
- Never commit `config.js` to Git
- Use environment variables in Vercel to keep credentials out of your repository
- RLS policies ensure users can only access their own tasks

## Supabase Setup

You'll need to create the `tasks` table and RLS policies in your Supabase project. See `CLAUDE.md` for database schema details.
