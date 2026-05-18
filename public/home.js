let recentChart;

async function loadRecentSearches() {
  const response = await fetch('/api/searches');
  const data = await response.json();

  const table = document.getElementById('recentSearchesTable');

  const cityLabels = [];
  const temperatures = [];

  for (let i = 0; i < data.length && i < 5; i++) {
    const row = document.createElement('tr');

    const cityCell = document.createElement('td');
    const tempCell = document.createElement('td');
    const windCell = document.createElement('td');

    cityCell.innerHTML = data[i].city;
    tempCell.innerHTML = data[i].temperature + ' °C';
    windCell.innerHTML = data[i].windspeed + ' km/h';

    row.appendChild(cityCell);
    row.appendChild(tempCell);
    row.appendChild(windCell);

    table.appendChild(row);

    cityLabels.push(data[i].city);
    temperatures.push(data[i].temperature);
  }

  drawRecentChart(cityLabels, temperatures);
}

function drawRecentChart(labels, temperatures) {
  const ctx = document.getElementById('recentChart');

  if (recentChart) {
    recentChart.destroy();
  }

  recentChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [
        {
          label: 'Recent Search Temperatures',
          data: temperatures,
        },
      ],
    },
  });
}

window.onload = function () {
  loadRecentSearches();
};
