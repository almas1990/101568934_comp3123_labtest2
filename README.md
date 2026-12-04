
# COMP3123 Lab Test 2 - Weather Dashboard

## Student Information

- Name: Almas Sultana
- Student ID: 101568934
- Course: COMP3123 - Full Stack Development I
- Date: December 3, 2026

## Project Description

A responsive React weather application that retrieves
real-time weather information using the OpenWeatherMap API.

Users can search for cities worldwide and view current
weather conditions and detailed weather information.

## Technologies Used

- React
- Vite
- JavaScript
- Axios
- RxJS Observables
- Lucide React
- CSS
- OpenWeatherMap API
- Git and GitHub
- Postman

## Features

- Dynamic city search
- Current temperature in Celsius
- Feels-like temperature
- Weather conditions and icons
- Humidity and atmospheric pressure
- Wind speed and direction
- Minimum and maximum temperatures
- Visibility and cloudiness
- Sunrise and sunset
- Latitude and longitude
- Responsive dashboard
- Loading indicators
- Invalid city and API error handling

## React Implementation

- useState for managing application state
- useEffect for fetching weather information
- Props for passing data to WeatherCard
- RxJS observables for asynchronous API requests
- Axios for HTTP requests

## API

OpenWeatherMap Current Weather API

https://api.openweathermap.org/data/2.5/weather

## Installation

1. Clone the repository.
2. Run npm install.
3. Create a .env.local file.
4. Configure VITE_WEATHER_API_KEY with your API key.
5. Run npm run dev.

## Screenshots

### Toronto Weather
![Toronto](screenshots/toronto.png)

### Dubai Weather
![Dubai](screenshots/dubai.png)

### Manchester Weather
![Manchester](screenshots/manchester.png)

### Invalid City Error
![Invalid City](screenshots/invalid-city.png)

### Postman API Testing
![Postman](screenshots/postman-success.png)

## Testing

The application was tested using Toronto, Dubai,
Manchester and an invalid city name.

The OpenWeatherMap API was also tested using Postman
and returned HTTP 200 OK.

## Security

The local environment file and node_modules directory
are excluded from Git.

The deployed application uses a Vercel server-side API
function with the WEATHER_API_KEY environment variable
to protect the API key from public exposure.

## Author

Almas Sultana - 101568934
