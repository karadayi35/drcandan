import { motion } from 'motion/react';

export default function Services({ settings, t }: { settings: any, t: any }) {
  const services = settings?.services || [
    "Sürgülü Protezler",
    "Erken Ortodontik Tedavi",
    "Diş Taşı Temizliği",
    "Diş Kaplama",
    "Ağız Bakımı(Diş ve Diş Eti Bakımı)",
    "Randevu",
    "Çene Darlıkları Tedavisi",
    "Seyyar Apere",
    "Ortodontik Tedavi",
    "Koruyucu Diş Hekimliği",
    "Estetik Braketler",
    "Gülüş Tasarımı",
    "Ortodonti Randevusu",
    "Horlama Apareyi",
    "Hareketli Ortodontik Tedavi",
    "Hareketli Damaklık Tedavisi"
  ];

  return (
    <section id="services" className="py-20 bg-[#f9f9f9]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="section-title uppercase">{t.title}</h2>
        
        <div className="bg-white shadow-sm border border-slate-100 rounded overflow-hidden">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`p-4 text-center text-sm font-medium text-slate-600 border-b border-slate-50 last:border-b-0 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
            >
              {service}
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button className="bg-[#5bc0de] text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-widest">
            {t.showAll}
          </button>
        </div>
      </div>
    </section>
  );
}
