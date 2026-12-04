
import axios from 'axios';
import { defer } from 'rxjs';

export const getWeather = (city) => {
  return defer(async () => {
    const response = import.meta.env.DEV
      ? await axios.get(
          'https://api.openweathermap.org/data/2.5/weather',
          {
            params: {
              q: city,
              appid: import.meta.env.VITE_WEATHER_API_KEY,
              units: 'metric',
            },
          }
        )
      : await axios.get('/api/weather', {
          params: { q: city },
        });

    return response.data;
  });
};
