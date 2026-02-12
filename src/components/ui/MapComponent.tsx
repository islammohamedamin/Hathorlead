import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Attraction } from '../../data/attractions';
import { useLanguage } from '../../contexts/LanguageContext';
import { getAttractionName, getAttractionDescription } from '../../data/attractions';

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

interface MapComponentProps {
    attractions: Attraction[];
    className?: string;
    center?: [number, number];
    zoom?: number;
    fitAllMarkers?: boolean; // New prop to fit all markers in view
}

export const MapComponent = ({
    attractions,
    className = '',
    center = [24.0889, 32.8998], // Aswan coordinates
    zoom = 10,
    fitAllMarkers = true, // Default: fit all markers in view
}: MapComponentProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const { language } = useLanguage();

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

    // Update markers when attractions or language changes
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
        attractions.forEach((attraction) => {
            const latLng: L.LatLngExpression = [attraction.coordinates.lat, attraction.coordinates.lng];
            const marker = L.marker(latLng);

            // Add to bounds
            bounds.extend(latLng);

            const popupContent = `
        <div style="min-width: 200px; font-family: system-ui, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #1a1a1a;">
            ${getAttractionName(attraction, language)}
          </h3>
          <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #666;">
            ${getAttractionDescription(attraction, language).substring(0, 150)}...
          </p>
        </div>
      `;

            marker.bindPopup(popupContent, {
                maxWidth: 300,
                className: 'custom-popup',
            });

            // Add tooltip to show name permanently on map
            marker.bindTooltip(getAttractionName(attraction, language), {
                permanent: true, // Always show on map
                direction: 'center', // Center on marker position
                className: 'custom-tooltip',
            });

            marker.addTo(map);
        });

        // Fit map to show all markers if enabled and there are attractions
        if (fitAllMarkers && attractions.length > 0 && bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [50, 50], // Add padding around markers
                maxZoom: 14, // Don't zoom in too much
            });
        }
    }, [attractions, language, fitAllMarkers]);

    return (
        <div
            ref={mapRef}
            className={`w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-border ${className}`}
            style={{ zIndex: 0 }}
        />
    );
};
