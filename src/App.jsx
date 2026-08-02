import SearchBox from './components/SearchBox.jsx'
import WeatherDashboard from './components/WeatherDashboard.jsx'
import ErrorBoard from './components/ErrorBoard.jsx';
import { useState, useEffect } from 'react'

function App() {

  const [city, setCity] = useState("delhi");
  const [weatherData, setWeatherData] = useState({});

  async function getWeather() {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`
    );
    const data = await res.json();
    const { main, name, weather, wind, cod } = data;
    console.log(cod);
    setWeatherData({ main, name, weather, wind, cod });
  }

  useEffect(() => {
    getWeather();
  }, [city]);

  return (
    <div className="bg-white text-black max-w-screen h-screen flex flex-col items-center mt-16 gap-24">
      <SearchBox setCity={setCity} />
      {weatherData?.cod === '404' || weatherData?.cod === 404 ? <ErrorBoard /> : <WeatherDashboard weatherData={weatherData} />}
    </div>
  )
}

export default App