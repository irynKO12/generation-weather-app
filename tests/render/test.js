import { getWeatherIcon } from '../../js/ui/render.js';

test('returns sun icon for clear weather', () => {
  expect(getWeatherIcon(0)).toBe("☀️");
});

test('returns cloud icon for cloudy weather', () => {
  expect(getWeatherIcon(2)).toBe("⛅");
});

test('returns rain icon', () => {
  expect(getWeatherIcon(65)).toBe("🌧️");
});
