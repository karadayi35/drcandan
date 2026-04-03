import { motion } from 'motion/react';
import { Star, User } from 'lucide-react';

export default function Testimonials({ settings, t }: { settings: any, t: any }) {
  const testimonials = settings?.testimonials || [
    {
      text: "Throughout our long-term aligner treatment, we were very pleased with the meticulousness, careful application, and attentive follow-up of our dentist, Dr. Ahmet. Your smiling face and positive energy made the process much easier for us.",
      name: "Hasta",
      rating: 5
    },
    {
      text: "Ahmet beye kızımın ortodonti tedavisi için gittik. Kızım 10 yaşında Ahmet bey inanılmaz bir güven verdi. Tedavi sürecimiz çok rahat ve herşey planlandığı gibi oldu. Anlayışı, naifliği ve muhteşem doktorluğu ile çok memnun kaldık.",
      name: "Hasta",
      rating: 5
    },
    {
      text: "Ahmet bey ile yollarımız arkadaşımın tavsiyesi ile kesişti kızımın çene darlığı ve diş teli tedavisini tamamladı. Sürecimizde çok ilgili, her aradığımızda ulaşabildiğimiz çok tatlı doktorumuz oldu kendisi. Tedavimiz çok hızlı kolaylıkla bitti. Deneyimi, bilgisi ve tecrübesi ile şahane bir doktor.",
      name: "Hasta",
      rating: 5
    },
    {
      text: "Kızımın çenesinde bozukluk olduğu için başvurdum. Şeffaf plak tedavisine başladık. Tedavimiz güzel geçiyor şu an için bir sıkıntımız yok. Kendisi ilgili ve alakalı bir doktor. Kısa sürede baya bir yol kat ettik. Çok memnunuz kendisinden.",
      name: "Hasta",
      rating: 5
    },
    {
      text: "İyi ki Ahmet bey diyebilirim kızımın ortodonti tedavisinde ilk aşamada 1 yıl aperey kullandık ve şimdi tel tedavisindeyiz inanılmaz derecede yol aldık ve hala devam etmekteyiz çok memnunuz, kesinlikle tavsiye ederim.",
      name: "Hasta",
      rating: 5
    },
    {
      text: "Çocuklarım için başvurdum. Çocuklarıma diş teli takıldı. Tedavimiz öncesinde ve sonrasında yanında detaylı açıklamalarda bulunuyor. Benim gençliğimde de bana tel taktı. Ben memnun kaldığım için çocuklarımı getirdim. İlgili ve alakalı bir doktor.",
      name: "Hasta",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-title uppercase">{t.title}</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((item: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#f9f9f9] p-8 border border-slate-100"
            >
              <p className="text-sm text-slate-500 leading-relaxed mb-6 italic">
                "{item.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-300 border border-slate-100">
                  <User size={24} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-700">{item.name}</div>
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="bg-[#5bc0de] text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-widest">
            {t.showAll}
          </button>
        </div>
      </div>
    </section>
  );
}
