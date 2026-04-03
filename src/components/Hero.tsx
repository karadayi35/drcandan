import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Hero({ settings, t }: { settings: any, t: any }) {
  const [bgImageLoaded, setBgImageLoaded] = useState(true);
  const doctorName = settings?.doctorName || "UZM. DR. ALİ CANDAN";
  const specialty = settings?.specialty || "Ortodonti, Diş Hekimi";
  const profileImage = settings?.profileImageUrl || "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400";
  
  const hasHeroBg = settings?.heroBgUrl && settings.heroBgUrl.trim() !== "" && bgImageLoaded;

  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center text-center overflow-hidden bg-[#0c2461]">
      {/* Background Image or Abstract Blue Background */}
      <div className="absolute inset-0 z-0">
        {hasHeroBg ? (
          <>
            <img 
              src={settings.heroBgUrl} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={() => setBgImageLoaded(false)}
            />
            <div className="absolute inset-0 bg-black/40" />
          </>
        ) : (
          <>
            {/* Base Gradient - Deep Blue */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0c2461] via-[#1e3799] to-[#0a3d62]" />
            
            {/* Decorative Blurs to match the provided image's abstract spots */}
            <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-[#38ada9] rounded-full blur-[120px] opacity-40 animate-pulse" />
            <div className="absolute bottom-[-30%] right-[-10%] w-[80%] h-[80%] bg-[#079992] rounded-full blur-[150px] opacity-30" />
            <div className="absolute top-[10%] right-[5%] w-[40%] h-[50%] bg-[#6a89cc] rounded-full blur-[100px] opacity-20" />
            <div className="absolute bottom-[10%] left-[10%] w-[30%] h-[40%] bg-[#4a69bd] rounded-full blur-[80px] opacity-30" />
            
            {/* Subtle Overlay for texture and depth */}
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/5 to-black/40" />
          </>
        )}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-white">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full border-4 border-white overflow-hidden shadow-2xl">
            <img 
              src={profileImage} 
              alt={doctorName}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl font-light mb-2 tracking-tight"
        >
          {doctorName}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl font-light opacity-80 mb-4"
        >
          {specialty}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-2 text-sm font-bold tracking-widest mb-8 opacity-90"
        >
          <MapPin size={16} className="text-info" />
          <span>{settings?.heroLocation || t.location}</span>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#appointment" className="bg-white text-[#006699] px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-slate-100 transition-all shadow-lg">
            <Clock size={18} />
            {t.appointment}
          </a>
          <a 
            href={`tel:${settings?.phone || "+90 216 123 45 67"}`}
            className="bg-info text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-info-dark transition-all shadow-lg"
          >
            <Phone size={18} />
            {t.call}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
