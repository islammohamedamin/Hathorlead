import type { ShoppingPlace } from '../../data/shopping';
import { getShoppingName, getShoppingDescription, getShoppingOpeningHours } from '../../data/shopping';
import { useLanguage } from '../../contexts/LanguageContext';
import { MapPin, Clock, ShoppingBag, Camera } from 'lucide-react';
import { Button } from './button';

interface ShoppingCardProps {
    place: ShoppingPlace;
    onViewDetails?: () => void;
    onGetDirections?: () => void;
}

export const ShoppingCard = ({ place, onViewDetails, onGetDirections }: ShoppingCardProps) => {
    const { language, translate } = useLanguage();

    const categoryLabels: Record<ShoppingPlace['category'], string> = {
        market: translate('shopping.category.market'),
        mall: translate('shopping.category.mall'),
        souvenir_shop: translate('shopping.category.souvenir_shop'),
    };

    return (
        <div className="group bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl 
                    transition-all duration-300 border border-border hover:border-primary/30
                    transform hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative h-48 sm:h-56 overflow-hidden">
                <img
                    src={place.images[0]}
                    alt={getShoppingName(place, language)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 start-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
                                   bg-white/90 dark:bg-black/70 text-foreground text-xs font-medium capitalize
                                   backdrop-blur-sm">
                        <ShoppingBag className="w-3.5 h-3.5" />
                        {categoryLabels[place.category]}
                    </span>
                </div>

                {/* Image count badge */}
                {place.images.length > 1 && (
                    <div className="absolute top-4 end-4 bg-black/60 text-white text-xs px-2 py-1 
                                  rounded-full backdrop-blur-sm flex items-center gap-1">
                        <span><Camera className="w-4 h-4" /></span>
                        <span>{place.images.length}</span>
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
                    {getShoppingName(place, language)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                    {getShoppingDescription(place, language)}
                </p>

                {/* Opening Hours */}
                <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="line-clamp-1">{getShoppingOpeningHours(place, language)}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <Button
                        onClick={onViewDetails}
                        variant="outline"
                        className="flex-1 text-sm"
                    >
                        {translate('shopping.viewDetails')}
                    </Button>
                    <Button
                        onClick={onGetDirections}
                        className="flex-1 text-sm bg-gradient-to-r from-amber-500 to-orange-500 
                       hover:from-amber-600 hover:to-orange-600 text-white border-0"
                    >
                        {translate('shopping.getDirections')}
                    </Button>
                </div>
            </div>
        </div>
    );
};
