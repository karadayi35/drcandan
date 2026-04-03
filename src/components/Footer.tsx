import { Calendar, MessageSquare, ChevronUp, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer({ settings, t }: { settings: any, t: any }) {
  const doctorName = settings?.doctorName || "Uzm. Dr. Ahmet Yılmaz";
  const profileImage = settings?.profileImageUrl || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400";
  const instagram = settings?.instagram;
  const facebook = settings?.facebook;
  const twitter = settings?.twitter;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="flex flex-col items-center mb-12">
          <div className="w-24 h-24 rounded-full border-4 border-slate-100 overflow-hidden mb-6 shadow-lg">
            <img 
              src={profileImage} 
              alt={doctorName}
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="text-2xl font-bold text-slate-700 mb-8">{t.question}</h3>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="#appointment" className="bg-white text-primary border border-slate-200 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
              <Calendar size={20} />
              {t.appointment}
            </a>
            <a href="#contact" className="bg-white text-primary border border-slate-200 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-50 transition-colors shadow-sm">
              <MessageSquare size={20} />
              {t.contact}
            </a>
            <a href="?admin=true" className="bg-slate-100 text-slate-600 border border-slate-200 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-200 transition-colors shadow-sm">
              {t.admin}
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center gap-4 mb-8">
            {instagram && (
              <a href={instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-600 transition-colors">
                <Instagram size={24} />
              </a>
            )}
            {facebook && (
              <a href={facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Facebook size={24} />
              </a>
            )}
            {twitter && (
              <a href={twitter} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-sky-500 transition-colors">
                <Twitter size={24} />
              </a>
            )}
          </div>
        </div>

        <div className="relative pt-8 border-t border-slate-100">
          <button 
            onClick={scrollToTop}
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#c9b48c] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#b8a37b] transition-colors"
          >
            <ChevronUp size={24} />
          </button>
          
          <p className="text-[10px] text-slate-400 uppercase tracking-widest">
            {t.lastUpdate}: 2026-03-31 | {t.updatedBy}: {doctorName.toUpperCase()}
          </p>
          <p className="text-[10px] text-slate-400 mt-2">
            <a href="https://www.turkishdentistconnect.com" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-primary transition-colors">
              Turkish Dentist Connect © 2026
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
