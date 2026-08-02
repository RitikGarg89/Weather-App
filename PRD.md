# Product Requirement Document (PRD): Weather App

## 1. Product Overview
The Weather App is a minimal single-page web application that allows users to quickly search and check current weather conditions for any city globally. It is designed to be highly responsive, modern, and easy to use.

## 2. Core Objectives
- Provide accurate, real-time weather information using the OpenWeatherMap API.
- Ensure a beautiful, clutter-free user interface.
- Gracefully handle user input errors (e.g., searching for nonexistent cities).

## 3. Key Features
- **City Search**: Input field with a search button supporting city query submissions.
- **Weather Details Dashboard**:
  - City name.
  - General weather condition description (e.g., "Overcast clouds").
  - Current temperature, Min/Max range, and "Feels like" temperature (all in **Celsius**).
  - Humidity level (%).
  - Wind speed (converted to **km/h**).
- **Error Screen**: Displays "Invalid City Name..." when the API returns a `404` error code (city not found).

## 4. Technical Stack
- **Framework**: React 19 (Vite)
- **Styling**: TailwindCSS 4
- **API**: OpenWeatherMap Current Weather Data API
