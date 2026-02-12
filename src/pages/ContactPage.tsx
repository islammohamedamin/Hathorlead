import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { MapComponent } from '../components/ui/MapComponent';

// EmailJS Configuration
// You need to set up EmailJS at https://www.emailjs.com/
// 1. Create an account and add an email service (e.g., Gmail)
// 2. Create an email template with variables: {{from_name}}, {{from_email}}, {{message}}
// 3. Replace these values with your actual IDs
const EMAILJS_SERVICE_ID = 'service_bwlhs2h'; // Replace with your service ID
const EMAILJS_TEMPLATE_ID = 'template_1qm7tuf'; // Replace with your template ID
const EMAILJS_PUBLIC_KEY = 'yLU0vu3YoVdmr1PLL'; // Replace with your public key

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export const ContactPage = () => {
    const { translate } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
    const [errorMessage, setErrorMessage] = useState('');

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        // Name validation
        if (!formData.name.trim()) {
            newErrors.name = translate('contact.form.error.nameRequired');
        } else if (formData.name.trim().length < 2) {
            newErrors.name = translate('contact.form.error.nameMin');
        }

        // Email validation
        if (!formData.email.trim()) {
            newErrors.email = translate('contact.form.error.emailRequired');
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = translate('contact.form.error.emailInvalid');
        }

        // Message validation
        if (!formData.message.trim()) {
            newErrors.message = translate('contact.form.error.messageRequired');
        } else if (formData.message.trim().length < 10) {
            newErrors.message = translate('contact.form.error.messageMin');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setSubmitStatus('loading');
        setErrorMessage('');

        try {
            // Send email using EmailJS
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                    to_email: 'islam.mohamed@compit.aun.edu.eg',
                },
                EMAILJS_PUBLIC_KEY
            );

            setSubmitStatus('success');
            setFormData({ name: '', email: '', message: '' });

            // Reset success status after 5 seconds
            setTimeout(() => setSubmitStatus('idle'), 5000);
        } catch (error) {
            console.error('EmailJS error:', error);
            setSubmitStatus('error');
            setErrorMessage(translate('contact.form.error.sendFailed'));

            // Reset error status after 5 seconds
            setTimeout(() => setSubmitStatus('idle'), 5000);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        // Clear error when user starts typing
        if (errors[name as keyof FormErrors]) {
            setErrors((prev) => ({
                ...prev,
                [name]: undefined,
            }));
        }
    };

    // Aswan location for contact map
    const aswanLocation = [
        {
            id: 'office',
            category: 'monument' as const,
            name: { en: 'Hathor Office', ar: 'مكتب حتحور', zh: '哈索尔办公室' },
            description: { en: 'Our main office in Aswan', ar: 'مكتبنا الرئيسي في أسوان', zh: '我们在阿斯旺的主要办公室' },
            images: [''],
            openingHours: { en: '9 AM - 5 PM', ar: '9 ص - 5 م', zh: '上午9点 - 下午5点' },
            ticketPrice: { adults: 0, children: 0, currency: 'EGP' },
            duration: 'N/A',
            highlights: { en: [''], ar: [''], zh: [''] },
            tips: { en: '', ar: '', zh: '' },
            coordinates: { lat: 24.0889, lng: 32.8998 },
        },
    ];

    return (
        <div className="min-h-screen py-8 md:py-12">
            <div className="container mx-auto px-4">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 
                          text-primary text-sm mb-6">
                        <MessageSquare className="w-4 h-4" />
                        <span>Get in Touch</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                        {translate('contact.title')}
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {translate('contact.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Contact Form */}
                    <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-lg">
                        <h2 className="text-2xl font-bold text-foreground mb-6">
                            {translate('contact.form.submit').replace('Send', 'Send us a')}
                        </h2>

                        {/* Success Message */}
                        {submitStatus === 'success' && (
                            <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/30 
                              flex items-center gap-3 text-green-600 dark:text-green-400">
                                <CheckCircle className="w-5 h-5 shrink-0" />
                                <span>{translate('contact.form.success')}</span>
                            </div>
                        )}

                        {/* Error Message */}
                        {submitStatus === 'error' && (
                            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 
                              flex items-center gap-3 text-red-600 dark:text-red-400">
                                <AlertCircle className="w-5 h-5 shrink-0" />
                                <span>{errorMessage}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                                    {translate('contact.form.name')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-background border 
                             focus:ring-2 transition-all duration-200
                             text-foreground placeholder:text-muted-foreground
                             ${errors.name
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                            : 'border-border focus:border-primary focus:ring-primary/20'}`}
                                    placeholder={translate('contact.form.name')}
                                />
                                {errors.name && (
                                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                                        <AlertCircle className="w-4 h-4" />
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                                    {translate('contact.form.email')} <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-3 rounded-xl bg-background border 
                             focus:ring-2 transition-all duration-200
                             text-foreground placeholder:text-muted-foreground
                             ${errors.email
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                            : 'border-border focus:border-primary focus:ring-primary/20'}`}
                                    placeholder={translate('contact.form.email')}
                                />
                                {errors.email && (
                                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                                        <AlertCircle className="w-4 h-4" />
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                                    {translate('contact.form.message')} <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={5}
                                    className={`w-full px-4 py-3 rounded-xl bg-background border 
                             focus:ring-2 transition-all duration-200 resize-none
                             text-foreground placeholder:text-muted-foreground
                             ${errors.message
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                                            : 'border-border focus:border-primary focus:ring-primary/20'}`}
                                    placeholder={translate('contact.form.message')}
                                />
                                {errors.message && (
                                    <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                                        <AlertCircle className="w-4 h-4" />
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <Button
                                type="submit"
                                size="lg"
                                disabled={submitStatus === 'loading'}
                                className="w-full bg-gradient-to-r from-amber-500 to-orange-500 
                           hover:from-amber-600 hover:to-orange-600 text-white border-0
                           text-lg py-6 rounded-xl disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {submitStatus === 'loading' ? (
                                    <>
                                        <Loader2 className="w-5 h-5 me-2 animate-spin" />
                                        {translate('contact.form.sending')}
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-5 h-5 me-2" />
                                        {translate('contact.form.submit')}
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    {/* Contact Info & Map */}
                    <div className="space-y-6">
                        {/* Contact Info Cards */}
                        <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-lg">
                            <h2 className="text-2xl font-bold text-foreground mb-6">
                                {translate('contact.info.title')}
                            </h2>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-accent/50 hover:bg-accent 
                                transition-colors cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <MapPin className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Address</h3>
                                        <p className="text-muted-foreground">{translate('contact.info.address')}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-accent/50 hover:bg-accent 
                                transition-colors cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <Phone className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                                        <p className="text-muted-foreground" dir="ltr">{translate('contact.info.phone')}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-accent/50 hover:bg-accent 
                                transition-colors cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                        <Mail className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                                        <p className="text-muted-foreground">{translate('contact.info.email')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map */}
                        <div className="rounded-2xl overflow-hidden shadow-lg">
                            <MapComponent
                                attractions={aswanLocation}
                                center={[24.0889, 32.8998]}
                                zoom={12}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
