import type { Attraction } from '../../data/attractions';
import { getAttractionName, getAttractionDescription } from '../../data/attractions';
import { useLanguage } from '../../contexts/LanguageContext';
import { MapPin, Clock, Ticket, Camera } from 'lucide-react';
import { Button } from './button';

interface AttractionCardProps {
    attraction: Attraction;
    onLearnMore?: () => void;
    onBook?: () => void;
}

export const AttractionCard = ({ attraction, onLearnMore, onBook }: AttractionCardProps) => {
    const { language, translate } = useLanguage();

    const categoryLabels: Record<Attraction['category'], string> = {
        temple: translate('attractions.category.temple'),
        island: translate('attractions.category.island'),
        museum: translate('attractions.category.museum'),
        monument: translate('attractions.category.monument'),
    };

    return (
        <div className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
                    transition-all duration-300 border border-border hover:border-primary/30
                    transform hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                    src={attraction.images[0]}
                    alt={getAttractionName(attraction, language)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 start-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full 
                                   bg-white/90 dark:bg-black/70 text-foreground text-xs font-medium capitalize
                                   backdrop-blur-sm">
                        {categoryLabels[attraction.category]}
                    </span>
                </div>

                {/* Image count badge */}
                {attraction.images.length > 1 && (
                    <div className="absolute top-4 end-4 bg-black/60 text-white text-xs px-2 py-1 
                                  rounded-full backdrop-blur-sm flex items-center gap-1">
                        <span><Camera className="w-4 h-4" /></span>
                        <span>{attraction.images.length}</span>
                    </div>
                )}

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
                    {getAttractionName(attraction, language)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                    {getAttractionDescription(attraction, language)}
                </p>

                {/* Quick Info */}
                <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{attraction.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Ticket className="w-3.5 h-3.5" />
                        <span>{attraction.ticketPrice.adults} {attraction.ticketPrice.currency}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <Button
                        onClick={onLearnMore}
                        variant="outline"
                        className="flex-1 text-sm"
                    >
                        {translate('attractions.learnMore')}
                    </Button>
                    <Button
                        onClick={onBook}
                        className="flex-1 text-sm bg-gradient-to-r from-amber-500 to-orange-500 
                       hover:from-amber-600 hover:to-orange-600 text-white border-0"
                    >
                        {translate('attractions.bookNow')}
                    </Button>
                </div>
            </div>
        </div>
    );
};
