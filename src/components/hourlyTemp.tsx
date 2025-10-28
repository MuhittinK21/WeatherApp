import type { ForecastData } from '../api/types'
import { format } from 'date-fns'

interface HourlyTempProps {
    data: ForecastData
}

const HourlyTemp = ({ data }: HourlyTempProps) => {
    const hourlyData = data.list.slice(0, 5).map((item) => ({

        time: format(new Date(item.dt * 1000), "hh:mm a"),
        temp: Math.round(item.main.temp),
        icon: item.weather?.[0]?.icon ?? null,
    }));

    const formatTemp = (temp: number) => `${Math.round(temp)}°`;

    return (
        <div className="pt-3 text-white bg-white border-none bg-opacity-5">
            <h3 className="mb-4 text-2xl font-bold text-gray-100">
                {/* className="text-xl font-bold text-gray-100" */}
                3-Hours forecast
            </h3>
            {/* className="hourlyForecastTitle" */}
            
            <div className="flex gap-4 py-2 overflow-x-auto scrollbar-hide">
                {/* todayWeather */}
                {hourlyData.map((hour, index) => (
                    <div key={index} className="flex flex-col items-center text-lg min-w-[120px]">
                        {/* hourly */}
                        <h4 className="text-gray-200">{hour.time}</h4>
                        {hour.icon ? (
                            <img className="w-20 h-20"
                            // hourlyIcon
                                src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                            />
                        ) : (
                            <span className="block w-20 h-20 bg-gray-600 rounded-full" />
                            // hourlyIcon
                        )}
                        <p className="mt-1 text-lg font-bold">{formatTemp(hour.temp)}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default HourlyTemp
