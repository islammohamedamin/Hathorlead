import type { Language } from '../i18n/i18n';

export interface ShoppingPlace {
    id: string;
    category: 'market' | 'mall' | 'souvenir_shop';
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
    openingHours: {
        en: string;
        ar: string;
        zh: string;
    };
    coordinates: {
        lat: number;
        lng: number;
    };
}

export const shoppingPlaces: ShoppingPlace[] = [
    {
        id: 'aswan-souk',
        category: 'market',
        name: {
            en: 'Aswan Souk',
            ar: 'سوق أسوان',
            zh: '阿斯旺集市',
        },
        description: {
            en: 'The famous Aswan Souk is a vibrant traditional market stretching along Sharia al-Souq. Here you can find authentic Nubian crafts, colorful spices, perfume oils, traditional clothing, and handmade jewelry. The market offers an authentic Egyptian shopping experience with friendly vendors and opportunities to practice your bargaining skills.',
            ar: 'سوق أسوان الشهير هو سوق تقليدي نابض بالحياة يمتد على طول شارع السوق. هنا يمكنك العثور على الحرف النوبية الأصيلة والتوابل الملونة وزيوت العطور والملابس التقليدية والمجوهرات المصنوعة يدوياً. يقدم السوق تجربة تسوق مصرية أصيلة مع بائعين ودودين وفرص لممارسة مهارات المساومة.',
            zh: '著名的阿斯旺集市是一个充满活力的传统市场，沿着苏克街延伸。在这里，您可以找到正宗的努比亚手工艺品、五颜六色的香料、香水油、传统服装和手工珠宝。这个市场提供了一个真正的埃及购物体验，有友好的商贩，您可以练习讨价还价的技巧。',
        },
        images: [
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80',
            'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 9:00 AM - 10:00 PM (Closed on Fridays)',
            ar: 'يومياً: 9:00 صباحاً - 10:00 مساءً (مغلق يوم الجمعة)',
            zh: '每日:上午9:00 - 晚上10:00(周五休息)',
        },
        coordinates: {
            lat: 24.0889,
            lng: 32.8998,
        },
    },
    {
        id: 'old-market',
        category: 'market',
        name: {
            en: 'Old Market',
            ar: 'السوق القديم',
            zh: '老市场',
        },
        description: {
            en: 'The Old Market of Aswan is one of the most atmospheric markets in Upper Egypt. Walking through its narrow alleys, you\'ll discover an array of local goods including Egyptian cotton products, alabaster sculptures, papyrus paintings, and aromatic spices. The market has been a trading hub for centuries, maintaining its traditional charm.',
            ar: 'السوق القديم في أسوان هو واحد من أكثر الأسواق جاذبية في صعيد مصر. عند المشي في أزقته الضيقة، ستكتشف مجموعة من البضائع المحلية بما في ذلك منتجات القطن المصري والمنحوتات المرمرية ولوحات البردي والتوابل العطرية. كان السوق مركزاً تجارياً لعدة قرون، محافظاً على سحره التقليدي.',
            zh: '阿斯旺老市场是上埃及最具氛围的市场之一。漫步在狭窄的小巷中，您会发现各种当地商品，包括埃及棉制品、雪花石膏雕塑、纸莎草画和芳香香料。这个市场几百年来一直是贸易中心，保持着其传统魅力。',
        },
        images: [
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80',
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
            'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 8:00 AM - 9:00 PM',
            ar: 'يومياً: 8:00 صباحاً - 9:00 مساءً',
            zh: '每日:上午8:00 - 晚上9:00',
        },
        coordinates: {
            lat: 24.0910,
            lng: 32.8970,
        },
    },
    {
        id: 'nubian-village-bazaar',
        category: 'souvenir_shop',
        name: {
            en: 'Nubian Village Bazaar',
            ar: 'بازار القرية النوبية',
            zh: '努比亚村庄集市',
        },
        description: {
            en: 'Located in the colorful Nubian villages, this bazaar offers authentic handcrafted souvenirs made by local Nubian artisans. You\'ll find unique items such as traditional Nubian baskets, beaded jewelry, decorated pottery, and vibrant textiles. Supporting these local craftspeople helps preserve ancient Nubian traditions.',
            ar: 'يقع هذا البازار في القرى النوبية الملونة ويقدم هدايا تذكارية مصنوعة يدوياً أصيلة من قبل الحرفيين النوبيين المحليين. ستجد سلعاً فريدة مثل السلال النوبية التقليدية والمجوهرات المطرزة بالخرز والفخار المزخرف والمنسوجات النابضة بالحياة. دعم هؤلاء الحرفيين المحليين يساعد في الحفاظ على التقاليد النوبية القديمة.',
            zh: '这个集市位于色彩斑斓的努比亚村庄中，提供当地努比亚工匠手工制作的正宗纪念品。您可以找到独特的商品，如传统努比亚篮子、串珠珠宝、装饰陶器和色彩鲜艳的纺织品。支持这些当地工匠有助于保护古老的努比亚传统。',
        },
        images: [
            'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80',
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 10:00 AM - 6:00 PM',
            ar: 'يومياً: 10:00 صباحاً - 6:00 مساءً',
            zh: '每日:上午10:00 - 下午6:00',
        },
        coordinates: {
            lat: 24.0875,
            lng: 32.8869,
        },
    },
    {
        id: 'corniche-souvenir-shops',
        category: 'souvenir_shop',
        name: {
            en: 'Corniche Souvenir Shops',
            ar: 'محلات الهدايا التذكارية على الكورنيش',
            zh: '滨海路纪念品商店',
        },
        description: {
            en: 'Along the beautiful Nile Corniche, you\'ll find numerous souvenir shops offering a wide variety of Egyptian memorabilia. From miniature pyramids and pharaoh statues to papyrus scrolls and essential oils, these shops cater to tourists looking for keepsakes. Enjoy shopping with stunning views of the Nile River.',
            ar: 'على طول كورنيش النيل الجميل، ستجد العديد من محلات الهدايا التذكارية التي تقدم مجموعة متنوعة من التذكارات المصرية. من الأهرامات المصغرة وتماثيل الفراعنة إلى لفائف البردي والزيوت العطرية، تلبي هذه المحلات احتياجات السياح الباحثين عن تذكارات. استمتع بالتسوق مع مناظر خلابة لنهر النيل.',
            zh: '沿着美丽的尼罗河滨海路，您会发现许多纪念品商店，提供各种埃及纪念品。从微型金字塔和法老雕像到纸莎草卷轴和精油，这些商店为寻找纪念品的游客提供服务。在购物的同时欣赏尼罗河的壮丽景色。',
        },
        images: [
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
            'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80',
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 9:00 AM - 11:00 PM',
            ar: 'يومياً: 9:00 صباحاً - 11:00 مساءً',
            zh: '每日: 上午9:00 - 晚上11:00',
        },
        coordinates: {
            lat: 24.0920,
            lng: 32.9020,
        },
    },
    {
        id: 'aswan-mall',
        category: 'mall',
        name: {
            en: 'Aswan Mall',
            ar: 'أسوان مول',
            zh: '阿斯旺购物中心',
        },
        description: {
            en: 'Aswan Mall is a modern shopping center offering air-conditioned comfort with a variety of local and international brand stores. Perfect for those seeking a break from the heat, the mall features clothing shops, electronics stores, a food court, and entertainment facilities. It provides a contemporary shopping experience in the heart of Aswan.',
            ar: 'أسوان مول هو مركز تسوق حديث يوفر راحة مكيفة الهواء مع مجموعة متنوعة من المتاجر المحلية والعالمية. مثالي لأولئك الذين يبحثون عن استراحة من الحرارة، يضم المول محلات ملابس ومتاجر إلكترونيات ومنطقة طعام ومرافق ترفيهية. يوفر تجربة تسوق معاصرة في قلب أسوان.',
            zh: '阿斯旺购物中心是一个现代化的购物中心，提供空调舒适环境和各种本地及国际品牌商店。对于那些想要躲避炎热的人来说，这里是完美的选择，购物中心有服装店、电子产品店、美食广场和娱乐设施。它在阿斯旺市中心提供了一种当代购物体验。',
        },
        images: [
            'https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=800&q=80',
            'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800&q=80',
            'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 10:00 AM - 11:00 PM',
            ar: 'يومياً: 10:00 صباحاً - 11:00 مساءً',
            zh: '每日: 上午10:00 - 晚上11:00',
        },
        coordinates: {
            lat: 24.0950,
            lng: 32.9050,
        },
    },
];

// Helper function to get shopping place name by language
export const getShoppingName = (place: ShoppingPlace, lang: Language): string => {
    return place.name[lang] || place.name.en;
};

// Helper function to get shopping place description by language
export const getShoppingDescription = (place: ShoppingPlace, lang: Language): string => {
    return place.description[lang] || place.description.en;
};

// Helper function to get shopping place opening hours by language
export const getShoppingOpeningHours = (place: ShoppingPlace, lang: Language): string => {
    return place.openingHours[lang] || place.openingHours.en;
};

// Get unique categories
export const getShoppingCategories = (): ShoppingPlace['category'][] => {
    return ['market', 'mall', 'souvenir_shop'];
};

// Filter shopping places by category
export const filterShoppingByCategory = (category: ShoppingPlace['category'] | 'all'): ShoppingPlace[] => {
    if (category === 'all') return shoppingPlaces;
    return shoppingPlaces.filter(p => p.category === category);
};
