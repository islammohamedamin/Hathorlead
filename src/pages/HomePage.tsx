import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, MapPin, Sparkles, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { AttractionCard } from '../components/ui/AttractionCard';
import { ShoppingCard } from '../components/ui/ShoppingCard';
import { attractions } from '../data/attractions';
import { shoppingPlaces, type ShoppingPlace } from '../data/shopping';
import { Button } from '../components/ui/button';
import { VisitCounter } from '../components/ui/VisitCounter';
import { type Attraction } from '../data/attractions';

export const HomePage = () => {
    const { translate } = useLanguage();
    const navigate = useNavigate();
    const featuredAttractions = attractions.slice(0, 3);
    const featuredShopping = shoppingPlaces.slice(0, 3);

    const handleLearnMore = (attraction: Attraction) => {
        // Navigate to the attraction detail page
        navigate(`/attractions/${attraction.id}`);
    };
    const handleBook = (attraction: Attraction) => {
        const whatsAppNumber = '+201128060361';
        const message = `Hi, I would like to book a visit to ${attraction.name.en}`;
        window.open(`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    const handleViewShoppingDetails = (place: ShoppingPlace) => {
        navigate(`/shopping/${place.id}`);
    };
    const handleGetDirections = (place: ShoppingPlace) => {
        const url = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates.lat},${place.coordinates.lng}`;
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1539768942893-daf53e448371?w=1920&q=80"
                        alt="Aswan"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
                </div>

                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 start-1/4 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 end-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>

                {/* Content */}
                <div className="relative z-10 container mx-auto px-4 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm 
                          border border-white/20 text-white/90 text-sm mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Discover Ancient Egypt</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                        {translate('hero.title')}
                    </h1>
                    <p className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-8 leading-relaxed">
                        {translate('hero.subtitle')}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/attractions">
                            <Button
                                size="lg"
                                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 
                           text-black border-0 text-lg px-8 py-6 rounded-xl shadow-xl hover:shadow-2xl 
                           transition-all duration-300 group"
                            >
                                {translate('hero.cta')}
                                <ArrowRight className="ms-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button
                                variant="outline"
                                size="lg"
                                className="text-black border-white/30 hover:bg-white/10 text-lg px-8 py-6 rounded-xl
                           backdrop-blur-sm"
                            >
                                {translate('nav.contact')}
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 start-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
                        <div className="w-1 h-2 bg-white/60 rounded-full animate-pulse" />
                    </div>
                </div>
            </section>

            {/* Welcome Section */}
            <section className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 
                            text-primary text-sm mb-6">
                            <Compass className="w-4 h-4" />
                            <span>{translate('footer.about')}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            {translate('home.welcome.title')}
                        </h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {translate('home.welcome.description')}
                        </p>
                    </div>
                </div>
            </section>

            {/* Featured Attractions */}
            <section className="py-16 md:py-24 bg-accent/30">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 
                            text-primary text-sm mb-6">
                            <MapPin className="w-4 h-4" />
                            <span>{translate('home.featured')}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                            {translate('attractions.title')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {featuredAttractions.map((attraction) => (
                            <AttractionCard
                                key={attraction.id}
                                attraction={attraction}
                                onLearnMore={() => handleLearnMore(attraction)}
                                onBook={() => handleBook(attraction)}
                            />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/attractions">
                            <Button
                                size="lg"
                                variant="outline"
                                className="group"
                            >
                                {translate('home.viewAll')}
                                <ArrowRight className="ms-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Shopping */}
            <section className="py-16 md:py-24 bg-background">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 
                            text-primary text-sm mb-6">
                            <ShoppingBag className="w-4 h-4" />
                            <span>{translate('home.featuredShopping')}</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                            {translate('shopping.title')}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {featuredShopping.map((place) => (
                            <ShoppingCard
                                key={place.id}
                                place={place}
                                onViewDetails={() => handleViewShoppingDetails(place)}
                                onGetDirections={() => handleGetDirections(place)}
                            />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/shopping">
                            <Button
                                size="lg"
                                variant="outline"
                                className="group"
                            >
                                {translate('home.viewAllShopping')}
                                <ArrowRight className="ms-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 bg-gradient-to-r from-amber-500 to-orange-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 start-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,white_0%,transparent_50%)]" />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                        {translate('cta.title')}
                    </h2>
                    <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
                        {translate('cta.description')}
                    </p>
                    <Link to="/contact">
                        <Button
                            size="lg"
                            className="bg-white text-orange-600 hover:bg-white/90 text-lg px-8 py-6 rounded-xl shadow-xl"
                        >
                            {translate('cta.button')}
                            <ArrowRight className="ms-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </section>
            <VisitCounter />
        </div>
    );
};
