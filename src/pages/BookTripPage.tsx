import { useState } from 'react';
import { MapPin, Map, Sparkles, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TripCard, type TripSelections } from '../components/ui/TripCard';
import { TripMapComponent } from '../components/ui/TripMapComponent';
import { filterTripsByType, type TripType } from '../data/trips';

type TripTypeFilter = TripType | 'all';

export const BookTripPage = () => {
    const { translate } = useLanguage();
    const [selectedType, setSelectedType] = useState<TripTypeFilter>('all');

    const filteredTrips = filterTripsByType(selectedType);

    const tripTypes: { key: TripTypeFilter; label: string }[] = [
        { key: 'all', label: translate('bookTrip.filter.all') },
        { key: 'historical', label: translate('bookTrip.type.historical') },
        { key: 'adventure', label: translate('bookTrip.type.adventure') },
        { key: 'relaxation', label: translate('bookTrip.type.relaxation') },
    ];

    const handleBook = (selections: TripSelections) => {
        // Placeholder for booking action - opens WhatsApp with trip details
        const trip = filteredTrips.find(t => t.id === selections.tripId);
        if (!trip) return;

        const whatsAppNumber = '+201028178096';
        const message = `Hi, I would like to book the trip: ${trip.name.en}
        Transport: ${selections.transportation || 'Not selected'}
        Type: ${selections.tripType || 'Not selected'}
        Duration: ${selections.duration || 'Not selected'}`;
        window.open(`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="min-h-screen py-8 md:py-12">
            <div className="container mx-auto px-4">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 
                          text-primary text-sm mb-6">
                        <MapPin className="w-4 h-4" />
                        <span>Aswan, Egypt</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                        {translate('bookTrip.title')}
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {translate('bookTrip.subtitle')}
                    </p>
                </div>

                {/* Type Filters */}
                <section className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Filter className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-lg font-semibold text-foreground">
                            {translate('bookTrip.filterByType')}
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {tripTypes.map((type) => (
                            <button
                                key={type.key}
                                onClick={() => setSelectedType(type.key)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                                          ${selectedType === type.key
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                    }`}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </section>

                {/* Map Section */}
                <section className="mb-12 md:mb-16">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Map className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold text-foreground">
                            {translate('bookTrip.map.title')}
                        </h2>
                    </div>
                    <TripMapComponent trips={filteredTrips} />
                </section>

                {/* Trips Grid */}
                <section>
                    <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-xl md:text-2xl font-bold text-foreground">
                                {translate('bookTrip.availableTrips')}
                            </h2>
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {filteredTrips.length} {filteredTrips.length === 1 ? translate('bookTrip.trip') : translate('bookTrip.trips')}
                        </span>
                    </div>

                    {filteredTrips.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {filteredTrips.map((trip) => (
                                <TripCard
                                    key={trip.id}
                                    trip={trip}
                                    onBook={handleBook}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 
                                          flex items-center justify-center">
                                <MapPin className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground">
                                {translate('bookTrip.noTrips')}
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
