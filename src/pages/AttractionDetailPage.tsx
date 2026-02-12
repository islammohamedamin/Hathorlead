import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    MapPin, Clock, Ticket, Timer, Star, Lightbulb,
    ArrowLeft, ExternalLink
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
    attractions,
    getAttractionName,
    getAttractionDescription,
    getAttractionHighlights,
    getAttractionTips,
    getAttractionOpeningHours,
    type Attraction
} from '../data/attractions';
import { Button } from '../components/ui/button';
import { MapComponent } from '../components/ui/MapComponent';

import { ImageGallery } from '../components/ui/ImageGallery';

export const AttractionDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { language, translate } = useLanguage();
    const [attraction, setAttraction] = useState<Attraction | null>(null);

    useEffect(() => {
        const found = attractions.find(a => a.id === id);
        if (found) {
            setAttraction(found);
        } else {
            // Redirect to attractions page if not found
            navigate('/attractions');
        }
    }, [id, navigate]);

    if (!attraction) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
        );
    }

    const categoryLabels: Record<Attraction['category'], string> = {
        temple: translate('attractions.category.temple'),
        island: translate('attractions.category.island'),
        museum: translate('attractions.category.museum'),
        monument: translate('attractions.category.monument'),
    };

    const handleGoogleMapsClick = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${attraction.coordinates.lat},${attraction.coordinates.lng}`;
        window.open(url, '_blank');
    };

    const handleBook = () => {
        const whatsAppNumber = '+201234567890';
        const message = `Hi, I would like to book a visit to ${attraction.name.en}`;
        window.open(`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const name = getAttractionName(attraction, language);
    const description = getAttractionDescription(attraction, language);
    const highlights = getAttractionHighlights(attraction, language);
    const tips = getAttractionTips(attraction, language);
    const openingHours = getAttractionOpeningHours(attraction, language);

    return (
        <div className="min-h-screen py-6 md:py-10">
            <div className="container mx-auto px-4">
                {/* Back Button */}
                <Link
                    to="/attractions"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground 
                             transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                    <span>{translate('attractions.backToList')}</span>
                </Link>

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
                                       bg-primary/10 text-primary text-sm font-medium capitalize">
                            {categoryLabels[attraction.category]}
                        </span>
                        <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <MapPin className="w-4 h-4" />
                            <span>Aswan, Egypt</span>
                        </div>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                        {name}
                    </h1>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Gallery & Description */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <ImageGallery
                            images={attraction.images}
                            alt={name}
                            className="w-full"
                        />

                        {/* Description */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                            <h2 className="text-xl font-bold text-card-foreground mb-4">
                                {translate('attractions.about')}
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {description}
                            </p>
                        </div>

                        {/* Highlights */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                            <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
                                <Star className="w-5 h-5 text-amber-500" />
                                {translate('attractions.highlights')}
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {highlights.map((highlight, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r 
                                                 from-amber-500/10 to-orange-500/10 border border-amber-500/20"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center 
                                                      justify-center flex-shrink-0 text-amber-600 dark:text-amber-400 
                                                      font-bold">
                                            {index + 1}
                                        </div>
                                        <p className="text-card-foreground">{highlight}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Tips */}
                        <div className="p-6 md:p-8 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 
                                      border border-blue-500/20">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center 
                                              justify-center flex-shrink-0">
                                    <Lightbulb className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-card-foreground mb-2">
                                        {translate('attractions.tips')}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {tips}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                            <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary" />
                                {translate('attractions.viewOnMap')}
                            </h2>
                            <MapComponent
                                attractions={[attraction]}
                                fitAllMarkers={false}
                                zoom={14}
                                center={[attraction.coordinates.lat, attraction.coordinates.lng]}
                            />
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6">
                        {/* Sticky Booking Card */}
                        <div className="lg:sticky lg:top-24">
                            <div className="bg-card rounded-2xl border border-border p-6 shadow-lg space-y-6">
                                {/* Quick Info */}
                                <div className="space-y-4">
                                    {/* Opening Hours */}
                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground font-medium mb-1">
                                                {translate('attractions.openingHours')}
                                            </p>
                                            <p className="text-sm text-card-foreground">
                                                {openingHours}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Ticket Prices */}
                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Ticket className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground font-medium mb-1">
                                                {translate('attractions.ticketPrice')}
                                            </p>
                                            <p className="text-sm text-card-foreground">
                                                {translate('attractions.adults')}: {attraction.ticketPrice.adults} {attraction.ticketPrice.currency}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {translate('attractions.children')}: {attraction.ticketPrice.children} {attraction.ticketPrice.currency}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Duration */}
                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <Timer className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground font-medium mb-1">
                                                {translate('attractions.duration')}
                                            </p>
                                            <p className="text-sm text-card-foreground">
                                                {attraction.duration}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    <Button
                                        onClick={handleBook}
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 
                                                 hover:from-amber-600 hover:to-orange-600 text-white border-0 
                                                 text-lg py-6"
                                    >
                                        {translate('attractions.bookNow')}
                                    </Button>
                                    <Button
                                        onClick={handleGoogleMapsClick}
                                        variant="outline"
                                        size="lg"
                                        className="w-full"
                                    >
                                        <MapPin className="w-4 h-4 me-2" />
                                        {translate('attractions.viewOnMap')}
                                        <ExternalLink className="w-3 h-3 ms-2" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
