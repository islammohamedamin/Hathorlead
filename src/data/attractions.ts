import type { Language } from '../i18n/i18n';

export interface Attraction {
    id: string;
    category: 'temple' | 'island' | 'museum' | 'monument';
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
    ticketPrice: {
        adults: number;
        children: number;
        currency: string;
    };
    duration: string;
    highlights: {
        en: string[];
        ar: string[];
        zh: string[];
    };
    tips: {
        en: string;
        ar: string;
        zh: string;
    };
    coordinates: {
        lat: number;
        lng: number;
    };
}

export const attractions: Attraction[] = [
    {
        id: 'philae-temple',
        category: 'temple',
        name: {
            en: 'Philae Temple',
            ar: 'معبد فيلة',
            zh: '菲莱神庙',
        },
        description: {
            en: 'The Temple of Philae is an ancient temple complex dedicated to the goddess Isis. Located on Agilkia Island in the Nile, it showcases stunning Ptolemaic and Roman architecture. The temple was relocated from Philae Island to save it from the rising waters of Lake Nasser. This magnificent temple complex was a center of worship for the goddess Isis and features beautifully preserved reliefs and columns that tell stories of ancient Egyptian mythology.',
            ar: 'معبد فيلة هو مجمع معابد قديم مكرس للإلهة إيزيس. يقع على جزيرة أجيلكيا في النيل، ويعرض العمارة البطلمية والرومانية المذهلة. تم نقل المعبد من جزيرة فيلة لإنقاذه من مياه بحيرة ناصر المرتفعة. كان هذا المجمع المعبدي الرائع مركزاً لعبادة الإلهة إيزيس ويتميز بنقوش وأعمدة محفوظة بشكل جميل تروي قصص الأساطير المصرية القديمة.',
            zh: '菲莱神庙是一座古老的神庙建筑群，供奉伊西斯女神。它位于尼罗河的阿吉利卡岛上，展示了令人惊叹的托勒密和罗马建筑。该神庙从菲莱岛迁移至此，以免被纳赛尔湖上涨的水位淹没。这座宏伟的神庙建筑群是崇拜伊西斯女神的中心，拥有保存完好的浮雕和柱子，讲述着古埃及神话故事。',
        },
        images: [
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
            'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 7:00 AM - 5:00 PM (Winter) | 7:00 AM - 6:00 PM (Summer)',
            ar: 'يومياً: 7:00 صباحاً - 5:00 مساءً (شتاء) | 7:00 صباحاً - 6:00 مساءً (صيف)',
            zh: '每日：上午7:00 - 下午5:00（冬季）| 上午7:00 - 下午6:00（夏季）',
        },
        ticketPrice: {
            adults: 200,
            children: 100,
            currency: 'EGP',
        },
        duration: '2-3 hours',
        highlights: {
            en: [
                'Temple of Isis with stunning reliefs',
                'Kiosk of Trajan - iconic Roman structure',
                'Sound and Light Show at night',
                'Boat ride to the island included',
            ],
            ar: [
                'معبد إيزيس بنقوش مذهلة',
                'كشك تراجان - هيكل روماني أيقوني',
                'عرض الصوت والضوء ليلاً',
                'رحلة بالقارب إلى الجزيرة مشمولة',
            ],
            zh: [
                '拥有精美浮雕的伊西斯神庙',
                '图拉真亭 - 标志性罗马建筑',
                '夜间声光表演',
                '包含乘船前往岛屿',
            ],
        },
        tips: {
            en: 'Visit early morning or late afternoon to avoid crowds and heat. The Sound and Light Show in the evening is a magical experience not to be missed.',
            ar: 'قم بزيارة في الصباح الباكر أو في وقت متأخر بعد الظهر لتجنب الازدحام والحرارة. عرض الصوت والضوء في المساء تجربة سحرية لا ينبغي تفويتها.',
            zh: '建议清晨或傍晚参观以避开人群和高温。晚间的声光表演是不容错过的神奇体验。',
        },
        coordinates: {
            lat: 24.0247,
            lng: 32.8847,
        },
    },
    {
        id: 'abu-simbel',
        category: 'temple',
        name: {
            en: 'Abu Simbel Temples',
            ar: 'معابد أبو سمبل',
            zh: '阿布辛贝神庙',
        },
        description: {
            en: 'The Abu Simbel temples are two massive rock-cut temples built by Pharaoh Ramesses II. The Great Temple features four colossal statues of Ramesses II, each 20 meters high. The Sun Festival occurs twice a year when sunlight illuminates the inner sanctuary. These temples were carved out of the mountainside and relocated in the 1960s to save them from the rising waters of Lake Nasser, in one of the greatest archaeological engineering feats in history.',
            ar: 'معابد أبو سمبل هما معبدان ضخمان منحوتان في الصخر بناهما الفرعون رمسيس الثاني. يضم المعبد الكبير أربعة تماثيل ضخمة لرمسيس الثاني، يبلغ ارتفاع كل منها 20 متراً. يحدث مهرجان الشمس مرتين في السنة عندما يضيء ضوء الشمس الحرم الداخلي. تم نحت هذه المعابد من جانب الجبل ونقلها في الستينيات لإنقاذها من مياه بحيرة ناصر المرتفعة، في واحدة من أعظم إنجازات الهندسة الأثرية في التاريخ.',
            zh: '阿布辛贝神庙是法老拉美西斯二世建造的两座巨大的岩石神庙。大神庙有四座拉美西斯二世的巨型雕像，每座高20米。太阳节每年发生两次，届时阳光会照亮内殿。这些神庙是从山体中雕刻出来的，在1960年代被迁移以免受纳赛尔湖上涨水位的影响，这是历史上最伟大的考古工程壮举之一。',
        },
        images: [
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
            'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 5:00 AM - 6:00 PM',
            ar: 'يومياً: 5:00 صباحاً - 6:00 مساءً',
            zh: '每日：上午5:00 - 下午6:00',
        },
        ticketPrice: {
            adults: 255,
            children: 130,
            currency: 'EGP',
        },
        duration: '2-4 hours',
        highlights: {
            en: [
                'Four colossal statues of Ramesses II',
                'Temple of Hathor for Queen Nefertari',
                'Sun Festival (Feb 22 & Oct 22)',
                'UNESCO World Heritage Site',
            ],
            ar: [
                'أربعة تماثيل ضخمة لرمسيس الثاني',
                'معبد حتحور للملكة نفرتاري',
                'مهرجان الشمس (22 فبراير و 22 أكتوبر)',
                'موقع تراث عالمي لليونسكو',
            ],
            zh: [
                '四座拉美西斯二世巨型雕像',
                '献给王后奈费尔塔利的哈索尔神庙',
                '太阳节（2月22日和10月22日）',
                '联合国教科文组织世界遗产',
            ],
        },
        tips: {
            en: 'Book a day trip from Aswan (3-hour drive each way). Consider the Sun Festival dates for a unique experience. Bring sun protection as it can be very hot.',
            ar: 'احجز رحلة يومية من أسوان (3 ساعات ذهاباً). خذ بعين الاعتبار تواريخ مهرجان الشمس لتجربة فريدة. أحضر واقياً من الشمس لأن الجو قد يكون حاراً جداً.',
            zh: '从阿斯旺预订一日游（单程3小时车程）。考虑太阳节日期以获得独特体验。带上防晒用品，因为可能非常炎热。',
        },
        coordinates: {
            lat: 22.3372,
            lng: 31.6258,
        },
    },
    {
        id: 'elephantine-island',
        category: 'island',
        name: {
            en: 'Elephantine Island',
            ar: 'جزيرة الفنتين',
            zh: '象岛',
        },
        description: {
            en: 'Elephantine Island is a historic island in the Nile River at Aswan. It was an important trading post and religious center in ancient Egypt. The island features ruins of ancient temples, the Aswan Museum, and a Nilometer used to measure the Nile\'s flood levels. Walking through the Nubian villages on the island offers a glimpse into traditional life along the Nile, with colorful houses and friendly locals welcoming visitors.',
            ar: 'جزيرة الفنتين هي جزيرة تاريخية في نهر النيل في أسوان. كانت مركزاً تجارياً ودينياً مهماً في مصر القديمة. تضم الجزيرة أطلال المعابد القديمة ومتحف أسوان ومقياس النيل المستخدم لقياس مستويات فيضان النيل. يوفر المشي عبر القرى النوبية في الجزيرة لمحة عن الحياة التقليدية على طول النيل، مع منازل ملونة وسكان محليين ودودين يرحبون بالزوار.',
            zh: '象岛是阿斯旺尼罗河中的一座历史悠久的岛屿。它是古埃及重要的贸易站和宗教中心。岛上有古代神庙遗址、阿斯旺博物馆和用于测量尼罗河洪水水位的尼罗河水位计。漫步于岛上的努比亚村庄，可以一窥尼罗河沿岸的传统生活，五彩缤纷的房屋和友好的当地人欢迎游客的到来。',
        },
        images: [
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
        ],
        openingHours: {
            en: 'Island: 24/7 | Museum: 9:00 AM - 5:00 PM',
            ar: 'الجزيرة: على مدار الساعة | المتحف: 9:00 صباحاً - 5:00 مساءً',
            zh: '岛屿：全天候 | 博物馆：上午9:00 - 下午5:00',
        },
        ticketPrice: {
            adults: 80,
            children: 40,
            currency: 'EGP',
        },
        duration: '2-3 hours',
        highlights: {
            en: [
                'Ancient Nilometer dating back to Pharaonic times',
                'Aswan Museum with archaeological treasures',
                'Colorful Nubian villages',
                'Temple of Khnum ruins',
            ],
            ar: [
                'مقياس النيل القديم الذي يعود للعصر الفرعوني',
                'متحف أسوان بكنوزه الأثرية',
                'قرى نوبية ملونة',
                'أطلال معبد خنوم',
            ],
            zh: [
                '可追溯到法老时代的古代尼罗河水位计',
                '拥有考古珍品的阿斯旺博物馆',
                '色彩斑斓的努比亚村庄',
                '克努姆神庙遗址',
            ],
        },
        tips: {
            en: 'Take a local felucca boat to reach the island for an authentic experience. The Nubian villages are great for purchasing handmade crafts and enjoying traditional Nubian tea.',
            ar: 'استقل قارب فلوكة محلي للوصول إلى الجزيرة لتجربة أصيلة. القرى النوبية رائعة لشراء الحرف اليدوية والاستمتاع بالشاي النوبي التقليدي.',
            zh: '乘坐当地三桅帆船前往岛屿，体验原汁原味的旅程。努比亚村庄是购买手工艺品和品尝传统努比亚茶的好地方。',
        },
        coordinates: {
            lat: 24.0875,
            lng: 32.8869,
        },
    },
    {
        id: 'kom-ombo-temple',
        category: 'temple',
        name: {
            en: 'Kom Ombo Temple',
            ar: 'معبد كوم أمبو',
            zh: '科姆翁布神庙',
        },
        description: {
            en: 'Kom Ombo Temple is a unique double temple dedicated to two deities: Sobek, the crocodile god, and Horus, the falcon god. Located on a bend in the Nile, it features two parallel sanctuaries and well-preserved reliefs depicting ancient Egyptian rituals and medical practices. The temple is particularly famous for its ancient surgical instruments carved in stone and its on-site crocodile museum housing mummified crocodiles.',
            ar: 'معبد كوم أمبو هو معبد مزدوج فريد مكرس لإلهين: سوبك، إله التماسيح، وحورس، إله الصقور. يقع على منحنى في النيل، ويضم قدسين متوازيين ونقوشاً محفوظة جيداً تصور الطقوس المصرية القديمة والممارسات الطبية. يشتهر المعبد بشكل خاص بأدواته الجراحية القديمة المنحوتة في الحجر ومتحف التماسيح الذي يضم تماسيح محنطة.',
            zh: '科姆翁布神庙是一座独特的双重神庙，供奉两位神祇：鳄鱼神索贝克和隼神荷鲁斯。它位于尼罗河的一个弯道上，拥有两个平行的圣所，以及保存完好的浮雕，描绘了古埃及的仪式和医疗实践。该神庙以其雕刻在石头上的古代手术器械和收藏木乃伊鳄鱼的鳄鱼博物馆而闻名。',
        },
        images: [
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
            'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 7:00 AM - 9:00 PM',
            ar: 'يومياً: 7:00 صباحاً - 9:00 مساءً',
            zh: '每日：上午7:00 - 晚上9:00',
        },
        ticketPrice: {
            adults: 180,
            children: 90,
            currency: 'EGP',
        },
        duration: '1-2 hours',
        highlights: {
            en: [
                'Unique double temple design',
                'Ancient surgical instruments relief',
                'Crocodile Museum with mummies',
                'Stunning Nile river views',
            ],
            ar: [
                'تصميم معبد مزدوج فريد',
                'نقش أدوات جراحية قديمة',
                'متحف التماسيح مع المومياوات',
                'إطلالات رائعة على نهر النيل',
            ],
            zh: [
                '独特的双重神庙设计',
                '古代手术器械浮雕',
                '收藏木乃伊的鳄鱼博物馆',
                '壮丽的尼罗河景观',
            ],
        },
        tips: {
            en: 'Visit during sunset for beautiful lighting on the temple. The Crocodile Museum is included in the ticket and shouldn\'t be missed. Many Nile cruises stop here.',
            ar: 'قم بزيارة وقت غروب الشمس للاستمتاع بإضاءة جميلة على المعبد. متحف التماسيح مشمول في التذكرة ولا ينبغي تفويته. تتوقف العديد من رحلات النيل البحرية هنا.',
            zh: '日落时分参观可欣赏神庙上美丽的光线。鳄鱼博物馆包含在门票中，不容错过。许多尼罗河游轮会在此停靠。',
        },
        coordinates: {
            lat: 24.452026,
            lng: 32.928383,
        },
    },
    {
        id: 'crocodile-museum',
        category: 'museum',
        name: {
            en: 'Crocodile Museum',
            ar: 'متحف التماسيح',
            zh: '鳄鱼博物馆',
        },
        description: {
            en: 'The Crocodile Museum at Kom Ombo houses an impressive collection of mummified crocodiles and crocodile eggs discovered in the area. The ancient Egyptians revered the crocodile god Sobek, and this museum showcases the deep religious significance of these creatures. Visitors can see crocodiles of various sizes, some remarkably well-preserved, along with their sarcophagi and related artifacts.',
            ar: 'يضم متحف التماسيح في كوم أمبو مجموعة مثيرة من التماسيح المحنطة وبيض التماسيح المكتشفة في المنطقة. كان المصريون القدماء يبجلون إله التماسيح سوبك، ويعرض هذا المتحف الأهمية الدينية العميقة لهذه المخلوقات. يمكن للزوار رؤية تماسيح بأحجام مختلفة، بعضها محفوظ بشكل رائع، إلى جانب توابيتها والقطع الأثرية ذات الصلة.',
            zh: '科姆翁布的鳄鱼博物馆收藏着在该地区发现的令人印象深刻的木乃伊鳄鱼和鳄鱼蛋。古埃及人崇敬鳄鱼神索贝克，这座博物馆展示了这些生物深厚的宗教意义。游客可以看到各种大小的鳄鱼，有些保存得非常完好，还有它们的石棺和相关文物。',
        },
        images: [
            'https://images.unsplash.com/photo-1568322445389-f64ac2515020?w=800&q=80',
            'https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80',
            'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800&q=80',
        ],
        openingHours: {
            en: 'Daily: 7:00 AM - 9:00 PM',
            ar: 'يومياً: 7:00 صباحاً - 9:00 مساءً',
            zh: '每日：上午7:00 - 晚上9:00',
        },
        ticketPrice: {
            adults: 100,
            children: 50,
            currency: 'EGP',
        },
        duration: '30-45 minutes',
        highlights: {
            en: [
                'Mummified crocodiles of various sizes',
                'Ancient crocodile sarcophagi',
                'Interactive displays about Sobek worship',
                'Well-preserved crocodile eggs',
            ],
            ar: [
                'تماسيح محنطة بأحجام مختلفة',
                'توابيت تماسيح قديمة',
                'عروض تفاعلية عن عبادة سوبك',
                'بيض تماسيح محفوظ جيداً',
            ],
            zh: [
                '不同大小的木乃伊鳄鱼',
                '古代鳄鱼石棺',
                '关于索贝克崇拜的互动展示',
                '保存完好的鳄鱼蛋',
            ],
        },
        tips: {
            en: 'The museum is small but fascinating. Combine your visit with Kom Ombo Temple for a complete experience. The museum is included in some Kom Ombo Temple ticket packages.',
            ar: 'المتحف صغير لكنه رائع. اجمع زيارتك مع معبد كوم أمبو لتجربة كاملة. المتحف مشمول في بعض حزم تذاكر معبد كوم أمبو.',
            zh: '博物馆虽小但令人着迷。将您的参观与科姆翁布神庙结合起来，获得完整的体验。某些科姆翁布神庙门票套餐包含博物馆参观。',
        },
        coordinates: {
            lat: 24.453049,
            lng: 32.927704,
        },
    },
    {
        id: 'temple-horus',
        category: 'temple',
        name: {
            en: 'Horus Temple',
            ar: 'معبد حورس',
            zh: '霍鲁斯神庙',
        },
        description: {
            en: 'The Temple of Horus at Edfu is one of the largest and most impressive temples in Egypt. Built during the Ptolemaic period, it features a stunning double sanctuary with a large hypostyle hall and a beautiful colonnade. The temple is dedicated to the god Horus, who was associated with the sun and was seen as a protector of the pharaohs. The temple complex includes a museum, a library, and a small lake.',
            ar: 'يضم متحف التماسيح في كوم أمبو مجموعة مثيرة من التماسيح المحنطة وبيض التماسيح المكتشفة في المنطقة. كان المصريون القدماء يبجلون إله التماسيح سوبك، ويعرض هذا المتحف الأهمية الدينية العميقة لهذه المخلوقات. يمكن للزوار رؤية تماسيح بأحجام مختلفة، بعضها محفوظ بشكل رائع، إلى جانب توابيتها والقطع الأثرية ذات الصلة.',
            zh: '博物馆虽小但令人着迷。将您的参观与科姆翁布神庙结合起来，获得完整的体验。某些科姆翁布神庙门票套餐包含博物馆参观。',
        },
        coordinates: {
            lat: 24.978268,
            lng: 32.873529,
        },
        images: [
            '/images/temple/horus/horus1.webp',
            '/images/temple/horus/horus2.webp',
            '/images/temple/horus/horus2.webp',
        ],
        openingHours: {
            en: 'Daily: 7:00 AM - 9:00 PM',
            ar: 'يومياً: 7:00 صباحاً - 9:00 مساءً',
            zh: '每日：上午7:00 - 晚上9:00',
        },
        ticketPrice: {
            adults: 100,
            children: 50,
            currency: 'EGP',
        },
        duration: '30-45 minutes',
        highlights: {
            en: [
                'Mummified crocodiles of various sizes',
                'Ancient crocodile sarcophagi',
                'Interactive displays about Sobek worship',
                'Well-preserved crocodile eggs',
            ],
            ar: [
                'تماسيح محنطة بأحجام مختلفة',
                'توابيت تماسيح قديمة',
                'عروض تفاعلية عن عبادة سوبك',
                'بيض تماسيح محفوظ جيداً',
            ],
            zh: [
                '不同大小的木乃伊鳄鱼',
                '古代鳄鱼石棺',
                '关于索贝克崇拜的互动展示',
                '保存完好的鳄鱼蛋',
            ],
        },
        tips: {
            en: 'The museum is small but fascinating. Combine your visit with Kom Ombo Temple for a complete experience. The museum is included in some Kom Ombo Temple ticket packages.',
            ar: 'المتحف صغير لكنه رائع. اجمع زيارتك مع معبد كوم أمبو لتجربة كاملة. المتحف مشمول في بعض حزم تذاكر معبد كوم أمبو.',
            zh: '博物馆虽小但令人着迷。将您的参观与科姆翁布神庙结合起来，获得完整的体验。某些科姆翁布神庙门票套餐包含博物馆参观。',
        },
    },
];

// Helper function to get attraction name by language
export const getAttractionName = (attraction: Attraction, lang: Language): string => {
    return attraction.name[lang] || attraction.name.en;
};

// Helper function to get attraction description by language
export const getAttractionDescription = (attraction: Attraction, lang: Language): string => {
    return attraction.description[lang] || attraction.description.en;
};

// Helper function to get attraction highlights by language
export const getAttractionHighlights = (attraction: Attraction, lang: Language): string[] => {
    return attraction.highlights[lang] || attraction.highlights.en;
};

// Helper function to get attraction tips by language
export const getAttractionTips = (attraction: Attraction, lang: Language): string => {
    return attraction.tips[lang] || attraction.tips.en;
};

// Helper function to get attraction opening hours by language
export const getAttractionOpeningHours = (attraction: Attraction, lang: Language): string => {
    return attraction.openingHours[lang] || attraction.openingHours.en;
};

// Get unique categories
export const getCategories = (): Attraction['category'][] => {
    return ['temple', 'island', 'museum', 'monument'];
};

// Filter attractions by category
export const filterAttractionsByCategory = (category: Attraction['category'] | 'all'): Attraction[] => {
    if (category === 'all') return attractions;
    return attractions.filter(a => a.category === category);
};
