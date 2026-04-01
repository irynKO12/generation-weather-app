import { getWeather } from './api/weatherApi.js';
import { renderWeather } from './ui/render.js';

// Aspetta che il DOM sia completamente caricato
window.addEventListener('DOMContentLoaded', () => {
  console.log("JS caricato ✅");

  const button = document.getElementById('searchBtn');
  const input = document.getElementById('cityInput');
  const errorMsg = document.getElementById('errorMsg');


  // Controllo sicurezza (evita errori silenziosi)
  if (!button || !input) {
    console.error("Elemento non trovato nel DOM ❌");
    return;
  }

  function showError(message) {
  const errorMsg = document.getElementById('errorMsg');
  const input = document.getElementById('cityInput');

  if (errorMsg) {
    errorMsg.textContent = message;
    errorMsg.classList.remove('d-none');
  }

  if (input) {
    input.classList.add('is-invalid');
  }
}


  // Evento click bottone
  button.addEventListener('click', async () => {
    console.log("CLICK ✅");

    const city = input.value.trim();


  // ❌ solo numeri
  if (!isNaN(city)) {
    showError("Inserisci il nome di una città valida");
    return;
  }


    if (!city) {
      errorMsg.classList.remove('d-none');
      input.classList.add('is-invalid');
      return;
    }

    errorMsg.classList.add('d-none');
    input.classList.remove('is-invalid');

    try {
      // Loading (opzionale ma utile)
      renderWeather({ city: "Caricamento...", temperature: "..." });

      const data = await getWeather(city);

      renderWeather(data);

    } catch (error) {
      console.error("Errore:", error);
      renderWeather(null);
    }
  });

  // BONUS: invio con ENTER
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      button.click();
    }
  });
});
