const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

app.get('/about', (req, res) => {
  res.sendFile('public/about.html', { root: __dirname });
});

app.get('/weather', (req, res) => {
  res.sendFile('public/weather.html', { root: __dirname });
});

app.get('/api/searches', async (req, res) => {
  const { data, error } = await supabase
    .from('weather_searches')
    .select()
    .order('created_at', { ascending: false });

  if (error) {
    res.status(500).json({
      message: 'Could not retrieve saved searches',
      error: error,
    });
  } else {
    res.json(data);
  }
});

app.post('/api/searches', async (req, res) => {
  const city = req.body.city;
  const latitude = req.body.latitude;
  const longitude = req.body.longitude;
  const temperature = req.body.temperature;
  const windspeed = req.body.windspeed;
  const weathercode = req.body.weathercode;

  if (!city || latitude === undefined || longitude === undefined) {
    res.status(400).json({
      message: 'City, latitude, and longitude are required',
    });
    return;
  }

  const { data, error } = await supabase
    .from('weather_searches')
    .insert({
      city: city,
      latitude: latitude,
      longitude: longitude,
      temperature: temperature,
      windspeed: windspeed,
      weathercode: weathercode,
    })
    .select();

  if (error) {
    res.status(500).json({
      message: 'Could not save weather search',
      error: error,
    });
  } else {
    res.json(data);
  }
});

app.get('/api/weather', async (req, res) => {
  const latitude = req.query.latitude;
  const longitude = req.query.longitude;

  if (!latitude || !longitude) {
    res.status(400).json({
      message: 'Latitude and longitude are required',
    });
    return;
  }

  const weatherUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=' +
    latitude +
    '&longitude=' +
    longitude +
    '&current_weather=true&hourly=temperature_2m,precipitation_probability,windspeed_10m';

  try {
    const response = await fetch(weatherUrl);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({
      message: 'Could not retrieve weather data',
      error: error,
    });
  }
});

app.listen(port, () => {
  console.log('App is available on port: ' + port);
});
