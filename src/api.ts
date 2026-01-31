// this page have functions that interact with openweather api



const API_KEY =import.meta.env.VITE_API_KEY

//the following functions fetch the weather data and return the results as json
export async function getWeather({lat,lon}:{lat:number, lon:number}) {
    const res = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&unit=imperial&exclude=minutely&exclude=hourly,alert&daily&appid=${API_KEY}`)
    const data = await res.json()
    return data
}