import React from 'react'
import SearchBox from './components/SearchBox.jsx'
import WeatherDashboard from './components/WeatherDashboard.jsx'

function App() {
  return (
    <div className="bg-white text-black max-w-screen h-screen flex flex-col items-center mt-16 gap-24">
      <SearchBox />
      <WeatherDashboard />
    </div>
  )
}

export default App