export function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  if (code <= 82) return "🌦️";
  if (code <= 99) return "⛈️";

  return "❓";
}

export function renderWeather(data) {
  const container = document.getElementById('weather');

  if (!data || !data.daily) {
  container.innerHTML = `
    <div class="alert alert-danger">
      Inserisci il nome di una città valida
    </div>
  `;
  return;
}
console.log(data); 


  const days = data.daily.time.map((date, i) => {
    const max = data.daily.temperature_2m_max[i];
    const min = data.daily.temperature_2m_min[i];
    const code = data.daily.weathercode[i];
    const icon = getWeatherIcon(code);

    return `
      <div class="col">
        <div class="card p-2 text-center">
          <small>${date}</small>
          <div style="font-size: 2rem">${icon}</div>
          <div>${max}° / ${min}°</div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <h2 class="mb-3">${data.city}</h2>
    <div class="row row-cols-2 row-cols-md-4 g-3">
      ${days}
    </div>
  `;
}