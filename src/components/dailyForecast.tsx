import type { ForecastData } from "../api/types"


interface DailyForecastProps {
  data: ForecastData,
}

interface DForecast {
  date: number;
  temp_min: number;
  temp_max: number;
  humidity: number;
  wind: number;
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }
}

const DailyForecast = ({ data }: DailyForecastProps) => {
  // acc: accumulator
  const dForecasts = data.list.reduce((acc, forecast) => {
    const dateObj = new Date(forecast.dt * 1000);
    const date = dateObj.toISOString().split('T')[0]; // yyyy-MM-dd

    if (!acc[date]) {
      acc[date] = {
        temp_min: forecast.main.temp_min,
        temp_max: forecast.main.temp_max,
        humidity: forecast.main.humidity,
        wind: forecast.wind.speed,
        weather: forecast.weather[0],
        date: forecast.dt,
      };
    } else {
      acc[date].temp_min = Math.min(acc[date].temp_min, forecast.main.temp_min);
      acc[date].temp_max = Math.max(acc[date].temp_max, forecast.main.temp_max);
    }

    return acc;
  }, {} as Record<string, DForecast>)

  const nextDays = Object.values(dForecasts).slice(0, 5);

  const formatTemp = (temp: number) => `${Math.round(temp)}°`;

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();

    // const isToday = date.toISOString().split('T')[0] === today.toISOString().split('T')[0];
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();

    if (isToday) {
      return "Today";
    }

    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="p-4 text-white bg-white border-none bg-opacity-5 rounded-xl">
      <h3 className="mb-4 text-2xl font-bold text-gray-100">Daily forecast</h3>
      {/* className="mb-2 text-xl font-bold text-gray-100" */}
      {/* dailyForecastTitle */}
      <div className="flex gap-4 py-2 overflow-x-auto scrollbar-hide">
        {/* daily-forecast-container */}
        {nextDays.map((day) => {
          return <div key={day.date} className="flex flex-col items-center text-lg min-w-[120px]">
            {/* daily-item */}

            <div className="">
              <p className="font-medium text-gray-100">{formatDate(day.date)}</p>
              {/* dailyDate */}
            </div>

            <div className="flex-shrink-0">
              <img className="w-20 h-20"
                // hourlyIcon
                src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
              />
            </div>

            <div>
              <span className="mt-1 text-lg font-bold text-gray-200">{formatTemp(day.temp_min)} / {formatTemp(day.temp_max)}</span>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}

export default DailyForecast
