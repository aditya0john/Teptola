import { weatherData } from "@/api/types";
import { format } from "date-fns";
import { Compass, Gauge, Sunrise, Sunset } from "lucide-react";
import React from "react";

interface WeatherDetailsProps {
  data: weatherData;
}

function WeatherDetails({ data }: WeatherDetailsProps) {
  if (!data) {
    return (
      <div className="text-center text-white bg-[#fcf5e5]/[0.1] p-4 rounded-lg">
        No weather data available
      </div>
    );
  }

  const { wind, main, sys } = data;

  const getWindDirection = (degree: number) => {
    const directions = ["N", "NE", "E", "S", "SE", "SW", "W", "NW"];

    const index =
      Math.round(((degree %= 360) < 0 ? degree + 360 : degree) / 45) % 8;

    return directions[index];
  };

  const formatTime = (timeStamp: number) => {
    return format(new Date(timeStamp * 1000), "h:mm a");
  };

  const details = [
    {
      title: "Sunrise",
      value: formatTime(sys.sunrise),
      icon: Sunrise,
      color: "text-orange-600",
    },
    {
      title: "Sunset",
      value: formatTime(sys.sunset),
      icon: Sunset,
      color: "text-orange-600",
    },
    {
      title: "Wind Direction",
      value: `${getWindDirection(wind.deg)} (${wind.deg})`,
      icon: Compass,
      color: "text-blue-500",
    },
    {
      title: "Pressure",
      value: `${main.pressure} hPa`,
      icon: Gauge,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="md:w-[20vw] grid gap-6 bg-[#190d05]/[0.1] hover:bg-[#190d05]/[0.3] p-4 rounded-lg hover:shadow shadow-white transition duration-300 overflow-hidden">
      <div className="text-white capitalize text-2xl font-semibold">
        Weather Details
      </div>
      <div className="grid grid-cols-2 md:flex md:flex-col justify-around gap-6">
        {details.map((item) => (
          <div
            key={item.title}
            className={`flex items-center gap-2 ${item.color}`}
          >
            <div className="flex flex-col items-start justify-center gap-1">
              <span className="flex gap-2 items-center">
                <item.icon className="size-6" />
                <p className="text-muted/[0.6] text-xs md:text-xl font-semibold">
                  {item.title}
                </p>
              </span>
              <span className="text-xl md:text-4xl text-muted font-extrabold">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeatherDetails;
