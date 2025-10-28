import type { WeatherData } from "../api/types";
import { format } from 'date-fns';
import { FaWind } from 'react-icons/fa6';
import { WiHumidity } from 'react-icons/wi';
import { BsSunriseFill } from 'react-icons/bs';
import { BsSunsetFill } from 'react-icons/bs';


interface CurrentWeatherProps {
    data: WeatherData,
}

const DetailedWeather = ({ data }: CurrentWeatherProps) => {
    const { main, wind, sys } = data;

    const formatTime = (timestamp: number) => {
        return format(new Date(timestamp * 1000), "h:mm a");
    };

    const details = [
        {
            title: "Humidity",
            value: `${main.humidity}%`,
            icon: WiHumidity,
        },
        {
            title: "Wind",
            value: `${wind.speed} m/s`,
            icon: FaWind,
        },
        {
            title: "Sunrise",
            value: formatTime(sys.sunrise),
            icon: BsSunriseFill,
        },
        {
            title: "Sunset",
            value: formatTime(sys.sunset),
            icon: BsSunsetFill,
        },
    ]

    return (
        <div className="grid grid-cols-2 text-lg gap-y-4 gap-x-2 details">
            {details.map((detail) => {
                return (
                    <div
                        key={detail.title}
                        className="flex items-center gap-2"
                    >
                        {/* todayInfo */}
                        <detail.icon className="w-6 h-6 text-orange-400" />
                        {/* detailsIcon */}

                        <div className="flex flex-col">
                            <div className="text-gray-300">{detail.title}</div>
                            {/* detailsTitle */}
                            <div className="font-medium text-white">{detail.value}</div>
                            {/* detailsValue */}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default DetailedWeather