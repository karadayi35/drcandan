/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Appointment from './components/Appointment';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import FloatingButtons from './components/FloatingButtons';
import { db } from './firebase';
import { doc, onSnapshot } from 'firebase/firestore';
import { translations } from './translations';

export type Language = 'en' | 'tr' | 'de' | 'fr' | 'es' | 'it' | 'pt';

export default function App() {
  const [isAdmin, setIsAdmin] = useState(window.location.search.includes('admin=true'));
  const [settings, setSettings] = useState<any>(null);
  const [lang, setLang] = useState<Language>('en');

  const t = translations[lang];

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'doctor'), (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }
    });
    return () => unsub();
  }, []);

  if (isAdmin) {
    return <AdminPanel t={t} />;
  }

  return (
    <div className="min-h-screen bg-white selection:bg-primary/10 selection:text-primary">
      <main>
        <Navbar settings={settings} lang={lang} setLang={setLang} t={t.nav} />
        <Hero settings={settings} t={t.hero} />
        <About settings={settings} t={t.about} />
        <Appointment settings={settings} t={t.appointment} lang={lang} />
        <Services settings={settings} t={t.services} />
        <Testimonials settings={settings} t={t.testimonials} />
        <Gallery settings={settings} t={t.gallery} />
        <Contact settings={settings} t={t.contact} />
      </main>
      <Footer settings={settings} t={t.footer} />
      <FloatingButtons settings={settings} t={t.floating} />
    </div>
  );
}


