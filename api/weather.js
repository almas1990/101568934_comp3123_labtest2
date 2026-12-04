import process from 'node:process';
export default async function handler(req, res) {
  const city = req.query.q;

  if (typeof city !== 'string' || !city.trim()) {
    return res.status(400).json({
      message: 'City is required',
    });
  }

  const apiKey = process.env.WEATHER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      message: 'API key is not configured',
    });
  }

  try {
    const params = new URLSearchParams({
      q: city,
      appid: apiKey,
      units: 'metric',
    });

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${params}`
    );

    const data = await response.json();

    return res.status(response.status).json(data);
  } catch {
    return res.status(500).json({
      message: 'Unable to retrieve weather data',
    });
  }
}
