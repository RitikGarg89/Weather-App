import React from 'react'

function WeatherDashboard({ weatherData }) {
    return (
        <div className="w-[450px] flex flex-col gap-3 bg-slate-300/40 backdrop-blur-2xl shadow-2xl p-8 rounded-lg">
            <p className="font-bold text-4xl text-center m-0 p-0">{weatherData?.name}</p>
            <p className="text-center text-2xl m-0 p-0 capitalize">{weatherData?.weather?.[0]?.description}</p>
            <p className="text-center text-xl m-0 p-0">{weatherData?.main?.temp_min?.toFixed(1)}~{weatherData?.main?.temp_max?.toFixed(1)}℃ Feels like {weatherData?.main?.feels_like?.toFixed(1)}℃</p>
            <p className="text-center text-5xl font-extrabold m-0 p-0">{weatherData?.main?.temp?.toFixed(1)}℃</p>
            <p className="text-center text-xl m-0 p-0">Humidity {weatherData?.main?.humidity?.toFixed(1)}% | Wind Speed {weatherData?.wind?.speed !== undefined ? (weatherData.wind.speed * 3.6).toFixed(1) : ''}km/h</p>
        </div>
    )
}

export default WeatherDashboard