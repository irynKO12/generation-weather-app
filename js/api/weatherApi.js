export async function getWeather(city) {
  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
    );
    const geoData = await geoRes.json();

    if (!geoData.results) return null;

    const { latitude, longitude, name } = geoData.results[0];

    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`
    );

    const weatherData = await weatherRes.json();

    return {
      city: name,
      daily: weatherData.daily   // ✅ QUESTO È FONDAMENTALE
    };

  } catch (error) {
    console.error(error);
    return null;
  }
}
