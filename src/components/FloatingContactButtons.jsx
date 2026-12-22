import { Phone } from "lucide-react";

// Official WhatsApp logo (accurate brand shape) as inline SVG.
// Used because lucide-react does not ship an official WhatsApp icon.
function WhatsAppIcon({ className = "" }) {
    return (
        <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className={className}
            aria-hidden="true"
            focusable="false"
        >
            <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.29.6 4.53 1.74 6.5L3 29l6.7-1.7A12.94 12.94 0 0 0 16.004 29C23.17 29 29 23.17 29 16S23.17 3 16.004 3zm0 23.6c-2.02 0-4-.55-5.72-1.58l-.41-.24-3.98 1.01 1.06-3.88-.27-.42A10.56 10.56 0 0 1 5.4 16c0-5.85 4.76-10.6 10.6-10.6 5.85 0 10.6 4.75 10.6 10.6 0 5.85-4.75 10.6-10.6 10.6zm5.82-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.61-.52-.53-.71-.54-.19-.01-.4-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.37.19-1.51-.08-.13-.29-.21-.61-.37z" />
        </svg>
    );
}

const WHATSAPP_URL =
    "https://wa.me/918928738691?text=Hello%20SM%20Metal%20Impex%2C%20I%20would%20like%20to%20enquire%20about%20your%20products.";
const CALL_URL = "tel:+918080801271";

export default function FloatingContactButtons() {
    return (
        <div
            className="fixed bottom-5 right-4 z-[80] flex flex-col items-center gap-3 sm:bottom-16 sm:right-6"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
            {/* Call button — brand red */}
            <a
                href={CALL_URL}
                aria-label="Call SM Metal Impex at +91 8080801271"
                className="group flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-lg shadow-black/25 transition-all duration-300 hover:scale-110 hover:bg-[#a5121a] hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-red/40 motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
                <Phone className="h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
            </a>

            {/* WhatsApp button — official green */}
            <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with SM Metal Impex on WhatsApp"
                className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-all duration-300 hover:scale-110 hover:bg-[#1EBE57] hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
                <WhatsAppIcon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
            </a>
        </div>
    );
}