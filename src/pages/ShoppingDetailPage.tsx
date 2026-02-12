import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    MapPin, Clock, ShoppingBag,
    ArrowLeft, ExternalLink
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import {
    shoppingPlaces,
    getShoppingName,
    getShoppingDescription,
    getShoppingOpeningHours,
    type ShoppingPlace
} from '../data/shopping';
import { Button } from '../components/ui/button';
import { ShoppingMapComponent } from '../components/ui/ShoppingMapComponent';
import { ImageGallery } from '../components/ui/ImageGallery';

export const ShoppingDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { language, translate } = useLanguage();
    const [place, setPlace] = useState<ShoppingPlace | null>(null);

    useEffect(() => {
        const found = shoppingPlaces.find(p => p.id === id);
        if (found) {
            setPlace(found);
        } else {
            // Redirect to shopping page if not found
            navigate('/shopping');
        }
    }, [id, navigate]);

    if (!place) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
            </div>
        );
    }

    const categoryLabels: Record<ShoppingPlace['category'], string> = {
        market: translate('shopping.category.market'),
        mall: translate('shopping.category.mall'),
        souvenir_shop: translate('shopping.category.souvenir_shop'),
    };

    const handleGoogleMapsClick = () => {
        const url = `https://www.google.com/maps/search/?api=1&query=${place.coordinates.lat},${place.coordinates.lng}`;
        window.open(url, '_blank');
    };

    const handleGetDirections = () => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`;
        window.open(url, '_blank');
    };

    const name = getShoppingName(place, language);
    const description = getShoppingDescription(place, language);
    const openingHours = getShoppingOpeningHours(place, language);

    return (
        <div className="min-h-screen py-6 md:py-10">
            <div className="container mx-auto px-4">
                {/* Back Button */}
                <Link
                    to="/shopping"
                    className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground 
                             transition-colors mb-6 group"
                >
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 rtl:rotate-180 rtl:group-hover:translate-x-1" />
                    <span>{translate('shopping.backToList')}</span>
                </Link>

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full 
                                       bg-primary/10 text-primary text-sm font-medium capitalize">
                            <ShoppingBag className="w-4 h-4" />
                            {categoryLabels[place.category]}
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
                            images={place.images}
                            alt={name}
                            className="w-full"
                        />

                        {/* Description */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                            <h2 className="text-xl font-bold text-card-foreground mb-4">
                                {translate('shopping.about')}
                            </h2>
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                {description}
                            </p>
                        </div>

                        {/* Map */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
                            <h2 className="text-xl font-bold text-card-foreground mb-4 flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-primary" />
                                {translate('shopping.viewOnMap')}
                            </h2>
                            <ShoppingMapComponent
                                places={[place]}
                                fitAllMarkers={false}
                                zoom={15}
                                center={[place.coordinates.lat, place.coordinates.lng]}
                            />
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="space-y-6">
                        {/* Sticky Info Card */}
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
                                                {translate('shopping.openingHours')}
                                            </p>
                                            <p className="text-sm text-card-foreground">
                                                {openingHours}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Category */}
                                    <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <ShoppingBag className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground font-medium mb-1">
                                                {translate('shopping.category')}
                                            </p>
                                            <p className="text-sm text-card-foreground capitalize">
                                                {categoryLabels[place.category]}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    <Button
                                        onClick={handleGetDirections}
                                        size="lg"
                                        className="w-full bg-gradient-to-r from-amber-500 to-orange-500 
                                                 hover:from-amber-600 hover:to-orange-600 text-white border-0 
                                                 text-lg py-6"
                                    >
                                        {translate('shopping.getDirections')}
                                    </Button>
                                    <Button
                                        onClick={handleGoogleMapsClick}
                                        variant="outline"
                                        size="lg"
                                        className="w-full"
                                    >
                                        <MapPin className="w-4 h-4 me-2" />
                                        {translate('shopping.viewOnMap')}
                                        <ExternalLink className="w-3 h-3 ms-2" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        className="w-full opacity-60 cursor-not-allowed"
                                        disabled
                                    >
                                        {translate('shopping.shopOnline')} ({translate('shopping.comingSoon')})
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
