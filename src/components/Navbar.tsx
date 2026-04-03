import { useState, useEffect } from 'react';
import { Menu, X, Clock, Search, MessageCircle, Globe } from 'lucide-react';
import { Language } from '../App';

export default function Navbar({ settings, lang, setLang, t }: { settings: any, lang: Language, setLang: (l: Language) => void, t: any }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(true);

  const whatsapp = settings?.whatsapp || "+90 532 123 45 67";

  const doctorName = settings?.doctorName || "UZM. DR. ALİ CANDAN";
  const specialty = settings?.specialty || "ORTODONTİ, DİŞ HEKİMİ";
  const logoImage = settings?.logoUrl || settings?.profileImageUrl || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=100";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: t.home, href: '#home', active: true },
    { name: t.about, href: '#about' },
    { name: t.contact, href: '#contact' },
    { name: t.services, href: '#services' },
    { name: t.testimonials, href: '#testimonials' },
    { name: t.gallery, href: '#gallery' },
  ];

  const languages: { code: Language, name: string, flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' }
  ];

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 transition-all duration-300`}
    >
      <div className="w-full flex items-center justify-between">
        {/* Left Side: Profile & Name - Pushed to the edge */}
        <div className="flex items-center border-r border-slate-100 px-6 py-2">
          {logoLoaded && (
            <img 
              src={logoImage} 
              alt={doctorName}
              className="w-12 h-12 object-cover mr-4"
              referrerPolicy="no-referrer"
              onError={() => setLogoLoaded(false)}
            />
          )}
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-slate-700 leading-tight">{doctorName}</span>
            <span className="text-[10px] text-slate-400 font-medium">{specialty}</span>
          </div>
        </div>

        {/* Center: Nav Items - Kept in the middle */}
        <div className="hidden lg:flex items-center h-full flex-1 justify-center">
          <div className="flex items-center border-x border-slate-100 h-full">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className={`px-6 py-6 text-[11px] font-bold transition-colors border-r border-slate-100 last:border-r-0 ${
                  item.active ? 'bg-gold text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Appointment Button - Pushed to the edge */}
        <div className="flex items-center">
          {/* Language Switcher */}
          <div className="relative border-l border-slate-100 h-full">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="p-6 text-slate-600 hover:text-info transition-colors flex items-center gap-2"
            >
              <Globe size={18} />
              <span className="text-[11px] font-bold uppercase">{lang}</span>
            </button>
            
            {isLangOpen && (
              <div className="absolute top-full right-0 bg-white shadow-2xl border border-slate-100 min-w-[160px] animate-in slide-in-from-top-2 duration-200">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsLangOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-[11px] font-bold flex items-center gap-3 hover:bg-slate-50 transition-colors ${
                      lang === l.code ? 'text-info bg-slate-50' : 'text-slate-600'
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href={`https://wa.me/${whatsapp.replace(/\s+/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 text-[#25D366] hover:bg-slate-50 transition-colors border-l border-slate-100 hidden sm:flex"
            aria-label="WhatsApp"
          >
            <MessageCircle size={18} fill="currentColor" />
          </a>
          <button
            onClick={() => setIsSearchOpen(true)}
            className="p-6 text-slate-400 hover:text-info transition-colors border-l border-slate-100"
            aria-label="Arama"
          >
            <Search size={18} />
          </button>
          <a
            href="#appointment"
            className="bg-[#5bc0de] text-white px-8 py-6 text-[11px] font-bold flex items-center gap-2 hover:bg-[#46b8da] transition-colors border-l border-slate-100"
          >
            <Clock size={16} />
            {t.appointment}
          </a>
          
          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-4 text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className={`p-4 text-xs font-bold border-b border-slate-50 ${
                  item.active ? 'bg-gold text-white' : 'text-slate-600'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            {/* Mobile Language Switcher */}
            <div className="p-4 border-b border-slate-50">
              <p className="text-[10px] text-slate-400 font-bold mb-3 uppercase tracking-widest">Select Language</p>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLang(l.code);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-[11px] font-bold p-2 border rounded flex items-center gap-2 transition-colors ${
                      lang === l.code ? 'bg-info border-info text-white' : 'border-slate-100 text-slate-600'
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="p-4 text-xs font-bold text-slate-600 flex items-center gap-2"
            >
              <Search size={16} /> {t.search}
            </button>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col p-6 animate-in fade-in duration-300">
          <div className="flex justify-end mb-12">
            <button 
              onClick={() => setIsSearchOpen(false)}
              className="p-2 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={32} />
            </button>
          </div>
          <div className="max-w-3xl mx-auto w-full">
            <h2 className="text-4xl font-light text-slate-700 mb-8 tracking-tight">{t.search}</h2>
            <div className="relative">
              <input 
                autoFocus
                type="text" 
                placeholder={t.searchPlaceholder}
                className="w-full text-2xl py-4 border-b-2 border-slate-100 focus:border-info outline-none transition-colors bg-transparent"
              />
              <Search className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-300" size={24} />
            </div>
            <p className="mt-4 text-slate-400 text-sm">{t.popularSearches}</p>
          </div>
        </div>
      )}
    </nav>
  );
}
