# Weather App

A minimal, clean, and responsive React weather application built with Vite and TailwindCSS. It fetches real-time weather information from the OpenWeatherMap API.

## Features

- **Real-Time Weather Data**: Displays current temperature, min/max temperature, "feels like" temperature, weather description, humidity, and wind speed.
- **Celsius Support**: All temperatures are retrieved and displayed in Celsius.
- **Metric Conversions**: Wind speed is converted from meters per second to kilometers per hour (km/h).
- **Search Functionality**: Allows searching weather by city name.
- **Error Handling**: Gracefully handles invalid city searches by displaying a clear error screen.

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open the displayed local URL (e.g., `http://localhost:5173/`) in your browser.
