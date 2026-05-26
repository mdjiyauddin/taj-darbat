import React from 'react';

/**
 * FloatingWhatsApp Component - Fixed chat button with custom gold tooltip.
 */
export default function FloatingWhatsApp() {
  const whatsappUrl = "https://wa.me/919999999999?text=Hi!%20I'd%20like%20to%20reserve%20a%20table%20at%20Taj%20Dabar.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-7 right-7 z-[90] group flex items-center justify-center w-16 h-16 bg-[#25D366] border-2 border-gold-true/40 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:scale-110 hover:border-gold-bright hover:shadow-[0_12px_40px_rgba(37,211,102,0.4)] cursor-pointer"
      aria-label="Chat with Taj Dabar on WhatsApp"
    >
      {/* Tooltip */}
      <span className="absolute right-20 bg-walnut border border-gold-true/40 text-ivory text-xs tracking-wider uppercase px-4 py-2 rounded-sm whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none transition-all duration-300 shadow-card font-clean">
        Chat with us on WhatsApp
      </span>

      {/* WhatsApp SVG Icon */}
      <svg
        viewBox="0 0 24 24"
        className="w-[30px] h-[30px] fill-white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.806-9.799.002-2.618-1.016-5.08-2.868-6.934C16.357 2.018 13.9 1 11.997 1 6.593 1 2.191 5.4 2.188 10.802c-.002 1.542.413 3.01 1.2 4.316l-.993 3.63 3.731-.977.521.323zM18.06 14.85c-.328-.164-1.942-.958-2.241-1.068-.3-.11-.518-.164-.737.164-.219.329-.848 1.068-1.039 1.288-.19.22-.382.246-.71.082-.328-.164-1.386-.51-2.64-1.627-1-.893-1.676-1.996-1.873-2.325-.197-.329-.021-.507.143-.67.147-.146.328-.382.492-.575.164-.193.219-.329.328-.548.11-.22.055-.41-.027-.575-.082-.164-.737-1.777-1.01-2.434-.267-.643-.56-.553-.737-.562-.19-.01-.41-.01-.628-.01-.219 0-.575.082-.876.41-.3.329-1.148 1.122-1.148 2.73 0 1.609 1.176 3.161 1.34 3.38.164.22 2.313 3.532 5.6 4.95 2.737 1.183 3.296.948 4.707.817 1.413-.132 1.942-.518 2.241-1.068.3-.55.3-1.02.21-1.12-.089-.11-.328-.27-.656-.44z" />
      </svg>
    </a>
  );
}
