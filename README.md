# Campus Weather Awareness

## Description

Campus Weather Awareness helps students check the weather before going to class or spending time outside. Users can view the current temperature, wind speed, and a short temperature forecast.

## Target Browsers

- Google Chrome
- Microsoft Edge
- Firefox
- Safari

# Developer Manual

Run:

npm install

Create a `.env` file:

SUPABASE_URL=https://cxmdlrztyvopbpaooxpl.supabase.co
SUPABASE_KEY=sb_publishable_WtNcUkgbh_do6rTuhP-Bpg_pAOfsk8N

npm start

Open:

http://localhost:3000

Create a table named `weather_searches` with these columns:

- id
- city
- latitude
- longitude
- temperature
- windspeed
- weathercode
- created_at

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

