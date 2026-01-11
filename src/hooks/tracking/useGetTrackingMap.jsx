import { useQueries } from '@tanstack/react-query';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

const fetchRoute = async ({ start, end }) => {
  const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${start};${end}?geometries=geojson&access_token=${MAPBOX_TOKEN}`;
  const res = await fetch(url);
  const data = await res.json();
  return data.routes?.[0]?.geometry.coordinates;
};

export const useGetTrackingMap = (routesConfig) => {
  const routeQueries = useQueries({
    queries: routesConfig.map((config) => ({
      queryKey: ['route', ...config.start, ...config.end],
      queryFn: () => fetchRoute(config),
      enabled: !!config.start && !!config.end && !!MAPBOX_TOKEN,
    })),
  });

  const allLoaded = routeQueries.every((r) => r.data);
  const anyError = routeQueries.find((r) => r.isError);
  const isLoading = routeQueries.some((r) => r.isLoading);

  return { routeQueries, allLoaded, anyError, isLoading };
};
