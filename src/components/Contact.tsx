import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact({ settings, t }: { settings: any, t: any }) {
  const phone = settings?.phone || "+90 (212) 123 45 67";
  const address = settings?.address || "Nişantaşı, İstanbul";
  const clinicName = settings?.clinicName || "Ortodontist Dr. Dt. Ahmet Yılmaz Muayenehanesi";
  const mapsUrl = settings?.googleMapsEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3006.879482604625!2d29.0967383!3d41.1044444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac9936376789b%3A0x679350434638!2sOrtodontist%20Dr.%20Dt.%20G%C3%BClay%20Durmu%C5%9F%20Muayenehanesi!5e0!3m2!1str!2str!4v1712050000000!5m2!1str!2str";

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err: any) {
      console.error("Message send failed:", err);
      setError(t.form.error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="section-title uppercase">{t.title}</h2>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <h3 className="text-2xl text-primary font-serif">{clinicName}</h3>
            <p className="text-slate-600">{t.subtitle}</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="font-bold">{t.info.phone}</div>
                  <div className="text-slate-600">{phone}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-bold">{t.info.email}</div>
                  <div className="text-slate-600">info@uzmdrgulaydurmus.com</div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-bold">{t.info.address}</div>
                  <div className="text-slate-600">{address}</div>
                </div>
              </div>
            </div>

            {/* Map Integration */}
            <div className="w-full h-[300px] rounded-lg overflow-hidden shadow-md border border-slate-200">
              <iframe 
                src={mapsUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Klinik Konumu"
              ></iframe>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg h-fit">
            {isSubmitted ? (
              <div className="flex flex-col items-center text-center py-12 space-y-4">
                <CheckCircle2 size={64} className="text-green-500" />
                <h3 className="text-xl font-bold text-slate-800">{t.form.successTitle}</h3>
                <p className="text-slate-600">{t.form.successDesc}</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-primary font-bold hover:underline"
                >
                  {t.form.new}
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  placeholder={t.form.namePlaceholder} 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-primary" 
                />
                <input 
                  type="email" 
                  placeholder={t.form.emailPlaceholder} 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-primary" 
                />
                <input 
                  type="tel" 
                  placeholder={t.form.phonePlaceholder} 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-primary" 
                />
                <textarea 
                  placeholder={t.form.messagePlaceholder} 
                  rows={4} 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full p-3 border border-slate-200 rounded focus:outline-none focus:border-primary"
                ></textarea>
                
                {error && <p className="text-red-500 text-xs font-bold">{error}</p>}
                
                <button 
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? t.form.submitting : (
                    <>
                      <Send size={18} />
                      {t.form.send}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
