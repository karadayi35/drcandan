import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons({ settings, t }: { settings: any, t: any }) {
  const phone = settings?.phone || "+90 216 123 45 67";
  const whatsapp = settings?.whatsapp || "+90 532 123 45 67";

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsapp.replace(/\s+/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce"
        aria-label={t.whatsapp}
      >
        <MessageCircle size={32} fill="currentColor" />
      </a>

      {/* Call Button */}
      <a
        href={`tel:${phone.replace(/\s+/g, '')}`}
        className="w-14 h-14 bg-[#5bc0de] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        aria-label={t.call}
      >
        <Phone size={28} fill="currentColor" />
      </a>
    </div>
  );
}
