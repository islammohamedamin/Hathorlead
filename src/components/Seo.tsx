import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { attractions } from '../data/attractions';

const SITE = 'Hathor - Discover Aswan';
const BASE_URL = 'https://islammohamedamin.github.io/Hathorlead';

const PAGES: Record<string, { title: string; description: string }> = {
    '/': {
        title: `${SITE} | Temples, Nubian Culture and Trips`,
        description: 'Plan your trip to Aswan, Egypt: temples like Philae and Abu Simbel, Elephantine Island, Nubian culture, souks and local trip booking by WhatsApp.',
    },
    '/attractions': {
        title: `Aswan Tourist Attractions: Temples, Islands and Museums | ${SITE}`,
        description: 'Explore Aswan attractions on a map: Philae Temple, Abu Simbel, Elephantine Island and more, with opening hours, tickets and visiting tips.',
    },
    '/shopping': {
        title: `Shopping in Aswan: Souks and Nubian Markets | ${SITE}`,
        description: 'Where to shop in Aswan: the souk, the old market and the Nubian Village bazaar for spices, crafts, jewelry and souvenirs.',
    },
    '/book-trip': {
        title: `Book a Trip in Aswan | ${SITE}`,
        description: 'Book a trip in Aswan, Egypt. Choose a tour and send your request by WhatsApp to a local guide.',
    },
    '/contact': {
        title: `Contact Us | ${SITE}`,
        description: 'Contact Hathor for help planning your visit to Aswan. Send a message or reach us on WhatsApp.',
    },
};

const setMeta = (selector: string, attr: string, value: string) => {
    document.head.querySelector(selector)?.setAttribute(attr, value);
};

export const Seo = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
        let page = PAGES[path] ?? PAGES['/'];

        const match = path.match(/^\/attractions\/(.+)$/);
        const attraction = match ? attractions.find((a) => a.id === match[1]) : undefined;
        if (attraction) {
            page = {
                title: `${attraction.name.en} | ${SITE}`,
                description: attraction.description.en.slice(0, 155),
            };
        }

        const url = `${BASE_URL}${path === '/' ? '/' : path + '/'}`;
        document.title = page.title;
        setMeta('meta[name="description"]', 'content', page.description);
        setMeta('link[rel="canonical"]', 'href', url);
        setMeta('meta[property="og:title"]', 'content', page.title);
        setMeta('meta[property="og:description"]', 'content', page.description);
        setMeta('meta[property="og:url"]', 'content', url);
        setMeta('meta[name="twitter:title"]', 'content', page.title);
        setMeta('meta[name="twitter:description"]', 'content', page.description);
    }, [pathname]);

    return null;
};
