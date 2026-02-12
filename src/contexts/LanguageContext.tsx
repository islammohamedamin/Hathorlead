import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { detectLanguage, isRTL, t, type Language } from '../i18n/i18n';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    isRtl: boolean;
    translate: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANGUAGE_STORAGE_KEY = 'hathor-language';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        // Check localStorage first
        const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (stored && ['en', 'ar', 'zh'].includes(stored)) {
            return stored as Language;
        }
        // Fall back to browser detection
        return detectLanguage();
    });

    const setLanguage = (lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    };

    const isRtl = isRTL(language);

    const translate = (key: string) => t(key, language);

    // Update document direction and lang attribute
    useEffect(() => {
        document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language, isRtl]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, isRtl, translate }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
