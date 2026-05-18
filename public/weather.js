let weatherChart;
let map;
let marker;

function getWeatherSuggestion(temperature, windspeed) {
  if (temperature >= 30) {
    return 'It is very hot. Bring water and avoid staying outside too long.';
  } else if (temperature <= 5) {
    return 'It is cold. Wear warm clothes before going outside.';
  } else if (windspeed >= 30) {
    return 'It is windy. Be careful walking around campus.';
  } else {
    return 'Weather conditions look reasonable for normal campus activities.';
  }
}

function setupMap(latitude, longitude, city) {
  if (!map) {
    map = L.map('map').setView([latitude, longitude], 12);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
    }).addTo(map);
  } else {
    map.setView([latitude, longitude], 12);
  }

  if (marker) {
    marker.remove();
  }

  marker = L.marker([latitude, longitude]).addTo(map);
  marker.bindPopup(city).openPopup();
}

async function lookupWeather() {
  const selected = document.getElementById('locationSelect').value;
  const parts = selected.split(',');

  const city = parts[0];
  const latitude = parts[1];
  const longitude = parts[2];

  const response = await fetch(
    '/api/weather?latitude=' + latitude + '&longitude=' + longitude
  );
  const data = await response.json();

  const current = data.current_weather;

  document.getElementById('weatherResult').style.display = 'block';
  document.getElementById('cityName').innerHTML = city;
  document.getElementById('temperature').innerHTML =
    'Temperature: ' + current.temperature + ' °C';
  document.getElementById('windSpeed').innerHTML =
    'Wind Speed: ' + current.windspeed + ' km/h';
  document.getElementById('weatherCode').innerHTML =
    'Weather Code: ' + current.weathercode;
  document.getElementById('activitySuggestion').innerHTML =
    getWeatherSuggestion(current.temperature, current.windspeed);

  setupMap(latitude, longitude, city);
  drawWeatherChart(data);

  await fetch('/api/searches', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      city: city,
      latitude: latitude,
      longitude: longitude,
      temperature: current.temperature,
      windspeed: current.windspeed,
      weathercode: current.weathercode,
    }),
  });
}

function drawWeatherChart(data) {
  const times = data.hourly.time.slice(0, 12);
  const temps = data.hourly.temperature_2m.slice(0, 12);

  const labels = [];

  for (let i = 0; i < times.length; i++) {
    const date = new Date(times[i]);
    labels.push(date.toLocaleTimeString());
  }

  const ctx = document.getElementById('weatherChart');

  if (weatherChart) {
    weatherChart.destroy();
  }

  weatherChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Hourly Temperature',
          data: temps,
        },
      ],
    },
  });
}

window.onload = function () {
  lookupWeather();
};
