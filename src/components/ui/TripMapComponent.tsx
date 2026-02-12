import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Trip } from '../../data/trips';
import { useLanguage } from '../../contexts/LanguageContext';
import { getTripName, getTripDescription } from '../../data/trips';

// Fix for default marker icons in Leaflet with bundlers
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Override default icon
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: () => string })._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

interface TripMapComponentProps {
    trips: Trip[];
    className?: string;
    center?: [number, number];
    zoom?: number;
    fitAllMarkers?: boolean;
}

export const TripMapComponent = ({
    trips,
    className = '',
    center = [24.0889, 32.8998], // Aswan coordinates
    zoom = 10,
    fitAllMarkers = true,
}: TripMapComponentProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const { language, translate } = useLanguage();

    useEffect(() => {
        if (!mapRef.current || mapInstanceRef.current) return;

        // Initialize map
        const map = L.map(mapRef.current).setView(center, zoom);
        mapInstanceRef.current = map;

        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map);

        // Cleanup on unmount
        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, [center, zoom]);

    // Update markers when trips or language changes
    useEffect(() => {
        const map = mapInstanceRef.current;
        if (!map) return;

        // Clear existing markers
        map.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                map.removeLayer(layer);
            }
        });

        // Collect bounds for all markers
        const bounds = L.latLngBounds([]);

        // Add new markers
        trips.forEach((trip) => {
            const latLng: L.LatLngExpression = [trip.coordinates.lat, trip.coordinates.lng];
            const marker = L.marker(latLng);

            // Add to bounds
            bounds.extend(latLng);

            // Get trip types translated
            const tripTypes = trip.tripTypes
                .map(type => translate(`bookTrip.type.${type}`))
                .join(', ');

            // Get duration options translated
            const durations = trip.durationOptions
                .map(d => translate(`bookTrip.duration.${d}`))
                .join(' / ');

            const popupContent = `
        <div style="min-width: 200px; font-family: system-ui, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #1a1a1a;">
            ${getTripName(trip, language)}
          </h3>
          <p style="margin: 0 0 8px 0; font-size: 13px; line-height: 1.5; color: #666;">
            ${getTripDescription(trip, language).substring(0, 100)}...
          </p>
          <div style="font-size: 12px; color: #888;">
            <div style="margin-bottom: 4px;"><strong>${translate('bookTrip.tripType')}:</strong> ${tripTypes}</div>
            <div><strong>${translate('bookTrip.duration.label')}:</strong> ${durations}</div>
          </div>
        </div>
      `;

            marker.bindPopup(popupContent, {
                maxWidth: 300,
                className: 'custom-popup',
            });

            // Add tooltip to show name on hover
            marker.bindTooltip(getTripName(trip, language), {
                permanent: true,
                direction: 'center',
                className: 'custom-tooltip',
            });

            marker.addTo(map);
        });

        // Fit map to show all markers if enabled and there are trips
        if (fitAllMarkers && trips.length > 0 && bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 14,
            });
        }
    }, [trips, language, fitAllMarkers, translate]);

    return (
        <div
            ref={mapRef}
            className={`w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-border ${className}`}
            style={{ zIndex: 0 }}
        />
    );
};
