import { useState } from 'react';
import type { Trip, TransportationType, TripType, DurationOption } from '../../data/trips';
import { getTripName, getTripDescription } from '../../data/trips';
import { useLanguage } from '../../contexts/LanguageContext';
import { MapPin, Ship, Car, Clock, Compass, Sparkles, TreePalm } from 'lucide-react';
import { Button } from './button';

interface TripCardProps {
    trip: Trip;
    onBook?: (selections: TripSelections) => void;
}

export interface TripSelections {
    tripId: string;
    transportation: TransportationType | null;
    tripType: TripType | null;
    duration: DurationOption | null;
}

export const TripCard = ({ trip, onBook }: TripCardProps) => {
    const { language, translate } = useLanguage();
    const [selectedTransport, setSelectedTransport] = useState<TransportationType | null>(null);
    const [selectedTripType, setSelectedTripType] = useState<TripType | null>(null);
    const [selectedDuration, setSelectedDuration] = useState<DurationOption | null>(null);

    const transportIcons: Record<TransportationType, React.ReactNode> = {
        boat: <Ship className="w-4 h-4" />,
        car: <Car className="w-4 h-4" />,
    };

    const tripTypeIcons: Record<TripType, React.ReactNode> = {
        historical: <Compass className="w-4 h-4" />,
        adventure: <Sparkles className="w-4 h-4" />,
        relaxation: <TreePalm className="w-4 h-4" />,
    };

    const handleBook = () => {
        if (onBook) {
            onBook({
                tripId: trip.id,
                transportation: selectedTransport,
                tripType: selectedTripType,
                duration: selectedDuration,
            });
        }
    };

    return (
        <div className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
                    transition-all duration-300 border border-border hover:border-primary/30
                    transform hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                    src={trip.images[0]}
                    alt={getTripName(trip, language)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Price Badge */}
                <div className="absolute top-4 start-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full 
                                   bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold
                                   shadow-lg">
                        {translate('bookTrip.from')} ${trip.price.base}
                    </span>
                </div>

                {/* Trip Types Badge */}
                <div className="absolute top-4 end-4 flex gap-1">
                    {trip.tripTypes.map((type) => (
                        <span
                            key={type}
                            className="inline-flex items-center px-2 py-1 rounded-full 
                                      bg-white/90 dark:bg-black/70 text-foreground text-xs font-medium capitalize
                                      backdrop-blur-sm"
                        >
                            {tripTypeIcons[type]}
                        </span>
                    ))}
                </div>

                {/* Location Badge */}
                <div className="absolute bottom-4 start-4 flex items-center gap-2 text-white/90 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>Aswan, Egypt</span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-6">
                <h3 className="text-xl font-bold text-card-foreground mb-2 
                       group-hover:text-primary transition-colors">
                    {getTripName(trip, language)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                    {getTripDescription(trip, language)}
                </p>

                {/* Transportation Selector */}
                <div className="mb-3">
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">
                        {translate('bookTrip.selectTransport')}
                    </label>
                    <div className="flex gap-2">
                        {trip.transportationTypes.map((transport) => (
                            <button
                                key={transport}
                                onClick={() => setSelectedTransport(transport)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium 
                                          transition-all duration-200 border
                                          ${selectedTransport === transport
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-md'
                                        : 'bg-secondary text-secondary-foreground border-border hover:border-primary/30'
                                    }`}
                            >
                                {transportIcons[transport]}
                                {translate(`bookTrip.transport.${transport}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Trip Type Selector */}
                <div className="mb-3">
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">
                        {translate('bookTrip.selectType')}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {trip.tripTypes.map((type) => (
                            <button
                                key={type}
                                onClick={() => setSelectedTripType(type)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium 
                                          transition-all duration-200 border
                                          ${selectedTripType === type
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-md'
                                        : 'bg-secondary text-secondary-foreground border-border hover:border-primary/30'
                                    }`}
                            >
                                {tripTypeIcons[type]}
                                {translate(`bookTrip.type.${type}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Duration Selector */}
                <div className="mb-4">
                    <label className="text-xs font-medium text-muted-foreground mb-2 block">
                        {translate('bookTrip.selectDuration')}
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {trip.durationOptions.map((duration) => (
                            <button
                                key={duration}
                                onClick={() => setSelectedDuration(duration)}
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium 
                                          transition-all duration-200 border
                                          ${selectedDuration === duration
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white border-transparent shadow-md'
                                        : 'bg-secondary text-secondary-foreground border-border hover:border-primary/30'
                                    }`}
                            >
                                <Clock className="w-4 h-4" />
                                {translate(`bookTrip.duration.${duration}`)}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Book Button */}
                <Button
                    onClick={handleBook}
                    className="w-full text-sm bg-gradient-to-r from-amber-500 to-orange-500 
                   hover:from-amber-600 hover:to-orange-600 text-white border-0"
                >
                    {translate('bookTrip.bookNow')}
                </Button>
            </div>
        </div>
    );
};
