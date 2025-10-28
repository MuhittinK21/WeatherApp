import { useGeoLocation } from '../hooks/use-geolocation';
import { FaMapPin } from 'react-icons/fa6';
import { BiRefresh } from 'react-icons/bi';
import { useForecastQuery, useReverseGeocodeQuery, useWeatherQuery } from '../hooks/use-weather';
import CurrentWeather from '../components/current-weather';
import DetailedWeather from '../components/detailed-weather';
import HourlyTemp from '../components/hourlyTemp';
import DailyForecast from '../components/dailyForecast';
import CitySearch from '../components/city-search';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import { Button } from '../components/ui/button';


const WeatherDashboard = () => {
    const { coordinates, error: locationError, getLocation } = useGeoLocation();

    const weatherQuery = useWeatherQuery(coordinates);
    const forecastQuery = useForecastQuery(coordinates);
    const locationQuery = useReverseGeocodeQuery(coordinates);

    const handleRefresh = () => {
        getLocation();
        if (coordinates) {
            weatherQuery.refetch();
            forecastQuery.refetch();
            locationQuery.refetch();
        }
    };

    if (locationError) {
        return (
            <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Location Error</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>{locationError}</p>
                    <Button
                        onClick={getLocation}
                        variant={"outline"}
                        className="w-fit"
                    >
                        <FaMapPin className="w-4 h-4 mr-2" />
                        Enable Location
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }


    if (!coordinates) {
        return (
            <Alert variant="destructive">
                <AlertTitle>Location Required</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>Please enable your location access to see your local weather.</p>
                    <Button
                        onClick={getLocation}
                        variant={"outline"}
                        className="w-fit"
                    >
                        <FaMapPin className="w-4 h-4 mr-2" />
                        Enable Location
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }


    const locationName = locationQuery.data?.[0];

    if (weatherQuery.error || forecastQuery.error) {
        return (
            <Alert variant="destructive">
                <AlertTriangle className="w-4 h-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription className="flex flex-col gap-4">
                    <p>Failed to fetch weather data.</p>
                    <Button
                        onClick={handleRefresh}
                        variant={"outline"}
                        className="w-fit"
                    >
                        <BiRefresh className="w-4 h-4 mr-2" />
                        retry
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }


    return (
        // <div className="min-h-screen p-6 mx-auto text-white bg-gray-900 max-w-7xl">
        //     <h1 className="mb-8 text-5xl font-extrabold text-center text-blue-300">Weather Forecast</h1>
        //     <div className="mb-8">
        //         <CitySearch />
        //     </div>

        //     {/* <div className="weatherCard"> */}
        //     <div className="flex flex-col gap-8 lg:flex-row">
        //         <div className="flex flex-col flex-1 gap-6 p-6 shadow-lg bg-blue-600/10 rounded-xl">
        //             {weatherQuery.data && forecastQuery.data && <CurrentWeather data={weatherQuery.data} forecastData={forecastQuery.data} locationName={locationName} />}
        //             <div className="details">
        //                 {weatherQuery.data && <DetailedWeather data={weatherQuery.data} />}
        //             </div>
        //         </div>


        //         <div className="flex flex-col flex-1 gap-6 p-6 shadow-lg bg-lightblue-700/50 rounded-xl">
        //             <div className="p-6 shadow-lg bg-blue-500/30 rounded-xl">
        //                 {forecastQuery.data && <HourlyTemp data={forecastQuery.data} />}
        //             </div>
        //             <div className="p-6 shadow-lg bg-blue-300/10 rounded-xl">
        //                 {forecastQuery.data && <DailyForecast data={forecastQuery.data} />}
        //             </div>
        //         </div>

        //     </div>

        // </div>
        // <div className="min-h-screen p-6 text-white bg-gray-900">
        <div className="mx-auto max-w-7xl">
            <h1 className="mb-8 text-5xl font-extrabold text-center text-blue-300">Weather Forecast</h1>

            <div className="mb-8">
                <CitySearch />
            </div>

            <div className="flex flex-col gap-8 lg:flex-row">
                {/* className="weatherCard" */}

                <div className="flex flex-col flex-1 gap-6 p-6 shadow-lg bg-blue-600/10 rounded-xl">

                    <div >
                        {/* <h2 className="mb-4 text-4xl font-bold text-gray-100"> */}
                            {/* {params.cityName}{weatherQuery.data ? `, ${weatherQuery.data.sys.country}` : ""}</h2> */}
                        {weatherQuery.data && forecastQuery.data &&
                            <CurrentWeather data={weatherQuery.data} forecastData={forecastQuery.data} locationName={locationName}/>
                        }
                    </div>
                    <div >
                        {/* className="details" */}
                        {weatherQuery.data && <DetailedWeather data={weatherQuery.data} />}
                    </div>

                    {/* </div> */}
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

    );
}

export default WeatherDashboard;