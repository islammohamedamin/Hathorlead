import { MessageCircle } from 'lucide-react';

// WhatsApp phone number - change this to your desired number
// Format: country code + phone number (no spaces, dashes, or plus sign)
const WHATSAPP_PHONE_NUMBER = '201128060361'; // Example: Egypt +20 123 456 7890

// Optional predefined message
const WHATSAPP_MESSAGE = 'Hello! I would like to know more about Hathor tourism services.';

const WhatsAppButton = () => {
    const handleClick = () => {
        const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE);
        const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    };

    return (
        <button
            onClick={handleClick}
            aria-label="Chat on WhatsApp"
            className="fixed bottom-6 end-6 z-50 group"
        >
            {/* Pulse animation ring */}
            <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25" />

            {/* Button */}
            <span
                className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16
                   rounded-full bg-[#25D366] shadow-lg
                   transition-all duration-300 ease-out
                   hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/30
                   active:scale-95
                   dark:shadow-[#25D366]/20"
            >
                {/* WhatsApp Icon */}
                <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-7 h-7 sm:w-8 sm:h-8 text-white"
                >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>

                {/* Tooltip */}
                <span
                    className="absolute end-full me-3 top-1/2 -translate-y-1/2 
                     px-3 py-2 rounded-lg bg-card text-card-foreground text-sm font-medium
                     shadow-lg border border-border whitespace-nowrap
                     opacity-0 invisible group-hover:opacity-100 group-hover:visible
                     transition-all duration-200 pointer-events-none"
                >
                    <MessageCircle className="inline-block w-4 h-4 me-1.5 text-[#25D366]" />
                    Chat with us
                </span>
            </span>
        </button>
    );
};

export default WhatsAppButton;
