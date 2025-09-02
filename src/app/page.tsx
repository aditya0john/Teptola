"use client";

import Layout from "@/components/ui/layout";
import WeatherDashboard from "../../pages/WeatherDashboard";

import { usePathname } from "next/navigation";
import CityPage from "./city/[cityName]/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export default function Home() {
  const pathname = usePathname();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // 10 mins
        refetchOnWindowFocus: false, // Disable refetching on window focus
        retry: false, // Retry failed requests once
      },
    },
  });
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <div>
          {pathname == "/" ? (
            <WeatherDashboard />
          ) : pathname?.startsWith("/city/") ? (
            <CityPage />
          ) : (
            <div>WRONG URL</div>
          )}
        </div>
      </Layout>
    </QueryClientProvider>
  );
}
