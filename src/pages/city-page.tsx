import { useParams, useSearchParams } from "react-router-dom"
import { useForecastQuery, useWeatherQuery } from "../hooks/use-weather";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { AlertTriangle } from "lucide-react";
import CurrentWeather from "../components/current-weather";
import DetailedWeather from "../components/detailed-weather";
import HourlyTemp from "../components/hourlyTemp";
import DailyForecast from "../components/dailyForecast";
import CitySearch from "../components/city-search";
// import { Separator } from "../components/ui/separator";

const CityPage = () => {
    const [searchParams] = useSearchParams();
    const params = useParams();
    const lat = parseFloat(searchParams.get("lat") || "0");
    const lon = parseFloat(searchParams.get("lon") || "0");

    const coordinates = { lat, lon };

    const weatherQuery = useWeatherQuery(coordinates);
    const forecastQuery = useForecastQuery(coordinates);


    if (weatherQuery.error || forecastQuery.error) {
        return (
            <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle className="alertTitle">Error</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    Failed to load weather data!
                </AlertDescription>
            </Alert>
        );
    }


    return (
            <div className="mx-auto max-w-7xl">
                <h1 className="mb-8 text-5xl font-extrabold text-center text-blue-300">Weather Forecast</h1>

                <div className="mb-8">
                    <CitySearch />
                </div>

                <div className="flex flex-col gap-8 lg:flex-row">
                    {/* className="weatherCard" */}

                    <div className="flex flex-col flex-1 gap-6 p-6 shadow-lg bg-blue-600/10 rounded-xl">

                        <div>
                            <h2 className="mb-4 text-4xl font-bold text-gray-100">
                                {params.cityName}{weatherQuery.data ? `, ${weatherQuery.data.sys.country}` : ""}</h2>
                            {weatherQuery.data && forecastQuery.data &&
                                <CurrentWeather data={weatherQuery.data} forecastData={forecastQuery.data} />
                            }
                        </div>
                        <div>
                            {/* className="details" */}
                            {weatherQuery.data && <DetailedWeather data={weatherQuery.data} />}
                        </div>

                    </div>

                    <div className="flex flex-col flex-1 gap-6 p-6 shadow-lg bg-lightblue-700/50 rounded-xl">
                        {/* className="weatherDetails" */}
                        <div className="p-6 shadow-lg bg-blue-500/30 rounded-xl">
                            {forecastQuery.data && <HourlyTemp data={forecastQuery.data} />}
                        </div>
                        <div className="p-6 shadow-lg bg-blue-300/10 rounded-xl">
                            {/* className="weekWeather" */}
                            {forecastQuery.data && <DailyForecast data={forecastQuery.data} />}
                        </div>
                    </div>
                </div>
            </div>

    )

}
export default CityPage