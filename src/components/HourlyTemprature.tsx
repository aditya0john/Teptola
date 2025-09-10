import type { forecastData } from "@/api/types";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { format } from "date-fns";

interface HourlyTempratureProps {
  data: forecastData;
}

function HourlyTemprature({ data }: HourlyTempratureProps) {
  const chartData = data?.list.slice(0, 10).map((item) => ({
    time: format(new Date(item.dt * 1000), "ha"),
    temp: Math.round(item.main.temp),
    feels_like: Math.round(item.main.feels_like),
  }));

  // console.log("HourlyTemprature data", chartData );

  return (
    <div className="grid gap-6 bg-[#190d05]/[0.1] hover:bg-[#190d05]/[0.3] p-4 rounded-lg hover:shadow shadow-white transition duration-300">
      <div className="text-white capitalize text-2xl font-semibold">
        Today&apos;s Temprature
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis
            dataKey={"time"}
            stroke="white"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            dataKey={"temp"}
            stroke="white"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}°C`}
          />
          <Line
            type={"monotone"}
            dataKey={"temp"}
            stroke={"#00c6ff"}
            strokeWidth={2}
            dot={false}
          />
          <Line
            type={"monotone"}
            dataKey={"feels_like"}
            stroke="#FFF"
            strokeWidth={2}
            dot={false}
            strokeDasharray={"5 5"}
          />
          <Tooltip
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const { time, temp, feels_like } = payload[0].payload;
                return (
                  <div className="bg-white/[0.4] text-neutral-100 p-2 rounded shadow backdrop-blur-sm flex gap-4">
                    <span className="flex flex-col items-center">
                      <p className="text-sm text-muted-foreground">Time</p>
                      <p className="text-xl text-white font-bold">{time}</p>
                    </span>

                    <span className="flex flex-col items-center">
                      <p className="text-sm text-muted-foreground">Temp</p>
                      <p className="text-xl text-white font-bold">{temp}°C</p>
                    </span>

                    <span className="flex flex-col items-center">
                      <p className="text-sm text-muted-foreground">
                        Feels Like
                      </p>
                      <p className="text-xl text-white font-bold">
                        {feels_like}
                      </p>
                    </span>
                  </div>
                );
              }
              return null;
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default HourlyTemprature;
