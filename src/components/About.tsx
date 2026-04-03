import { motion } from 'motion/react';
import { MessageSquare, BookOpen, MessageCircle, Heart, Activity, CheckSquare, Instagram, Facebook, Twitter } from 'lucide-react';

export default function About({ settings, t }: { settings: any, t: any }) {
  const doctorName = settings?.doctorName || "Uzm. Dr. Ahmet Yılmaz";
  const bio = settings?.bio || "I was born in Urfa on January 15, 1975. I graduated from the Faculty of Dentistry at Marmara University in 1997. I worked as a dentist in my own private clinic for two years. In 1999, I began my PhD program in Orthodontics at the Department of Orthodontics, Faculty of Dentistry, Marmara University. In 2004, I completed my doctoral thesis and received the title of Specialist Orthodontist. I am a member of the Turkish Orthodontic Society and the World Orthodontic Federation. Throughout my specialization and afterwards, I have attended national and international congresses and symposiums, and I continue to closely follow developments in orthodontics by participating in related events.";
  const instagram = settings?.instagram;
  const facebook = settings?.facebook;
  const twitter = settings?.twitter;
  const education = settings?.education || [
    "Marmara Üniversitesi Diş Hekimliği Fakültesi",
    "Marmara Üniversitesi Ortodonti ABD Ortodonti Doktora"
  ];
  const languages = settings?.languages || ["İngilizce"];
  const interests = settings?.interests || [
    "Diş Çapraşıklığı",
    "Sınıf 3 Malokluzyonlar",
    "Sınıf 2 Malokluzyonlar",
    "Çene Problemleri"
  ];

  return (
    <section id="about" className="py-20 bg-[#f4f8fb]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl text-center mb-16 text-slate-700 tracking-widest font-light uppercase">{t.title}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Column 1: Bio */}
          <div className="bg-white p-10 shadow-sm flex flex-col items-center text-center h-fit">
            <MessageSquare size={48} className="text-gold mb-6 opacity-80" />
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-8">{t.bioTitle}</h3>
            <p className="text-[13px] text-slate-500 leading-relaxed text-justify whitespace-pre-line">
              {bio}
            </p>
          </div>

          {/* Column 2: Education & Socials */}
          <div className="flex flex-col gap-8">
            {/* Education */}
            <div className="bg-white p-10 shadow-sm flex flex-col items-center text-center">
              <BookOpen size={48} className="text-gold mb-6 opacity-80" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-8">{t.educationTitle}</h3>
              <ul className="text-[13px] text-slate-500 space-y-6 text-left w-full">
                {education.map((item: string, index: number) => (
                  <li key={index} className="flex gap-4 items-start">
                    <CheckSquare size={20} className="text-info shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials */}
            <div className="bg-white p-10 shadow-sm flex flex-col items-center text-center">
              <div className="relative mb-6">
                <Heart size={48} className="text-gold opacity-80" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full opacity-40" />
                <div className="absolute -top-3 right-2 w-2 h-2 bg-gold rounded-full opacity-40" />
              </div>
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-8">{t.socialTitle}</h3>
              <div className="flex justify-center gap-4">
                {instagram && (
                  <a href={instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#517fa4] text-white rounded flex items-center justify-center hover:opacity-90 transition-opacity">
                    <Instagram size={20} />
                  </a>
                )}
                {facebook && (
                  <a href={facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#3b5998] text-white rounded flex items-center justify-center hover:opacity-90 transition-opacity">
                    <Facebook size={20} />
                  </a>
                )}
                {twitter && (
                  <a href={twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-[#1da1f2] text-white rounded flex items-center justify-center hover:opacity-90 transition-opacity">
                    <Twitter size={20} />
                  </a>
                )}
                {!instagram && !facebook && !twitter && (
                  <p className="text-[11px] text-slate-400">{t.noSocial}</p>
                )}
              </div>
            </div>
          </div>

          {/* Column 3: Languages & Interests */}
          <div className="flex flex-col gap-8">
            {/* Languages */}
            <div className="bg-white p-10 shadow-sm flex flex-col items-center text-center">
              <MessageCircle size={48} className="text-gold mb-6 opacity-80" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-8">{t.languagesTitle}</h3>
              <div className="flex flex-col gap-4 text-[13px] text-slate-500 w-full justify-start">
                {languages.map((lang: string, index: number) => (
                  <div key={index} className="flex items-center gap-4">
                    <CheckSquare size={20} className="text-info shrink-0" />
                    <span>{lang}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="bg-white p-10 shadow-sm flex flex-col items-center text-center flex-grow">
              <Activity size={48} className="text-gold mb-6 opacity-80" />
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-8">{t.interestsTitle}</h3>
              <ul className="text-[13px] text-slate-500 w-full text-left">
                {interests.map((item: string, index: number) => (
                  <li key={index} className="flex items-center gap-4 py-2 border-b border-slate-50 last:border-0">
                    <CheckSquare size={18} className="text-info shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
