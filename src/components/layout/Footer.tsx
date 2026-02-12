import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Pyramid, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const Footer = () => {
    const { translate } = useLanguage();

    const socialLinks = [
        { icon: Facebook, href: '#', label: 'Facebook' },
        { icon: Instagram, href: '#', label: 'Instagram' },
        { icon: Twitter, href: '#', label: 'Twitter' },
        { icon: Youtube, href: '#', label: 'YouTube' },
    ];

    const quickLinks = [
        { path: '/', label: translate('nav.home') },
        { path: '/attractions', label: translate('nav.attractions') },
        { path: '/book-trip', label: translate('nav.bookTrip') },
        { path: '/support', label: translate('nav.support') },
        { path: '/contact', label: translate('nav.contact') },
    ];

    return (
        <footer className="bg-card border-t border-border">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-2">
                        <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 
                              flex items-center justify-center text-white shadow-lg">
                                <Pyramid className="w-6 h-6" />
                            </div>
                            <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
                                Hathor
                            </span>
                        </Link>
                        <p className="text-muted-foreground max-w-md leading-relaxed">
                            {translate('footer.aboutText')}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">
                            {translate('footer.quickLinks')}
                        </h3>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.path}>
                                    <Link
                                        to={link.path}
                                        className="text-muted-foreground hover:text-primary transition-colors inline-block"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold text-foreground mb-4">
                            {translate('contact.info.title')}
                        </h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <MapPin className="w-5 h-5 text-primary shrink-0" />
                                <span>{translate('contact.info.address')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Phone className="w-5 h-5 text-primary shrink-0" />
                                <span dir="ltr">{translate('contact.info.phone')}</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Mail className="w-5 h-5 text-primary shrink-0" />
                                <span>{translate('contact.info.email')}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-muted-foreground text-sm text-center md:text-start">
                        {translate('footer.copyright')}
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-3">
                        <span className="text-muted-foreground text-sm me-2">
                            {translate('footer.followUs')}:
                        </span>
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                className="w-10 h-10 rounded-full bg-accent hover:bg-primary hover:text-primary-foreground
                           flex items-center justify-center transition-all duration-200
                           text-muted-foreground"
                            >
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
