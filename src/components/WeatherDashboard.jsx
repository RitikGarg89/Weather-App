import React from 'react'

function WeatherDashboard() {
    return (
        <div className="w-[450px] flex flex-col gap-3 bg-slate-300/40 backdrop-blur-2xl shadow-2xl p-8 rounded-lg">
            <p>Delhi</p>
            <p>Clouds</p>
            <p>27~34℃ Feels like 40℃</p>
            <p>31℃</p>
            <p>Humidity 74% | Wind Speed 10km/h</p>
        </div>
    )
}

export default WeatherDashboard