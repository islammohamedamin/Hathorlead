import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

interface ImageGalleryProps {
    images: string[];
    alt: string;
    className?: string;
}

export const ImageGallery = ({ images, alt, className = '' }: ImageGalleryProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    const goToPrevious = useCallback(() => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }, [images.length]);

    const goToNext = useCallback(() => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, [images.length]);

    const openLightbox = () => setIsLightboxOpen(true);
    const closeLightbox = () => setIsLightboxOpen(false);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isLightboxOpen) return;

            switch (e.key) {
                case 'ArrowLeft':
                    goToPrevious();
                    break;
                case 'ArrowRight':
                    goToNext();
                    break;
                case 'Escape':
                    closeLightbox();
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isLightboxOpen, goToPrevious, goToNext]);

    // Prevent body scroll when lightbox is open
    useEffect(() => {
        if (isLightboxOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isLightboxOpen]);

    if (images.length === 0) return null;

    return (
        <>
            {/* Main Gallery */}
            <div className={`relative ${className}`}>
                {/* Main Image */}
                <div
                    className="relative aspect-[16/10] rounded-xl overflow-hidden cursor-pointer group"
                    onClick={openLightbox}
                >
                    <img
                        src={images[currentIndex]}
                        alt={`${alt} - ${currentIndex + 1}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-black/80 rounded-full p-3">
                            <ZoomIn className="w-6 h-6 text-foreground" />
                        </div>
                    </div>

                    {/* Image counter */}
                    <div className="absolute bottom-4 end-4 bg-black/60 text-white text-sm px-3 py-1 rounded-full backdrop-blur-sm">
                        {currentIndex + 1} / {images.length}
                    </div>
                </div>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                            className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-black/80 
                                     shadow-lg flex items-center justify-center text-foreground 
                                     hover:bg-white dark:hover:bg-black transition-all duration-200 hover:scale-110"
                            aria-label="Previous image"
                        >
                            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); goToNext(); }}
                            className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 dark:bg-black/80 
                                     shadow-lg flex items-center justify-center text-foreground 
                                     hover:bg-white dark:hover:bg-black transition-all duration-200 hover:scale-110"
                            aria-label="Next image"
                        >
                            <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                        </button>
                    </>
                )}

                {/* Thumbnails */}
                {images.length > 1 && (
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
                        {images.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden 
                                          border-2 transition-all duration-200 ${index === currentIndex
                                        ? 'border-primary ring-2 ring-primary/30'
                                        : 'border-transparent hover:border-primary/50 opacity-70 hover:opacity-100'
                                    }`}
                            >
                                <img
                                    src={image}
                                    alt={`${alt} thumbnail ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
                    onClick={closeLightbox}
                >
                    {/* Close button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 end-4 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 
                                 flex items-center justify-center text-white transition-colors duration-200"
                        aria-label="Close lightbox"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    {/* Image counter */}
                    <div className="absolute top-4 start-1/2 -translate-x-1/2 text-white text-lg font-medium">
                        {currentIndex + 1} / {images.length}
                    </div>

                    {/* Main lightbox image */}
                    <div
                        className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center group/lightbox"
                        onClick={(e) => {
                            e.stopPropagation();
                            goToNext();
                        }}
                    >
                        <img
                            src={images[currentIndex]}
                            alt={`${alt} - ${currentIndex + 1}`}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg cursor-pointer transition-opacity duration-300 group-active/lightbox:opacity-90"
                        />

                        {/* Invisible touch areas for better mobile navigation */}
                        <div className="absolute inset-y-0 start-0 w-1/4 cursor-pointer" onClick={(e) => { e.stopPropagation(); goToPrevious(); }} />
                        <div className="absolute inset-y-0 end-0 w-3/4 cursor-pointer" />
                    </div>

                    {/* Navigation Arrows */}
                    {images.length > 1 && (
                        <>
                            <button
                                onClick={(e) => { e.stopPropagation(); goToPrevious(); }}
                                className="absolute start-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full 
                                         bg-white/10 hover:bg-white/20 flex items-center justify-center 
                                         text-white transition-all duration-200"
                                aria-label="Previous image"
                            >
                                <ChevronLeft className="w-8 h-8 rtl:rotate-180" />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); goToNext(); }}
                                className="absolute end-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full 
                                         bg-white/10 hover:bg-white/20 flex items-center justify-center 
                                         text-white transition-all duration-200"
                                aria-label="Next image"
                            >
                                <ChevronRight className="w-8 h-8 rtl:rotate-180" />
                            </button>
                        </>
                    )}

                    {/* Thumbnail strip */}
                    {images.length > 1 && (
                        <div
                            className="absolute bottom-4 start-1/2 -translate-x-1/2 flex gap-2 px-4 py-2 
                                     bg-black/50 rounded-full backdrop-blur-sm"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-200 ${index === currentIndex
                                        ? 'bg-white scale-125'
                                        : 'bg-white/40 hover:bg-white/70'
                                        }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </>
    );
};
