import { Separator } from "@radix-ui/react-separator";
import type { GeocodingResponse, WeatherData, ForecastData } from "../api/types"

interface CurrentWeatherProps {
    data: WeatherData,
    forecastData?: ForecastData,
    locationName?: GeocodingResponse // "?" means optional
}

const CurrentWeather = ({ data, forecastData, locationName }: CurrentWeatherProps) => {

    const {
        weather: [currentWeather],
        main: { temp },
    } = data;


    let temp_min = data.main.temp_min;
    let temp_max = data.main.temp_max;

    if (forecastData) {
        const today = new Date().toISOString().split('T')[0];
        const todayForecasts = forecastData.list.filter(forecast => {
            const forecastDate = new Date(forecast.dt * 1000).toISOString().split('T')[0];
            return forecastDate === today;
        });

        if (todayForecasts.length > 0) {
            temp_min = Math.min(...todayForecasts.map(f => f.main.temp_min));
            temp_max = Math.max(...todayForecasts.map(f => f.main.temp_max));
        }
    }


    const formatTemp = (temp: number) => `${Math.round(temp)}°`;

    function CurrentDate() {
        const today = new Date();
        const formattedDate = today.toLocaleDateString(undefined, {
            weekday: "short",    // e.g. Saturday
            year: "numeric",
            month: "long",      // e.g. October
            day: "numeric"
        });
        return <p>{formattedDate}</p>;
    }

    return (
        <div className="flex flex-col items-center gap-2">
            <main className="w-full text-left">
                <h2 className="text-4xl font-bold leading-tight">{locationName?.name}</h2>
                {locationName?.state && (
                    <h3 className="-mt-1 text-xl leading-tight text-gray-300">
                        {locationName.state}
                    </h3>
                )}
                <h3 className="-mt-1 text-lg leading-tight text-gray-400">{locationName?.country}</h3>
                <span className="mt-2 text-lg text-gray-300 date">{CurrentDate()}</span>

                <div className="flex items-center gap-3 mt-2">
                    <p className="font-extrabold text-7xl">{formatTemp(temp)}</p>
                    {/* weatherDegree */}
                    <img className="w-20 h-20" src={`https://openweathermap.org/img/wn/${currentWeather.icon}@4x.png`} />
                    {/* weatherDegreeIcon */}
                </div>

                <p className="text-2xl text-gray-200 capitalize">{currentWeather.description}</p>
                {/* weatherDegreeState */}
                <p className="mt-1 text-xl text-gray-300">{formatTemp(temp_min)} / {formatTemp(temp_max)}</p>
                {/* minmaxTemp */}

                <Separator className="my-4 bg-gray-700" />
            </main>
        </div>
    )
}

export default CurrentWeather
