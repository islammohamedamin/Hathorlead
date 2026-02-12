// Translations for Hathor Tourism Website
// Supports: English (en), Arabic (ar), Chinese (zh)

export type Language = 'en' | 'ar' | 'zh';

export interface Translations {
    [key: string]: {
        en: string;
        ar: string;
        zh: string;
    };
}

export const translations: Translations = {
    // Navigation
    'nav.home': {
        en: 'Home',
        ar: 'الرئيسية',
        zh: '首页',
    },
    'nav.attractions': {
        en: 'Attractions',
        ar: 'المعالم السياحية',
        zh: '景点',
    },
    'nav.shopping': {
        en: 'Shopping',
        ar: 'التسوق',
        zh: '购物',
    },
    'nav.contact': {
        en: 'Contact',
        ar: 'اتصل بنا',
        zh: '联系我们',
    },
    'nav.bookTrip': {
        en: 'Book Your Trip',
        ar: 'احجز رحلتك',
        zh: '预订行程',
    },
    'nav.support': {
        en: 'Support',
        ar: 'ادعمنا',
        zh: '支持我们',
    },

    // Support Page
    'support.title': {
        en: 'Support Aswan Guide',
        ar: 'ادعم دليل أسوان',
        zh: '支持阿斯旺指南',
    },
    'support.description': {
        en: 'Help us keep this content free and growing. Your support means the world to us and helps preserve Aswan\'s rich heritage for future visitors.',
        ar: 'ساعدنا في الحفاظ على هذا المحتوى مجانياً ومتنامياً. دعمكم يعني لنا الكثير ويساعد في الحفاظ على تراث أسوان الغني للزوار القادمين.',
        zh: '帮助我们保持内容免费并不断发展。您的支持对我们意义重大，有助于为未来的游客保护阿斯旺丰富的遗产。',
    },
    'support.button': {
        en: 'Support Aswan Guide',
        ar: 'ادعم دليل أسوان',
        zh: '支持阿斯旺指南',
    },
    'support.chooseMethod': {
        en: 'Choose a support method',
        ar: 'اختر طريقة الدعم',
        zh: '选择支持方式',
    },
    'support.copy': {
        en: 'Copy',
        ar: 'نسخ',
        zh: '复制',
    },
    'support.copied': {
        en: 'Copied!',
        ar: 'تم النسخ!',
        zh: '已复制！',
    },
    'support.thankYou': {
        en: 'Thank you for supporting Aswan Guide! Your generosity helps us grow. ❤️',
        ar: 'شكراً لدعمكم دليل أسوان! كرمكم يساعدنا على النمو. ❤️',
        zh: '感谢您支持阿斯旺指南！您的慷慨帮助我们成长。❤️',
    },
    'support.back': {
        en: '← Back',
        ar: '← رجوع',
        zh: '← 返回',
    },
    'support.footer': {
        en: 'Every contribution, big or small, makes a difference. Thank you!',
        ar: 'كل مساهمة، كبيرة أو صغيرة، تصنع فرقاً. شكراً لكم!',
        zh: '每一份贡献，无论大小，都意义重大。谢谢！',
    },

    // Book Your Trip Page
    'bookTrip.title': {
        en: 'Book Your Trip',
        ar: 'احجز رحلتك',
        zh: '预订行程',
    },
    'bookTrip.subtitle': {
        en: 'Explore amazing trips and adventures in Aswan',
        ar: 'استكشف رحلات ومغامرات مذهلة في أسوان',
        zh: '探索阿斯旺令人惊叹的旅行和冒险',
    },
    'bookTrip.map.title': {
        en: 'Trip Locations',
        ar: 'مواقع الرحلات',
        zh: '行程地点',
    },
    'bookTrip.filterByType': {
        en: 'Filter by Type',
        ar: 'تصفية حسب النوع',
        zh: '按类型筛选',
    },
    'bookTrip.filter.all': {
        en: 'All',
        ar: 'الكل',
        zh: '全部',
    },
    'bookTrip.availableTrips': {
        en: 'Available Trips',
        ar: 'الرحلات المتاحة',
        zh: '可用行程',
    },
    'bookTrip.trip': {
        en: 'trip',
        ar: 'رحلة',
        zh: '行程',
    },
    'bookTrip.trips': {
        en: 'trips',
        ar: 'رحلات',
        zh: '行程',
    },
    'bookTrip.noTrips': {
        en: 'No trips found in this category.',
        ar: 'لم يتم العثور على رحلات في هذه الفئة.',
        zh: '该类别中没有找到行程。',
    },
    'bookTrip.from': {
        en: 'From',
        ar: 'من',
        zh: '起价',
    },
    'bookTrip.tripType': {
        en: 'Trip Type',
        ar: 'نوع الرحلة',
        zh: '行程类型',
    },
    // Transport Types
    'bookTrip.selectTransport': {
        en: 'Select Transportation',
        ar: 'اختر وسيلة النقل',
        zh: '选择交通方式',
    },
    'bookTrip.transport.boat': {
        en: 'Boat',
        ar: 'قارب',
        zh: '船',
    },
    'bookTrip.transport.car': {
        en: 'Car',
        ar: 'سيارة',
        zh: '汽车',
    },
    // Trip Types
    'bookTrip.selectType': {
        en: 'Select Trip Type',
        ar: 'اختر نوع الرحلة',
        zh: '选择行程类型',
    },
    'bookTrip.type.historical': {
        en: 'Historical',
        ar: 'تاريخي',
        zh: '历史',
    },
    'bookTrip.type.adventure': {
        en: 'Adventure',
        ar: 'مغامرة',
        zh: '探险',
    },
    'bookTrip.type.relaxation': {
        en: 'Relaxation',
        ar: 'استرخاء',
        zh: '休闲',
    },
    // Duration Options
    'bookTrip.selectDuration': {
        en: 'Select Duration',
        ar: 'اختر المدة',
        zh: '选择时长',
    },
    'bookTrip.duration.label': {
        en: 'Duration',
        ar: 'المدة',
        zh: '时长',
    },
    'bookTrip.duration.1day': {
        en: '1 Day',
        ar: 'يوم واحد',
        zh: '1天',
    },
    'bookTrip.duration.2days': {
        en: '2 Days',
        ar: 'يومان',
        zh: '2天',
    },
    'bookTrip.duration.3+days': {
        en: '3+ Days',
        ar: '3 أيام أو أكثر',
        zh: '3天以上',
    },
    // Actions
    'bookTrip.bookNow': {
        en: 'Book Now',
        ar: 'احجز الآن',
        zh: '立即预订',
    },

    // Hero Section
    'hero.title': {
        en: 'Discover Aswan',
        ar: 'اكتشف أسوان',
        zh: '探索阿斯旺',
    },
    'hero.subtitle': {
        en: 'Where Ancient History Meets Natural Beauty',
        ar: 'حيث يلتقي التاريخ القديم بالجمال الطبيعي',
        zh: '古老历史与自然美景的交汇之地',
    },
    'hero.cta': {
        en: 'Explore Attractions',
        ar: 'استكشف المعالم',
        zh: '探索景点',
    },

    // Home Page
    'home.welcome.title': {
        en: 'Welcome to Hathor',
        ar: 'مرحباً بكم في حتحور',
        zh: '欢迎来到哈索尔',
    },
    'home.welcome.description': {
        en: 'Your gateway to the wonders of Aswan. Experience the magic of ancient temples, the serenity of the Nile, and the warmth of Nubian culture.',
        ar: 'بوابتك إلى عجائب أسوان. استمتع بسحر المعابد القديمة وهدوء النيل ودفء الثقافة النوبية.',
        zh: '您通往阿斯旺奇观的门户。体验古老神庙的魔力、尼罗河的宁静和努比亚文化的温暖。',
    },
    'home.featured': {
        en: 'Featured Attractions',
        ar: 'معالم مميزة',
        zh: '精选景点',
    },
    'home.viewAll': {
        en: 'View All Attractions',
        ar: 'عرض جميع المعالم',
        zh: '查看所有景点',
    },
    'home.featuredShopping': {
        en: 'Featured Shopping',
        ar: 'أماكن تسوق مميزة',
        zh: '精选购物场所',
    },
    'home.viewAllShopping': {
        en: 'View All Shopping',
        ar: 'عرض جميع أماكن التسوق',
        zh: '查看所有购物场所',
    },
    //CTA Section 
    'cta.title': {
        en: 'Ready to Explore Aswan?',
        ar: 'هل أنت مستعد لاستكشاف أسوان؟',
        zh: '准备好探索阿斯旺了吗？',
    },
    'cta.description': {
        en: 'Start planning your journey to discover ancient temples, serene Nile views, and rich Nubian culture.',
        ar: 'ابدأ في التخطيط لرحلتك لاكتشاف المعابد القديمة والمناظر الهادئة للنيل والثقافة النوبية الغنية.',
        zh: '开始规划您的旅程，探索古老的寺庙、宁静的尼罗河风光和丰富的努比亚文化。',
    },
    'cta.button': {
        en: 'Get in Touch',
        ar: 'تواصل معنا',
        zh: '联系我们',
    },

    // Attractions Page
    'attractions.title': {
        en: 'Tourist Attractions',
        ar: 'المعالم السياحية',
        zh: '旅游景点',
    },
    'attractions.subtitle': {
        en: 'Explore the ancient wonders of Aswan',
        ar: 'استكشف عجائب أسوان القديمة',
        zh: '探索阿斯旺的古老奇观',
    },
    'attractions.map.title': {
        en: 'Attractions Map',
        ar: 'خريطة المعالم',
        zh: '景点地图',
    },
    'attractions.learnMore': {
        en: 'Learn More',
        ar: 'اعرف المزيد',
        zh: '了解更多',
    },
    'attractions.bookNow': {
        en: 'Book Now',
        ar: 'احجز الآن',
        zh: '立即预订',
    },
    'attractions.openingHours': {
        en: 'Opening Hours',
        ar: 'ساعات العمل',
        zh: '开放时间',
    },
    'attractions.ticketPrice': {
        en: 'Ticket Price',
        ar: 'سعر التذكرة',
        zh: '票价',
    },
    'attractions.adults': {
        en: 'Adults',
        ar: 'الكبار',
        zh: '成人',
    },
    'attractions.children': {
        en: 'Children',
        ar: 'الأطفال',
        zh: '儿童',
    },
    'attractions.duration': {
        en: 'Recommended Duration',
        ar: 'المدة الموصى بها',
        zh: '建议游览时间',
    },
    'attractions.highlights': {
        en: 'Highlights',
        ar: 'أبرز المعالم',
        zh: '亮点',
    },
    'attractions.tips': {
        en: 'Visitor Tips',
        ar: 'نصائح للزوار',
        zh: '游客提示',
    },
    'attractions.about': {
        en: 'About',
        ar: 'حول',
        zh: '关于',
    },
    'attractions.viewGallery': {
        en: 'View Gallery',
        ar: 'عرض المعرض',
        zh: '查看相册',
    },
    'attractions.close': {
        en: 'Close',
        ar: 'إغلاق',
        zh: '关闭',
    },
    'attractions.viewOnMap': {
        en: 'View on Map',
        ar: 'عرض على الخريطة',
        zh: '在地图上查看',
    },
    'attractions.filter.all': {
        en: 'All',
        ar: 'الكل',
        zh: '全部',
    },
    'attractions.category.temple': {
        en: 'Temple',
        ar: 'معبد',
        zh: '神庙',
    },
    'attractions.category.island': {
        en: 'Island',
        ar: 'جزيرة',
        zh: '岛屿',
    },
    'attractions.category.museum': {
        en: 'Museum',
        ar: 'متحف',
        zh: '博物馆',
    },
    'attractions.category.monument': {
        en: 'Monument',
        ar: 'نصب تذكاري',
        zh: '纪念碑',
    },
    'attractions.backToList': {
        en: 'Back to Attractions',
        ar: 'العودة إلى المعالم',
        zh: '返回景点列表',
    },

    // Shopping Page
    'shopping.title': {
        en: 'Shopping in Aswan',
        ar: 'التسوق في أسوان',
        zh: '在阿斯旺购物',
    },
    'shopping.subtitle': {
        en: 'Discover traditional markets, modern malls, and unique souvenirs',
        ar: 'اكتشف الأسواق التقليدية والمولات الحديثة والهدايا التذكارية الفريدة',
        zh: '探索传统市场、现代购物中心和独特纪念品',
    },
    'shopping.map.title': {
        en: 'Shopping Map',
        ar: 'خريطة التسوق',
        zh: '购物地图',
    },
    'shopping.filter.all': {
        en: 'All',
        ar: 'الكل',
        zh: '全部',
    },
    'shopping.category.market': {
        en: 'Market',
        ar: 'سوق',
        zh: '市场',
    },
    'shopping.category.mall': {
        en: 'Mall',
        ar: 'مول',
        zh: '购物中心',
    },
    'shopping.category.souvenir_shop': {
        en: 'Souvenir Shop',
        ar: 'محل هدايا تذكارية',
        zh: '纪念品店',
    },
    'shopping.viewDetails': {
        en: 'View Details',
        ar: 'عرض التفاصيل',
        zh: '查看详情',
    },
    'shopping.comingSoon': {
        en: 'Coming Soon',
        ar: 'قريباً',
        zh: '即将推出',
    },
    'shopping.shopOnline': {
        en: 'Shop Online',
        ar: 'تسوق عبر الإنترنت',
        zh: '在线购物',
    },
    'shopping.getDirections': {
        en: 'Get Directions',
        ar: 'الحصول على الاتجاهات',
        zh: '获取路线',
    },
    'shopping.openingHours': {
        en: 'Opening Hours',
        ar: 'ساعات العمل',
        zh: '营业时间',
    },
    'shopping.about': {
        en: 'About',
        ar: 'حول',
        zh: '关于',
    },
    'shopping.category': {
        en: 'Category',
        ar: 'الفئة',
        zh: '类别',
    },
    'shopping.viewOnMap': {
        en: 'View on Map',
        ar: 'عرض على الخريطة',
        zh: '在地图上查看',
    },
    'shopping.backToList': {
        en: 'Back to Shopping',
        ar: 'العودة إلى التسوق',
        zh: '返回购物列表',
    },

    // Contact Page
    'contact.title': {
        en: 'Contact Us',
        ar: 'اتصل بنا',
        zh: '联系我们',
    },
    'contact.subtitle': {
        en: 'We\'d love to hear from you',
        ar: 'نود أن نسمع منك',
        zh: '我们很乐意收到您的来信',
    },
    'contact.form.name': {
        en: 'Your Name',
        ar: 'اسمك',
        zh: '您的姓名',
    },
    'contact.form.email': {
        en: 'Email Address',
        ar: 'البريد الإلكتروني',
        zh: '电子邮箱',
    },
    'contact.form.message': {
        en: 'Your Message',
        ar: 'رسالتك',
        zh: '您的留言',
    },
    'contact.form.submit': {
        en: 'Send Message',
        ar: 'إرسال الرسالة',
        zh: '发送消息',
    },
    'contact.info.title': {
        en: 'Contact Information',
        ar: 'معلومات الاتصال',
        zh: '联系信息',
    },
    'contact.info.address': {
        en: 'Aswan, Egypt',
        ar: 'أسوان، مصر',
        zh: '埃及阿斯旺',
    },
    'contact.info.phone': {
        en: '+20 97 123 4567',
        ar: '+20 97 123 4567',
        zh: '+20 97 123 4567',
    },
    'contact.info.email': {
        en: 'info@hathor-aswan.com',
        ar: 'info@hathor-aswan.com',
        zh: 'info@hathor-aswan.com',
    },
    'contact.form.sending': {
        en: 'Sending...',
        ar: 'جاري الإرسال...',
        zh: '发送中...',
    },
    'contact.form.success': {
        en: 'Thank you! Your message has been sent successfully.',
        ar: 'شكراً لك! تم إرسال رسالتك بنجاح.',
        zh: '谢谢！您的消息已成功发送。',
    },
    'contact.form.error.nameRequired': {
        en: 'Name is required',
        ar: 'الاسم مطلوب',
        zh: '姓名是必填项',
    },
    'contact.form.error.nameMin': {
        en: 'Name must be at least 2 characters',
        ar: 'يجب أن يكون الاسم حرفين على الأقل',
        zh: '姓名至少需要2个字符',
    },
    'contact.form.error.emailRequired': {
        en: 'Email is required',
        ar: 'البريد الإلكتروني مطلوب',
        zh: '电子邮箱是必填项',
    },
    'contact.form.error.emailInvalid': {
        en: 'Please enter a valid email address',
        ar: 'يرجى إدخال بريد إلكتروني صحيح',
        zh: '请输入有效的电子邮箱地址',
    },
    'contact.form.error.messageRequired': {
        en: 'Message is required',
        ar: 'الرسالة مطلوبة',
        zh: '留言是必填项',
    },
    'contact.form.error.messageMin': {
        en: 'Message must be at least 10 characters',
        ar: 'يجب أن تكون الرسالة 10 أحرف على الأقل',
        zh: '留言至少需要10个字符',
    },
    'contact.form.error.sendFailed': {
        en: 'Failed to send message. Please try again later.',
        ar: 'فشل إرسال الرسالة. يرجى المحاولة مرة أخرى لاحقاً.',
        zh: '发送消息失败。请稍后再试。',
    },

    // Footer
    'footer.about': {
        en: 'About Hathor',
        ar: 'حول حتحور',
        zh: '关于哈索尔',
    },
    'footer.aboutText': {
        en: 'Hathor is your premier guide to exploring the magnificent city of Aswan and its ancient treasures.',
        ar: 'حتحور هو دليلك الأول لاستكشاف مدينة أسوان الرائعة وكنوزها القديمة.',
        zh: '哈索尔是您探索阿斯旺这座宏伟城市及其古老宝藏的首选指南。',
    },
    'footer.quickLinks': {
        en: 'Quick Links',
        ar: 'روابط سريعة',
        zh: '快速链接',
    },
    'footer.followUs': {
        en: 'Follow Us',
        ar: 'تابعنا',
        zh: '关注我们',
    },
    'footer.copyright': {
        en: '© 2026 Hathor. All rights reserved.',
        ar: '© 2026 حتحور. جميع الحقوق محفوظة.',
        zh: '© 2026 哈索尔。保留所有权利。',
    },

    // Theme
    'theme.light': {
        en: 'Light Mode',
        ar: 'الوضع الفاتح',
        zh: '浅色模式',
    },
    'theme.dark': {
        en: 'Dark Mode',
        ar: 'الوضع الداكن',
        zh: '深色模式',
    },

    // Language
    'language.select': {
        en: 'Language',
        ar: 'اللغة',
        zh: '语言',
    },
    'language.en': {
        en: 'English',
        ar: 'الإنجليزية',
        zh: '英语',
    },
    'language.ar': {
        en: 'Arabic',
        ar: 'العربية',
        zh: '阿拉伯语',
    },
    'language.zh': {
        en: 'Chinese',
        ar: 'الصينية',
        zh: '中文',
    },
};

// Helper function to get translation
export const t = (key: string, lang: Language): string => {
    const translation = translations[key];
    if (!translation) {
        console.warn(`Translation not found for key: ${key}`);
        return key;
    }
    return translation[lang] || translation['en'];
};

// Detect browser language
export const detectLanguage = (): Language => {
    const browserLang = navigator.language.split('-')[0];
    if (browserLang === 'ar') return 'ar';
    if (browserLang === 'zh') return 'zh';
    return 'en';
};

// Check if language is RTL
export const isRTL = (lang: Language): boolean => {
    return lang === 'ar';
};
