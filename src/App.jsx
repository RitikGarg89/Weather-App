import SearchBox from './components/SearchBox.jsx'
import WeatherDashboard from './components/WeatherDashboard.jsx'
import { useState, useEffect } from 'react'

function App() {

  const [city, setCity] = useState("delhi");

  async function getWeather() {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9180181749333438a5029fd5984536fd`
    );
    const data = await res.json();
    const { main, name, weather, wind } = data;
    console.log(main, name, weather, wind);
  }

  useEffect(() => {
    getWeather();
  }, [city]);

  return (
    <div className="bg-white text-black max-w-screen h-screen flex flex-col items-center mt-16 gap-24">
      <SearchBox setCity={setCity} />
      <WeatherDashboard />
    </div>
  )
}

export default App