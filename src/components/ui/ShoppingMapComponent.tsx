import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { ShoppingPlace } from '../../data/shopping';
import { useLanguage } from '../../contexts/LanguageContext';
import { getShoppingName, getShoppingDescription } from '../../data/shopping';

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

interface ShoppingMapComponentProps {
    places: ShoppingPlace[];
    className?: string;
    center?: [number, number];
    zoom?: number;
    fitAllMarkers?: boolean;
}

export const ShoppingMapComponent = ({
    places,
    className = '',
    center = [24.0889, 32.8998], // Aswan coordinates
    zoom = 13,
    fitAllMarkers = true,
}: ShoppingMapComponentProps) => {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const { language, translate } = useLanguage();

    const categoryLabels: Record<ShoppingPlace['category'], string> = {
        market: translate('shopping.category.market'),
        mall: translate('shopping.category.mall'),
        souvenir_shop: translate('shopping.category.souvenir_shop'),
    };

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

    // Update markers when places or language changes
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
        places.forEach((place) => {
            const latLng: L.LatLngExpression = [place.coordinates.lat, place.coordinates.lng];
            const marker = L.marker(latLng);

            // Add to bounds
            bounds.extend(latLng);

            const popupContent = `
        <div style="min-width: 200px; font-family: system-ui, sans-serif;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #1a1a1a;">
            ${getShoppingName(place, language)}
          </h3>
          <p style="margin: 0 0 8px 0; font-size: 12px; color: #666; background: #f5f5f5; padding: 4px 8px; border-radius: 4px; display: inline-block;">
            ${categoryLabels[place.category]}
          </p>
          <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #666;">
            ${getShoppingDescription(place, language).substring(0, 150)}...
          </p>
        </div>
      `;

            marker.bindPopup(popupContent, {
                maxWidth: 300,
                className: 'custom-popup',
            });

            // Add tooltip to show name on hover
            marker.bindTooltip(getShoppingName(place, language), {
                permanent: true,
                direction: 'center',
                className: 'custom-tooltip',
            });

            marker.addTo(map);
        });

        // Fit map to show all markers if enabled and there are places
        if (fitAllMarkers && places.length > 0 && bounds.isValid()) {
            map.fitBounds(bounds, {
                padding: [50, 50],
                maxZoom: 14,
            });
        }
    }, [places, language, fitAllMarkers, categoryLabels]);

    return (
        <div
            ref={mapRef}
            className={`w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-border ${className}`}
            style={{ zIndex: 0 }}
        />
    );
};
