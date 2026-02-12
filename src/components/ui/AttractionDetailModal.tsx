import { useEffect } from 'react';
import { X, Clock, Ticket, Timer, Star, Lightbulb, MapPin, ExternalLink } from 'lucide-react';
import type { Attraction } from '../../data/attractions';
import {
    getAttractionName,
    getAttractionDescription,
    getAttractionHighlights,
    getAttractionTips,
    getAttractionOpeningHours
} from '../../data/attractions';
import { useLanguage } from '../../contexts/LanguageContext';
import { ImageGallery } from './ImageGallery';
import { Button } from './button';

interface AttractionDetailModalProps {
    attraction: Attraction | null;
    isOpen: boolean;
    onClose: () => void;
    onBook?: (attraction: Attraction) => void;
}

export const AttractionDetailModal = ({
    attraction,
    isOpen,
    onClose,
    onBook
}: AttractionDetailModalProps) => {
    const { language, translate } = useLanguage();

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            window.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            window.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    if (!isOpen || !attraction) return null;

    const name = getAttractionName(attraction, language);
    const description = getAttractionDescription(attraction, language);
    const highlights = getAttractionHighlights(attraction, language);
    const tips = getAttractionTips(attraction, language);
    const openingHours = getAttractionOpeningHours(attraction, language);

    const categoryLabels = {
        temple: translate('attractions.category.temple'),
        island: translate('attractions.category.island'),
        museum: translate('attractions.category.museum'),
        monument: translate('attractions.category.monument'),
    };

    const handleGoogleMapsClick = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${attraction.coordinates.lat},${attraction.coordinates.lng}`;
        window.open(url, '_blank');
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 md:p-8"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl bg-card rounded-2xl shadow-2xl my-4 md:my-8 
                          animate-in fade-in slide-in-from-top-2"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute -top-3 -end-3 md:top-4 md:end-4 z-10 w-10 h-10 rounded-full 
                             bg-card shadow-lg flex items-center justify-center text-muted-foreground
                             hover:text-foreground hover:bg-accent transition-colors duration-200"
                    aria-label={translate('attractions.close')}
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Gallery Section */}
                <div className="p-4 md:p-6 pb-0">
                    <ImageGallery
                        images={attraction.images}
                        alt={name}
                    />
                </div>

                {/* Content Section */}
                <div className="p-4 md:p-6 space-y-6">
                    {/* Header */}
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
                                           bg-primary/10 text-primary text-xs font-medium capitalize">
                                {categoryLabels[attraction.category]}
                            </span>
                            <button
                                onClick={handleGoogleMapsClick}
                                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
                                         bg-secondary text-secondary-foreground text-xs font-medium
                                         hover:bg-secondary/80 transition-colors"
                            >
                                <MapPin className="w-3 h-3" />
                                <span>{translate('attractions.viewOnMap')}</span>
                                <ExternalLink className="w-3 h-3" />
                            </button>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-card-foreground">
                            {name}
                        </h2>
                    </div>

                    {/* Quick Info Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Opening Hours */}
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Clock className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground font-medium mb-1">
                                    {translate('attractions.openingHours')}
                                </p>
                                <p className="text-sm text-card-foreground">
                                    {openingHours}
                                </p>
                            </div>
                        </div>

                        {/* Ticket Prices */}
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Ticket className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground font-medium mb-1">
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
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/50">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Timer className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground font-medium mb-1">
                                    {translate('attractions.duration')}
                                </p>
                                <p className="text-sm text-card-foreground">
                                    {attraction.duration}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-semibold text-card-foreground mb-2">
                            {translate('attractions.about')}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            {description}
                        </p>
                    </div>

                    {/* Highlights */}
                    <div>
                        <h3 className="text-lg font-semibold text-card-foreground mb-3 flex items-center gap-2">
                            <Star className="w-5 h-5 text-amber-500" />
                            {translate('attractions.highlights')}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {highlights.map((highlight, index) => (
                                <div
                                    key={index}
                                    className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r 
                                             from-amber-500/10 to-orange-500/10 border border-amber-500/20"
                                >
                                    <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center 
                                                  justify-center flex-shrink-0 text-amber-600 dark:text-amber-400 
                                                  text-xs font-bold">
                                        {index + 1}
                                    </div>
                                    <p className="text-sm text-card-foreground">{highlight}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tips */}
                    <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 
                                  border border-blue-500/20">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center 
                                          justify-center flex-shrink-0">
                                <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-card-foreground mb-1">
                                    {translate('attractions.tips')}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {tips}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <Button
                            onClick={onClose}
                            variant="outline"
                            className="flex-1"
                        >
                            {translate('attractions.close')}
                        </Button>
                        <Button
                            onClick={() => onBook?.(attraction)}
                            className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 
                                     hover:from-amber-600 hover:to-orange-600 text-white border-0"
                        >
                            {translate('attractions.bookNow')}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
