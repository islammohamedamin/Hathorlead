import type { Language } from '../i18n/i18n';

export type TransportationType = 'boat' | 'car';
export type TripType = 'historical' | 'adventure' | 'relaxation';
export type DurationOption = '1day' | '2days' | '3+days';

export interface Trip {
    id: string;
    name: {
        en: string;
        ar: string;
        zh: string;
    };
    description: {
        en: string;
        ar: string;
        zh: string;
    };
    images: string[];
    transportationTypes: TransportationType[];
    tripTypes: TripType[];
    durationOptions: DurationOption[];
    coordinates: {
        lat: number;
        lng: number;
    };
    price: {
        base: number;
        currency: string;
    };
}

export const trips: Trip[] = [
    {
        id: 'nubian-village-tour',
        name: {
            en: 'Nubian Village Experience',
            ar: 'تجربة القرية النوبية',
            zh: '努比亚村庄体验',
        },
        description: {
            en: 'Immerse yourself in the vibrant culture of the Nubian people. Visit colorful villages, enjoy traditional hospitality, taste authentic Nubian cuisine, and learn about their rich heritage and customs. A perfect blend of cultural immersion and scenic beauty along the Nile.',
            ar: 'انغمس في الثقافة النابضة بالحياة للشعب النوبي. قم بزيارة القرى الملونة واستمتع بالضيافة التقليدية وتذوق المأكولات النوبية الأصيلة وتعرف على تراثهم وعاداتهم الغنية. مزيج مثالي من الانغماس الثقافي والجمال الطبيعي على طول النيل.',
            zh: '沉浸在努比亚人民充满活力的文化中。参观色彩缤纷的村庄，享受传统的热情款待，品尝正宗的努比亚美食，了解他们丰富的遗产和习俗。文化沉浸与尼罗河沿岸风景之美的完美结合。',
        },
        images: [
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
        ],
        transportationTypes: ['boat', 'car'],
        tripTypes: ['historical', 'relaxation'],
        durationOptions: ['1day', '2days'],
        coordinates: {
            lat: 24.0889,
            lng: 32.8998,
        },
        price: {
            base: 150,
            currency: 'USD',
        },
    },
    {
        id: 'philae-felucca-adventure',
        name: {
            en: 'Philae Temple & Felucca Sailing',
            ar: 'معبد فيلة ورحلة الفلوكة',
            zh: '菲莱神庙与三桅帆船之旅',
        },
        description: {
            en: 'Discover the majestic Philae Temple dedicated to the goddess Isis, followed by a serene felucca sailing experience on the Nile. Watch the sunset paint the ancient monuments golden as you glide past botanical gardens and granite formations.',
            ar: 'اكتشف معبد فيلة الرائع المكرس للإلهة إيزيس، يتبعه تجربة إبحار هادئة على المركب الشراعي (الفلوكة) في النيل. شاهد غروب الشمس يلون المعالم القديمة بالذهب بينما تنزلق بجانب الحدائق النباتية والتكوينات الجرانيتية.',
            zh: '探索供奉伊西斯女神的雄伟菲莱神庙，然后在尼罗河上体验宁静的三桅帆船航行。看着日落将古老的纪念碑染成金色，您将滑过植物园和花岗岩地层。',
        },
        images: [
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
        ],
        transportationTypes: ['boat'],
        tripTypes: ['historical', 'relaxation'],
        durationOptions: ['1day', '2days', '3+days'],
        coordinates: {
            lat: 24.0247,
            lng: 32.8847,
        },
        price: {
            base: 120,
            currency: 'USD',
        },
    },
    {
        id: 'desert-safari-adventure',
        name: {
            en: 'Western Desert Safari',
            ar: 'سفاري الصحراء الغربية',
            zh: '西部沙漠探险',
        },
        description: {
            en: 'Embark on an exhilarating desert adventure through the stunning landscapes of the Western Desert. Experience dune bashing, camel rides, visit ancient rock inscriptions, and camp under a blanket of stars. An unforgettable adventure for thrill-seekers.',
            ar: 'انطلق في مغامرة صحراوية مثيرة عبر المناظر الطبيعية الخلابة للصحراء الغربية. جرب القيادة على الكثبان الرملية وركوب الجمال وزيارة النقوش الصخرية القديمة والتخييم تحت سماء مرصعة بالنجوم. مغامرة لا تُنسى لعشاق الإثارة.',
            zh: '踏上穿越西部沙漠壮丽景观的激动人心的沙漠探险之旅。体验沙丘越野、骑骆驼、参观古代岩石铭文，并在繁星点点的夜空下露营。对于寻求刺激者来说，这是一次难忘的冒险。',
        },
        images: [
            'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
        ],
        transportationTypes: ['car'],
        tripTypes: ['adventure'],
        durationOptions: ['2days', '3+days'],
        coordinates: {
            lat: 23.9500,
            lng: 32.7500,
        },
        price: {
            base: 250,
            currency: 'USD',
        },
    },
    {
        id: 'abu-simbel-day-trip',
        name: {
            en: 'Abu Simbel Day Expedition',
            ar: 'رحلة أبو سمبل اليومية',
            zh: '阿布辛贝一日游',
        },
        description: {
            en: 'Journey to the magnificent Abu Simbel temples, one of Egypt\'s most awe-inspiring UNESCO World Heritage sites. Marvel at the colossal statues of Ramesses II and explore the Temple of Hathor. An early morning departure rewards you with stunning desert sunrise views.',
            ar: 'سافر إلى معابد أبو سمبل الرائعة، أحد أكثر مواقع التراث العالمي لليونسكو إثارة للإعجاب في مصر. تأمل التماثيل الضخمة لرمسيس الثاني واستكشف معبد حتحور. المغادرة في الصباح الباكر تكافئك بمناظر شروق الشمس الصحراوية المذهلة.',
            zh: '前往雄伟的阿布辛贝神庙，这是埃及最令人敬畏的联合国教科文组织世界遗产之一。惊叹于拉美西斯二世的巨大雕像，探索哈索尔神庙。清晨出发，您将欣赏到令人惊叹的沙漠日出美景。',
        },
        images: [
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
        ],
        transportationTypes: ['car'],
        tripTypes: ['historical'],
        durationOptions: ['1day'],
        coordinates: {
            lat: 22.3372,
            lng: 31.6258,
        },
        price: {
            base: 180,
            currency: 'USD',
        },
    },
];

// Helper function to get trip name by language
export const getTripName = (trip: Trip, lang: Language): string => {
    return trip.name[lang] || trip.name.en;
};

// Helper function to get trip description by language
export const getTripDescription = (trip: Trip, lang: Language): string => {
    return trip.description[lang] || trip.description.en;
};

// Filter trips by trip type
export const filterTripsByType = (type: TripType | 'all'): Trip[] => {
    if (type === 'all') return trips;
    return trips.filter(trip => trip.tripTypes.includes(type));
};

// Get unique trip types
export const getTripTypes = (): TripType[] => {
    return ['historical', 'adventure', 'relaxation'];
};
