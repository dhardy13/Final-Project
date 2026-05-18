# Developer Manual

## Install

Run:

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
SUPABASE_URL=https://cxmdlrztyvopbpaooxpl.supabase.co
SUPABASE_KEY=sb_publishable_WtNcUkgbh_do6rTuhP-Bpg_pAOfsk8N
```

## Run the Project

```bash
npm start
```

Open:

http://localhost:3000

## Database Table

Create a table named `weather_searches` with these columns:

- id
- city
- latitude
- longitude
- temperature
- windspeed
- weathercode
- created_at

## API Routes

### GET /api/searches
Returns saved searches from Supabase.

### POST /api/searches
Saves a new weather search.

### GET /api/weather
Gets weather data from Open-Meteo.

## Known Issues

- The project uses a fixed list of cities.
- Weather codes are shown as numbers.

## Future Improvements

- Allow users to search for any city.
- Display weather descriptions instead of numeric codes.
