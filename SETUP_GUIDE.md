# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm 9+ installed

## Setup Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Get TMDb API Key
1. Visit https://www.themoviedb.org/
2. Create a free account
3. Go to Settings → API
4. Request API key (choose "Developer")
5. Copy your API key

### 3. Configure Environment
```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your API key
VITE_TMDB_API_KEY=your_actual_api_key_here
```

### 4. Run the Application
```bash
npm run dev
```

### 5. Open Browser
Navigate to: http://localhost:5173

## First Time Usage

1. **Browse Movies**: The home page shows popular movies
2. **Search**: Use the search bar to find specific movies
3. **Filter**: Use filters to narrow down by genre, year, or rating
4. **Sign Up**: Create an account to use the watchlist feature
5. **Login**: Log in with your credentials
6. **Watchlist**: Add movies to your watchlist
7. **Movie Details**: Click any movie to see detailed information

## Testing Login/Signup

Since this is a demo app with localStorage:

1. **Sign Up**: 
   - Go to /signup
   - Enter: Name, Email, Password
   - Click "Sign Up"
   - You'll be auto-logged in

2. **Login**:
   - Use the same email/password you signed up with
   - Or create multiple accounts to test

## Common Issues

### Movies Not Loading
- Check your API key in `.env`
- Make sure there are no spaces in the key
- Restart the dev server after changing `.env`

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

## File Structure Overview

```
movie-app/
├── src/
│   ├── lib/
│   │   ├── api/          # TMDb API integration
│   │   ├── components/   # Reusable Svelte components
│   │   └── stores/       # Svelte stores (state management)
│   └── routes/           # Pages (SvelteKit routing)
├── .env                  # Your API key (create this)
├── .env.example          # Template for .env
└── README.md             # Full documentation
```

## Demo Accounts

Since data is stored in localStorage, each browser will have its own data.
You can create as many accounts as you want for testing.

## Production Build

```bash
npm run build
npm run preview
```

## Need Help?

Check the full README.md for detailed documentation.
