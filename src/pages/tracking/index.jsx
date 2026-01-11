import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useEffect, useRef } from 'react';
import { Topbar, NoContent, Loader } from '@/components';
import { useGetTrackingMap } from '@/hooks/tracking/useGetTrackingMap';

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
const routesConfig = [
  { start: [73.763, 20.002], end: [73.83, 20.025], color: '#ff0000' },
  { start: [73.77, 20.015], end: [73.81, 20.045], color: '#007bff' },
  { start: [73.75, 20.01], end: [73.805, 20.04], color: '#28a745' },
  { start: [73.74, 20.005], end: [73.8, 20.03], color: '#ffc107' },
];

function Tracking() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const { routeQueries, allLoaded, anyError, isLoading } = useGetTrackingMap(routesConfig);

  useEffect(() => {
    if (!allLoaded || anyError || !mapRef.current) return;
    mapInstance.current?.remove();
    const map = new mapboxgl.Map({
      container: mapRef.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: routesConfig[0].start,
      zoom: 13,
      accessToken: MAPBOX_TOKEN,
    });
    mapInstance.current = map;
    map.on('load', () => {
      routeQueries.forEach((q, i) => {
        const route = q.data;
        if (!route?.length) return;
        map.addSource(`route-${i}`, {
          type: 'geojson',
          data: { type: 'Feature', geometry: { type: 'LineString', coordinates: route } },
        });
        map.addLayer({
          id: `line-${i}`,
          type: 'line',
          source: `route-${i}`,
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': routesConfig[i].color, 'line-width': 4 },
        });
      });
    });
    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [allLoaded, anyError, routeQueries]);

  return (
    <div className='flex flex-col h-screen w-full'>
      <Topbar title='Tracking' />
      <div className='flex-1 flex-center'>
        {isLoading ? (
          <Loader size={60} className='w-full h-full' />
        ) : anyError || !allLoaded ? (
          <NoContent />
        ) : (
          <div ref={mapRef} className='relative flex-1 w-full h-full' />
        )}
      </div>
    </div>
  );
}

export default Tracking;
