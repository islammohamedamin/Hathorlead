import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Map, Sparkles, Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { AttractionCard } from '../components/ui/AttractionCard';
import { MapComponent } from '../components/ui/MapComponent';
import { filterAttractionsByCategory, type Attraction } from '../data/attractions';

type CategoryFilter = Attraction['category'] | 'all';

export const AttractionsPage = () => {
    const { translate } = useLanguage();
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

    const filteredAttractions = filterAttractionsByCategory(selectedCategory);

    const categories: { key: CategoryFilter; label: string }[] = [
        { key: 'all', label: translate('attractions.filter.all') },
        { key: 'temple', label: translate('attractions.category.temple') },
        { key: 'island', label: translate('attractions.category.island') },
        { key: 'museum', label: translate('attractions.category.museum') },
        { key: 'monument', label: translate('attractions.category.monument') },
    ];

    const handleLearnMore = (attraction: Attraction) => {
        // Navigate to the attraction detail page
        navigate(`/attractions/${attraction.id}`);
    };

    const handleBook = (attraction: Attraction) => {
        const whatsAppNumber = '+201234567890';
        const message = `Hi, I would like to book a visit to ${attraction.name.en}`;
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
                        {translate('attractions.title')}
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {translate('attractions.subtitle')}
                    </p>
                </div>

                {/* Category Filters */}
                <section className="mb-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Filter className="w-5 h-5 text-primary" />
                        </div>
                        <h2 className="text-lg font-semibold text-foreground">
                            {translate('attractions.filter.all')} Categories
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category.key}
                                onClick={() => setSelectedCategory(category.key)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                                          ${selectedCategory === category.key
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                                    }`}
                            >
                                {category.label}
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
                            {translate('attractions.map.title')}
                        </h2>
                    </div>
                    <MapComponent attractions={filteredAttractions} />
                </section>

                {/* Attractions Grid */}
                <section>
                    <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Sparkles className="w-5 h-5 text-primary" />
                            </div>
                            <h2 className="text-xl md:text-2xl font-bold text-foreground">
                                {translate('attractions.title')}
                            </h2>
                        </div>
                        <span className="text-sm text-muted-foreground">
                            {filteredAttractions.length} {filteredAttractions.length === 1 ? 'attraction' : 'attractions'}
                        </span>
                    </div>

                    {filteredAttractions.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {filteredAttractions.map((attraction) => (
                                <AttractionCard
                                    key={attraction.id}
                                    attraction={attraction}
                                    onLearnMore={() => handleLearnMore(attraction)}
                                    onBook={() => handleBook(attraction)}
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
                                No attractions found in this category.
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};
