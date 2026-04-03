import React, { useState } from 'react';
import { Phone, ExternalLink, MessageCircle, Calendar, User, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function Appointment({ settings, t, lang }: { settings: any, t: any, lang: string }) {
  const [selectedDay, setSelectedDay] = useState<any>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1); // 1: Select Time, 2: Fill Form, 3: Success
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    note: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const doctorName = settings?.doctorName || "Ortodontist Dr. Dt. Ahmet Yılmaz";
  const address = settings?.address || "Kavacık, Rüzgarlıbahçe Mahallesi, Cumhuriyet Caddesi, No: 39 Has Oğlu Plaza, Kat: 2, D: 45, 34810 Beykoz/İstanbul 34762 İstanbul, İstanbul";
  const phone = settings?.phone || "+90 216 123 45 67";
  const whatsapp = settings?.whatsapp || "+90 532 123 45 67";
  const workingDays = settings?.workingDays || ["PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA", "CUMARTESİ"];

  const getNext7Days = () => {
    const days = [];
    const turkishDayNames = ["PAZAR", "PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA", "CUMARTESİ"];
    const locale = lang === 'en' ? 'en-US' : 
                   lang === 'tr' ? 'tr-TR' : 
                   lang === 'de' ? 'de-DE' : 
                   lang === 'fr' ? 'fr-FR' : 
                   lang === 'es' ? 'es-ES' : 
                   lang === 'it' ? 'it-IT' : 
                   lang === 'pt' ? 'pt-PT' : 'en-US';
    
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        name: t.dayNames[date.getDay()],
        turkishName: turkishDayNames[date.getDay()],
        date: date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' }),
        fullDate: date.toLocaleDateString(locale)
      });
    }
    return days;
  };

  const days = getNext7Days();

  const timeSlots = [
    "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !selectedTime) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        ...formData,
        day: selectedDay.turkishName, // Store Turkish name for admin panel consistency
        translatedDay: selectedDay.name,
        date: selectedDay.fullDate,
        time: selectedTime,
        createdAt: serverTimestamp(),
        status: 'pending'
      });
      setStep(3);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'appointments');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTimeSelect = (day: any, time: string) => {
    setSelectedDay(day);
    setSelectedTime(time);
  };

  return (
    <section id="appointment" className="py-20 bg-[#f4f8fb]">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl text-center mb-12 text-slate-700 tracking-widest font-light uppercase">{t.title}</h2>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden">
          {step === 1 && (
            <div className="flex flex-col">
              <div className="bg-info p-6 text-white text-center">
                <h3 className="text-xl font-light tracking-wide">{t.subtitle}</h3>
                {selectedTime && (
                  <p className="mt-2 text-sm font-medium bg-white/20 inline-block px-4 py-1 rounded-full">
                    {t.selected}: {selectedDay.name} {selectedDay.date} - {selectedTime}
                  </p>
                )}
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[800px]">
                  <div className="grid grid-cols-7 border-b border-slate-100">
                    {days.map(day => (
                      <div key={day.turkishName} className="py-6 text-center border-r border-slate-100 last:border-r-0">
                        <div className="text-[11px] font-bold text-slate-400 mb-1">{day.name}</div>
                        <div className="text-[11px] text-slate-300">{day.date}</div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 p-4 gap-4 min-h-[400px]">
                    {days.map((day, dayIdx) => (
                      <div key={dayIdx} className="space-y-2">
                        {workingDays.includes(day.turkishName) ? (
                          <div className="flex flex-col gap-2">
                            {timeSlots.map(slot => (
                              <button
                                key={slot}
                                onClick={() => handleTimeSelect(day, slot)}
                                className={`text-[11px] text-center py-2 border rounded transition-all ${
                                  selectedDay?.turkishName === day.turkishName && selectedTime === slot
                                    ? 'bg-info border-info text-white shadow-md scale-105'
                                    : 'border-slate-100 text-slate-600 hover:border-info hover:text-info bg-white'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="h-full flex items-center justify-center text-[10px] text-slate-300 italic">
                            {t.closed}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-center">
                <button
                  disabled={!selectedTime}
                  onClick={() => setStep(2)}
                  className="bg-info text-white px-12 py-3 rounded-full font-bold text-sm hover:bg-info-dark transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {t.form.next} <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-8 md:p-12">
              <button 
                onClick={() => setStep(1)}
                className="text-slate-400 hover:text-info mb-8 flex items-center gap-2 text-sm font-medium transition-colors"
              >
                ← {t.form.back}
              </button>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-light text-slate-700 mb-2">{t.form.title}</h3>
                    <p className="text-slate-400 text-sm">{t.form.subtitle}</p>
                  </div>

                  <div className="bg-slate-50 p-6 rounded-xl space-y-4">
                    <div className="flex items-center gap-3 text-slate-600">
                      <Calendar size={18} className="text-info" />
                      <span className="text-sm font-medium">{selectedDay.name}, {selectedDay.date}</span>
                    </div>
                    <div className="flex items-center gap-3 text-slate-600">
                      <Clock size={18} className="text-info" />
                      <span className="text-sm font-medium">{selectedTime}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center shrink-0">
                        <Phone size={18} className="text-info" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t.form.contact}</p>
                        <p className="text-sm text-slate-600">{phone}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">{t.form.name}</label>
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full p-3 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-info outline-none transition-all"
                        placeholder={t.form.namePlaceholder}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">{t.form.surname}</label>
                      <input
                        required
                        type="text"
                        value={formData.surname}
                        onChange={e => setFormData({...formData, surname: e.target.value})}
                        className="w-full p-3 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-info outline-none transition-all"
                        placeholder={t.form.surnamePlaceholder}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">{t.form.phone}</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-info outline-none transition-all"
                      placeholder="05xx xxx xx xx"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-400 uppercase ml-1">{t.form.notes}</label>
                    <textarea
                      rows={4}
                      value={formData.note}
                      onChange={e => setFormData({...formData, note: e.target.value})}
                      className="w-full p-3 bg-slate-50 border border-slate-100 rounded-lg focus:ring-2 focus:ring-info outline-none transition-all resize-none"
                      placeholder={t.form.notesPlaceholder}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-info text-white py-4 rounded-lg font-bold hover:bg-info-dark transition-all shadow-lg disabled:opacity-50 mt-4"
                  >
                    {isSubmitting ? t.form.submitting : t.form.confirm}
                  </button>
                </form>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="p-12 text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-3xl font-light text-slate-700">{t.successTitle}</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                {t.successDesc.replace('{name}', formData.name).replace('{surname}', formData.surname).replace('{day}', selectedDay.name).replace('{time}', selectedTime)}
              </p>
              <button
                onClick={() => {
                  setStep(1);
                  setSelectedTime(null);
                  setFormData({ name: '', surname: '', phone: '', note: '' });
                }}
                className="bg-info text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-info-dark transition-all shadow-lg mt-8"
              >
                {t.newAppointment}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
