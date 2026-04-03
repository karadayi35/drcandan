import { useState, useEffect, FormEvent, ChangeEvent } from 'react';
import { auth, db, storage } from '../firebase';
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot, collection, query, orderBy, deleteDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Save, LogOut, CheckCircle, XCircle, Upload, Image as ImageIcon, Instagram, Facebook, Twitter, Trash2, Plus, Mail, User as UserIcon, Phone as PhoneIcon, Calendar, Lock, User } from 'lucide-react';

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

const ADMIN_EMAILS = [
  import.meta.env.VITE_ADMIN_EMAIL,
  "aalikirmizigul89@gmail.com",
  "aalikirmizigul@gmail.com",
  "akirmizigul35@gmail.com"
].filter(Boolean);

const isAdminEmail = (email: string | null) => email && ADMIN_EMAILS.includes(email);

export default function AdminPanel({ t }: { t: any }) {
  const [user, setUser] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
  const [activeTab, setActiveTab] = useState<'settings' | 'messages' | 'appointments'>('settings');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  useEffect(() => {
    let unsubSettings: (() => void) | null = null;
    let unsubMessages: (() => void) | null = null;
    let unsubAppointments: (() => void) | null = null;

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      
      // Clean up previous subscriptions
      if (unsubSettings) unsubSettings();
      if (unsubMessages) unsubMessages();
      if (unsubAppointments) unsubAppointments();

      if (u && isAdminEmail(u.email)) {
        setLoading(true);
        
        // Settings subscription
        const docRef = doc(db, 'settings', 'doctor');
        unsubSettings = onSnapshot(docRef, (docSnap) => {
          if (docSnap.exists()) {
            setSettings(docSnap.data());
          } else {
            setSettings({
              doctorName: "UZM. DR. ALİ CANDAN",
              specialty: "ORTODONTİ, DİŞ HEKİMİ",
              phone: "+90 216 123 45 67",
              whatsapp: "+90 532 123 45 67",
              address: "Kavacık, Rüzgarlıbahçe Mahallesi, Cumhuriyet Caddesi, No: 39 Has Oğlu Plaza, Kat: 2, D: 45, 34810 Beykoz/İstanbul 34762 İstanbul, İstanbul",
              clinicName: "Ortodontist Dr. Dt. Ali Candan Muayenehanesi",
              googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3006.879482604625!2d29.0967383!3d41.1044444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac9936376789b%3A0x679350434638!2sOrtodontist%20Dr.%20Dt.%20G%C3%BClay%20Durmu%C5%9F%20Muayenehanesi!5e0!3m2!1str!2str!4v1712050000000!5m2!1str!2str",
              workingDays: ["PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA", "CUMARTESİ"],
              logoUrl: "",
              profileImageUrl: "",
              heroBgUrl: "",
              heroLocation: "İSTANBUL, ÜSKÜDAR",
              instagram: "",
              facebook: "",
              twitter: "",
              gallery: [
                "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
                "https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=800"
              ],
              bio: "1975 yılında Rize'de doğdum. 1997 yılında Marmara Üniversitesi Diş Hekimliği Fakültesini bitirdim. İki yıl kendi özel muayenehanemde Diş Hekimliği yaptım. 1999 yılında Marmara Üniversitesi Diş Hekimliği Fakültesi Ortodonti ABD'da Ortodontide Doktora Programına başladım. 2004 yılında doktora tezimi vererek Ortodontide Uzman Doktor ünvanını aldım. Türk Ortodonti Derneği ve Dünya Ortodonti Derneği üyesiyim. Uzmanlığım boyunca ve sonrasında yurtiçi ve yurtdışı kongrelere ve sempozyumlara katıldım ve halen uzmanlığım ile ilgili kongre ve sempozyumlara katılarak ortodontideki gelişmeleri yakından takip etmekteyim.",
              education: ["Marmara Üniversitesi Diş Hekimliği Fakültesi", "Marmara Üniversitesi Ortodonti ABD Ortodonti Doktora"],
              languages: ["İngilizce"],
              interests: ["Diş Çapraşıklığı", "Sınıf 3 Malokluzyonlar", "Sınıf 2 Malokluzyonlar", "Çene Problemleri", "Gömülü Dişler", "Dudak - Damak Yarıkları", "Çarpık Diş", "Ağız Kokusu", "Diş Ağrısı", "Diş ve Diş eti hastalıkları", "Diş Çürükleri", "Periimplantitis", "Perikoronitis", "Çocuk Diş Tedavisi", "Çene Bozukluğu", "Bonding", "Endodonti", "Ayrık Dişler", "Periodontoloji", "Lazer Cerrahisi", "Temporomandibular Eklem (TME) Rahatsızlıkları"],
              services: ["Sürgülü Protezler", "Erken Ortodontik Tedavi", "Diş Taşı Temizliği", "Diş Kaplama", "Ağız Bakımı(Diş ve Diş Eti Bakımı)", "Randevu", "Çene Darlıkları Tedavisi", "Seyyar Apere", "Ortodontik Tedavi", "Koruyucu Diş Hekimliği", "Estetik Braketler", "Gülüş Tasarımı", "Ortodonti Randevusu", "Horlama Apareyi", "Hareketli Ortodontik Tedavi", "Hareketli Damaklık Tedavisi"],
              testimonials: [
                {
                  text: "Uzun süren plak tedavimiz boyunca diş hekimimiz Gülay hanımın titiz planlaması, özenli uygulamaları ve dikkatli takibi sonunda çok memnun bir şekilde sonuca ulaştık. Güler yüzünüz ve güzel enerjiniz bizim için süreci çok kolaylaştırdı.",
                  name: "Hasta",
                  rating: 5
                },
                {
                  text: "Gülay hanıma kızımın ortodonti tedavisi için gittik. Kızım 10 yaşında Gülay hanım inanılmaz bir güven verdi. Tedavi sürecimiz çok rahat ve herşey planlandığı gibi oldu. Anlayışı, naifliği ve muhteşem doktorluğu ile çok memnun kaldık.",
                  name: "Hasta",
                  rating: 5
                }
              ]
            });
          }
          setLoading(false);
        });

        // Messages subscription
        const messagesRef = collection(db, 'messages');
        const qMsg = query(messagesRef, orderBy('createdAt', 'desc'));
        unsubMessages = onSnapshot(qMsg, (snapshot) => {
          const msgs = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setMessages(msgs);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, 'messages');
        });

        // Appointments subscription
        const appointmentsRef = collection(db, 'appointments');
        const qApp = query(appointmentsRef, orderBy('createdAt', 'desc'));
        unsubAppointments = onSnapshot(qApp, (snapshot) => {
          const apps = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setAppointments(apps);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, 'appointments');
        });
      } else {
        setLoading(false);
      }
    });

    return () => {
      unsubscribe();
      if (unsubSettings) unsubSettings();
      if (unsubMessages) unsubMessages();
      if (unsubAppointments) unsubAppointments();
    };
  }, []);

  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setMessage(null);
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
    } catch (error: any) {
      console.error("Login failed", error);
      let errorMsg = "Giriş yapılamadı.";
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        errorMsg = "Geçersiz kullanıcı adı veya şifre.";
      } else if (error.code === 'auth/too-many-requests') {
        errorMsg = "Çok fazla deneme yapıldı. Lütfen daha sonra tekrar deneyin.";
      } else {
        errorMsg += ` (${error.message || error.code})`;
      }
      setMessage({ text: errorMsg, type: 'error' });
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    signOut(auth);
    setMessage(null);
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm("Bu mesajı silmek istediğinize emin misiniz?")) return;
    try {
      await deleteDoc(doc(db, 'messages', id));
    } catch (error) {
      console.error("Message delete failed:", error);
      handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
    }
  };

  const handleDeleteAppointment = async (id: string) => {
    if (!window.confirm("Bu randevuyu silmek istediğinize emin misiniz?")) return;
    try {
      await deleteDoc(doc(db, 'appointments', id));
    } catch (error) {
      console.error("Appointment delete failed:", error);
      handleFirestoreError(error, OperationType.DELETE, `appointments/${id}`);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    console.log("Kaydetme işlemi başlatıldı...", settings);

    // Create a timeout to prevent infinite loading
    const timeoutId = setTimeout(() => {
      if (saving) {
        setSaving(false);
        setMessage({ text: "İşlem çok uzun sürdü. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.", type: 'error' });
      }
    }, 15000);

    try {
      // Save to the single 'settings/doctor' document
      await setDoc(doc(db, 'settings', 'doctor'), settings);
      clearTimeout(timeoutId);
      console.log("Kaydetme başarılı!");
      setMessage({ text: "Ayarlar başarıyla kaydedildi!", type: 'success' });
    } catch (error: any) {
      clearTimeout(timeoutId);
      console.error("Kaydetme hatası detayı:", error);
      
      let errorMsg = "Kaydetme sırasında bir hata oluştu.";
      if (error.code === 'permission-denied') {
        errorMsg = "Yetki hatası: Bu işlemi yapmaya izniniz yok veya girdiğiniz veriler kurallara uymuyor (Örn: Çok uzun metin).";
      } else if (error.code === 'unavailable') {
        errorMsg = "Servis şu an kullanılamıyor. Lütfen internetinizi kontrol edin.";
      }
      
      setMessage({ text: errorMsg, type: 'error' });
      handleFirestoreError(error, OperationType.WRITE, 'settings/doctor');
    } finally {
      setSaving(false);
    }
  };

  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>, field: string, isGallery: boolean = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // File size validation (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessage({ text: "Dosya çok büyük! Maksimum 5MB yükleyebilirsiniz.", type: 'error' });
      return;
    }

    setUploading(field);
    setUploadProgress(0);
    setMessage(null);

    try {
      const storageRef = ref(storage, `doctor/${field}_${Date.now()}`);
      console.log("Starting upload to:", storageRef.fullPath);
      
      // Using uploadBytes as it's often more compatible with CORS-restricted environments
      const result = await uploadBytes(storageRef, file);
      console.log("Upload complete:", result);
      
      const downloadURL = await getDownloadURL(result.ref);
      
      if (isGallery) {
        const currentGallery = settings.gallery || [];
        setSettings({ ...settings, gallery: [...currentGallery, downloadURL] });
      } else {
        setSettings({ ...settings, [field]: downloadURL });
      }
      setMessage({ text: "Resim başarıyla yüklendi!", type: 'success' });
    } catch (error: any) {
      console.error("Upload failed:", error);
      
      let errorMsg = "Resim yüklenirken bir hata oluştu.";
      if (error.message?.includes('CORS') || error.code === 'storage/unauthorized') {
        errorMsg = "Güvenlik (CORS) engeline takıldı. Lütfen uygulamayı sağ üstteki butondan YENİ SEKMEDE açarak tekrar deneyin.";
      } else {
        errorMsg += ` (${error.message || "Bilinmeyen hata"})`;
      }
      
      setMessage({ text: errorMsg, type: 'error' });
    } finally {
      setUploading(null);
      setUploadProgress(0);
    }
  };

  const removeGalleryImage = (index: number) => {
    const newGallery = [...(settings.gallery || [])];
    newGallery.splice(index, 1);
    setSettings({ ...settings, gallery: newGallery });
  };

  const toggleDay = (day: string) => {
    const currentDays = settings.workingDays || [];
    if (currentDays.includes(day)) {
      setSettings({ ...settings, workingDays: currentDays.filter((d: string) => d !== day) });
    } else {
      setSettings({ ...settings, workingDays: [...currentDays, day] });
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Yükleniyor...</div>;

  if (!user || !isAdminEmail(user.email)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full space-y-8">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={32} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">{t.login.title}</h1>
            <p className="text-slate-500 text-sm">{t.login.subtitle}</p>
          </div>
          
          {message && (
            <div className={`p-4 rounded-lg flex items-center gap-3 text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message.type === 'success' ? <CheckCircle size={16} /> : <XCircle size={16} />}
              {message.text}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">{t.login.username}</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                <input
                  required
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">{t.login.password}</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                <input
                  required
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-primary outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? t.login.loading : t.login.button}
            </button>
          </form>
          
          {user && !isAdminEmail(user.email) && (
            <div className="space-y-4 pt-4 border-t border-slate-100 text-center">
              <p className="text-red-500 text-sm font-medium">Yetkisiz e-posta adresi: {user.email}</p>
              <button 
                onClick={handleLogout}
                className="text-primary text-sm font-bold hover:underline"
              >
                Farklı bir hesapla giriş yap
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  const days = ["PAZARTESİ", "SALI", "ÇARŞAMBA", "PERŞEMBE", "CUMA", "CUMARTESİ", "PAZAR"];

  return (
    <div className="min-h-screen bg-slate-50 p-6 lg:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <h1 className="text-3xl font-bold text-slate-800">Yönetim Paneli</h1>
              {settings && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{settings.doctorName}</span>
                  <span className="text-[10px] text-slate-400">|</span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{settings.specialty}</span>
                </div>
              )}
            </div>
            <div className="flex bg-white rounded-lg p-1 shadow-sm border border-slate-200">
              <button 
                onClick={() => setActiveTab('settings')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${activeTab === 'settings' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Ayarlar
              </button>
              <button 
                onClick={() => setActiveTab('appointments')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'appointments' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Randevular
                {appointments.length > 0 && (
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeTab === 'appointments' ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                    {appointments.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setActiveTab('messages')}
                className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'messages' ? 'bg-primary text-white' : 'text-slate-500 hover:bg-slate-50'}`}
              >
                Mesajlar
                {messages.length > 0 && (
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeTab === 'messages' ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                    {messages.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="text-slate-500 hover:text-red-500 flex items-center gap-2 transition-colors"
          >
            <LogOut size={20} />
            Çıkış Yap
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
            {message.text}
          </div>
        )}

        {activeTab === 'settings' ? (
          settings ? (
            <form onSubmit={handleSave} className="bg-white p-8 rounded-xl shadow-sm space-y-8">
              {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Doktor Adı</label>
              <input 
                type="text" 
                value={settings.doctorName}
                onChange={(e) => setSettings({ ...settings, doctorName: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Uzmanlık</label>
              <input 
                type="text" 
                value={settings.specialty}
                onChange={(e) => setSettings({ ...settings, specialty: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Hero Konumu (Örn: İSTANBUL, ÜSKÜDAR)</label>
              <input 
                type="text" 
                value={settings.heroLocation || ''}
                onChange={(e) => setSettings({ ...settings, heroLocation: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-600">Hakkımda (Birkaç Kelime İle...)</label>
            <textarea 
              value={settings.bio || ''}
              onChange={(e) => setSettings({ ...settings, bio: e.target.value })}
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none h-48"
              placeholder="Hakkınızda kısa bir yazı yazın..."
            />
          </div>

          {/* Education & Languages */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Okullar / Eğitimler</h3>
              <div className="space-y-3">
                {(settings.education || []).map((item: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <input 
                      type="text" 
                      value={item}
                      onChange={(e) => {
                        const newEdu = [...settings.education];
                        newEdu[index] = e.target.value;
                        setSettings({ ...settings, education: newEdu });
                      }}
                      className="flex-1 p-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button 
                      type="button"
                      onClick={() => {
                        const newEdu = settings.education.filter((_: any, i: number) => i !== index);
                        setSettings({ ...settings, education: newEdu });
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button 
                  type="button"
                  onClick={() => setSettings({ ...settings, education: [...(settings.education || []), ""] })}
                  className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
                >
                  <Plus size={14} /> YENİ EĞİTİM EKLE
                </button>
              </div>
            </div>

            {/* Languages */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Bilinen Diller</h3>
              <div className="space-y-3">
                {(settings.languages || []).map((item: string, index: number) => (
                  <div key={index} className="flex gap-2">
                    <input 
                      type="text" 
                      value={item}
                      onChange={(e) => {
                        const newLang = [...settings.languages];
                        newLang[index] = e.target.value;
                        setSettings({ ...settings, languages: newLang });
                      }}
                      className="flex-1 p-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                    />
                    <button 
                      type="button"
                      onClick={() => {
                        const newLang = settings.languages.filter((_: any, i: number) => i !== index);
                        setSettings({ ...settings, languages: newLang });
                      }}
                      className="p-2 text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                <button 
                  type="button"
                  onClick={() => setSettings({ ...settings, languages: [...(settings.languages || []), ""] })}
                  className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
                >
                  <Plus size={14} /> YENİ DİL EKLE
                </button>
              </div>
            </div>
          </div>

          {/* Interests */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">İlgi Alanları</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(settings.interests || []).map((item: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <input 
                    type="text" 
                    value={item}
                    onChange={(e) => {
                      const newInterests = [...settings.interests];
                      newInterests[index] = e.target.value;
                      setSettings({ ...settings, interests: newInterests });
                    }}
                    className="flex-1 p-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      const newInterests = settings.interests.filter((_: any, i: number) => i !== index);
                      setSettings({ ...settings, interests: newInterests });
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <button 
              type="button"
              onClick={() => setSettings({ ...settings, interests: [...(settings.interests || []), ""] })}
              className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
            >
              <Plus size={14} /> YENİ İLGİ ALANI EKLE
            </button>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Hizmetler</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(settings.services || []).map((item: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <input 
                    type="text" 
                    value={item}
                    onChange={(e) => {
                      const newServices = [...settings.services];
                      newServices[index] = e.target.value;
                      setSettings({ ...settings, services: newServices });
                    }}
                    className="flex-1 p-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      const newServices = settings.services.filter((_: any, i: number) => i !== index);
                      setSettings({ ...settings, services: newServices });
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 transition-colors rounded-lg"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
            <button 
              type="button"
              onClick={() => setSettings({ ...settings, services: [...(settings.services || []), ""] })}
              className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
            >
              <Plus size={14} /> YENİ HİZMET EKLE
            </button>
          </div>

          {/* Contact Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Telefon (Ara Butonu)</label>
              <input 
                type="text" 
                value={settings.phone}
                onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">WhatsApp Numarası</label>
              <input 
                type="text" 
                value={settings.whatsapp}
                onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>

          {/* Address */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Muayenehane Adı</label>
              <input 
                type="text" 
                value={settings.clinicName || ''}
                onChange={(e) => setSettings({ ...settings, clinicName: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                placeholder="Örn: Ortodontist Dr. Dt. Ahmet Yılmaz Muayenehanesi"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">Adres</label>
              <textarea 
                value={settings.address}
                onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none h-12"
                required
              />
            </div>
          </div>

          {/* Google Maps Embed URL */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-600">Google Haritalar Yerleştirme (Embed) URL</label>
              <a 
                href="https://www.google.com/maps" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] text-primary hover:underline"
              >
                Haritalardan URL nasıl alınır?
              </a>
            </div>
            <input 
              type="text" 
              value={settings.googleMapsEmbedUrl || ''}
              onChange={(e) => setSettings({ ...settings, googleMapsEmbedUrl: e.target.value })}
              className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none text-xs"
              placeholder="https://www.google.com/maps/embed?pb=..."
            />
            <p className="text-[10px] text-slate-400 italic">
              Google Haritalar'da yerinizi bulun, "Paylaş" &rarr; "Harita yerleştir" kısmındaki iframe içindeki 'src' linkini buraya yapıştırın.
            </p>
          </div>

          {/* Testimonials */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Hasta ve Danışan Görüşleri</h3>
            <div className="space-y-6">
              {(settings.testimonials || []).map((item: any, index: number) => (
                <div key={index} className="p-4 border border-slate-100 rounded-lg bg-slate-50 space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-400">GÖRÜŞ #{index + 1}</span>
                    <button 
                      type="button"
                      onClick={() => {
                        const newTestimonials = settings.testimonials.filter((_: any, i: number) => i !== index);
                        setSettings({ ...settings, testimonials: newTestimonials });
                      }}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500">İsim / Ünvan</label>
                      <input 
                        type="text" 
                        value={item.name}
                        onChange={(e) => {
                          const newTestimonials = [...settings.testimonials];
                          newTestimonials[index] = { ...item, name: e.target.value };
                          setSettings({ ...settings, testimonials: newTestimonials });
                        }}
                        className="w-full p-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-primary"
                        placeholder="Örn: Hasta, Danışan, Ahmet Y."
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500">Puan (1-5)</label>
                      <select 
                        value={item.rating}
                        onChange={(e) => {
                          const newTestimonials = [...settings.testimonials];
                          newTestimonials[index] = { ...item, rating: parseInt(e.target.value) };
                          setSettings({ ...settings, testimonials: newTestimonials });
                        }}
                        className="w-full p-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-primary"
                      >
                        {[1, 2, 3, 4, 5].map(num => (
                          <option key={num} value={num}>{num} Yıldız</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500">Görüş Metni</label>
                    <textarea 
                      value={item.text}
                      onChange={(e) => {
                        const newTestimonials = [...settings.testimonials];
                        newTestimonials[index] = { ...item, text: e.target.value };
                        setSettings({ ...settings, testimonials: newTestimonials });
                      }}
                      className="w-full p-2 border border-slate-200 rounded text-sm outline-none focus:ring-1 focus:ring-primary h-24"
                      placeholder="Hasta görüşünü buraya yazın..."
                    />
                  </div>
                </div>
              ))}
              <button 
                type="button"
                onClick={() => setSettings({ ...settings, testimonials: [...(settings.testimonials || []), { name: "Hasta", text: "", rating: 5 }] })}
                className="text-primary text-xs font-bold flex items-center gap-1 hover:underline"
              >
                <Plus size={14} /> YENİ GÖRÜŞ EKLE
              </button>
            </div>
          </div>

          {/* Working Days */}
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-600">Çalışma Günleri (Randevu Kabul Edilen Günler)</label>
            <div className="flex flex-wrap gap-3">
              {days.map(day => (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${
                    settings.workingDays?.includes(day)
                      ? 'bg-primary text-white'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Görsel Ayarları</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Logo */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-slate-600">Logo</label>
                  <span className="text-[10px] text-slate-400">Önerilen: 200x200px (Kare)</span>
                </div>
                <div className="relative group aspect-square bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                  {settings.logoUrl ? (
                    <img src={settings.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                  ) : (
                    <ImageIcon className="text-slate-300" size={40} />
                  )}
                  <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Upload className="text-white" size={24} />
                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'logoUrl')} accept="image/*" />
                  </label>
                  {uploading === 'logoUrl' && <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center text-xs font-bold">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mb-1"></div>
                    <span>Yükleniyor...</span>
                  </div>}
                </div>
                <input 
                  type="text" 
                  value={settings.logoUrl}
                  onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-200 rounded outline-none"
                  placeholder="Veya URL yapıştırın"
                />
              </div>

              {/* Profile Image */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-slate-600">Profil Resmi</label>
                  <span className="text-[10px] text-slate-400">Önerilen: 400x400px (Kare)</span>
                </div>
                <div className="relative group aspect-square bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                  {settings.profileImageUrl ? (
                    <img src={settings.profileImageUrl} alt="Profil" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="text-slate-300" size={40} />
                  )}
                  <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Upload className="text-white" size={24} />
                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'profileImageUrl')} accept="image/*" />
                  </label>
                  {uploading === 'profileImageUrl' && <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center text-xs font-bold">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mb-1"></div>
                    <span>Yükleniyor...</span>
                  </div>}
                </div>
                <input 
                  type="text" 
                  value={settings.profileImageUrl}
                  onChange={(e) => setSettings({ ...settings, profileImageUrl: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-200 rounded outline-none"
                  placeholder="Veya URL yapıştırın"
                />
              </div>

              {/* Hero Background */}
              <div className="space-y-4">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-bold text-slate-600">Hero Arka Plan</label>
                  <span className="text-[10px] text-slate-400">Önerilen: 1920x1080px (Yatay)</span>
                </div>
                <div className="relative group aspect-square bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden">
                  {settings.heroBgUrl ? (
                    <img src={settings.heroBgUrl} alt="Arka Plan" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="text-slate-300" size={40} />
                  )}
                  <label className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <Upload className="text-white" size={24} />
                    <input type="file" className="hidden" onChange={(e) => handleFileUpload(e, 'heroBgUrl')} accept="image/*" />
                  </label>
                  {uploading === 'heroBgUrl' && <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center text-xs font-bold">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mb-1"></div>
                    <span>Yükleniyor...</span>
                  </div>}
                </div>
                <input 
                  type="text" 
                  value={settings.heroBgUrl}
                  onChange={(e) => setSettings({ ...settings, heroBgUrl: e.target.value })}
                  className="w-full p-2 text-xs border border-slate-200 rounded outline-none"
                  placeholder="Veya URL yapıştırın"
                />
              </div>
            </div>
          </div>

          {/* Gallery */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Galeri Resimleri</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {(settings.gallery || []).map((url: string, index: number) => (
                <div key={index} className="relative group aspect-square bg-slate-100 rounded-lg overflow-hidden shadow-sm">
                  <img src={url} alt={`Galeri ${index}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                    className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <label className="relative aspect-square bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors">
                <Plus className="text-slate-400 mb-1" size={24} />
                <span className="text-[10px] font-bold text-slate-500">RESİM EKLE</span>
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => handleFileUpload(e, 'gallery', true)} 
                  accept="image/*" 
                />
                {uploading === 'gallery' && (
                  <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center text-[10px] font-bold">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mb-1"></div>
                    <span>Yükleniyor...</span>
                  </div>
                )}
              </label>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-700 border-b pb-2">Sosyal Medya Hesapları</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                  <Instagram size={16} className="text-pink-600" />
                  Instagram URL
                </label>
                <input 
                  type="text" 
                  value={settings.instagram || ''}
                  onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                  <Facebook size={16} className="text-blue-600" />
                  Facebook URL
                </label>
                <input 
                  type="text" 
                  value={settings.facebook || ''}
                  onChange={(e) => setSettings({ ...settings, facebook: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  placeholder="https://facebook.com/..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 flex items-center gap-2">
                  <Twitter size={16} className="text-sky-500" />
                  Twitter / X URL
                </label>
                <input 
                  type="text" 
                  value={settings.twitter || ''}
                  onChange={(e) => setSettings({ ...settings, twitter: e.target.value })}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
                  placeholder="https://twitter.com/..."
                />
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={saving}
            className="w-full bg-info text-white py-4 rounded-lg font-bold hover:bg-info-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Save size={20} />
            {saving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
          </button>
        </form>
      ) : (
        <div className="bg-white p-12 rounded-xl shadow-sm text-center">
          <p className="text-slate-500">Ayarlar yükleniyor...</p>
        </div>
      )
    ) : activeTab === 'messages' ? (
      <div className="space-y-6">
        {messages.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm text-center space-y-4">
            <Mail size={48} className="mx-auto text-slate-200" />
            <p className="text-slate-500 font-medium">Henüz gelen bir mesaj bulunmuyor.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {messages.map((msg) => (
              <div key={msg.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-4 relative group">
                <button 
                  onClick={() => handleDeleteMessage(msg.id)}
                  className="absolute top-6 right-6 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  title="Mesajı Sil"
                >
                  <Trash2 size={20} />
                </button>

                <div className="flex flex-wrap gap-6 items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <UserIcon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gönderen</p>
                      <p className="text-sm font-bold text-slate-700">{msg.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">E-posta</p>
                      <a href={`mailto:${msg.email}`} className="text-sm font-bold text-primary hover:underline">{msg.email}</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <PhoneIcon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefon</p>
                      <a href={`tel:${msg.phone}`} className="text-sm font-bold text-slate-700 hover:text-primary">{msg.phone}</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tarih</p>
                      <p className="text-sm font-bold text-slate-700">
                        {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleString('tr-TR') : 'Yeni'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Mesaj</p>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap bg-slate-50 p-4 rounded-lg">
                    {msg.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    ) : (
      <div className="space-y-6">
        {appointments.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm text-center space-y-4">
            <Calendar size={48} className="mx-auto text-slate-200" />
            <p className="text-slate-500 font-medium">Henüz gelen bir randevu talebi bulunmuyor.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {appointments.map((app) => (
              <div key={app.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 space-y-4 relative group">
                <button 
                  onClick={() => handleDeleteAppointment(app.id)}
                  className="absolute top-6 right-6 p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  title="Randevuyu Sil"
                >
                  <Trash2 size={20} />
                </button>

                <div className="flex flex-wrap gap-6 items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center text-info">
                      <UserIcon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hasta</p>
                      <p className="text-sm font-bold text-slate-700">{app.name} {app.surname}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center text-info">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tarih / Saat</p>
                      <p className="text-sm font-bold text-slate-700">{app.day} {app.date} - {app.time}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-info/10 rounded-full flex items-center justify-center text-info">
                      <PhoneIcon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Telefon</p>
                      <a href={`tel:${app.phone}`} className="text-sm font-bold text-slate-700 hover:text-info">{app.phone}</a>
                    </div>
                  </div>
                </div>

                {app.note && (
                  <div className="pt-4 border-t border-slate-50">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Not / İstek</p>
                    <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-lg">
                      {app.note}
                    </p>
                  </div>
                )}
                
                <div className="text-[10px] text-slate-300 text-right">
                  Talep Tarihi: {app.createdAt?.toDate ? app.createdAt.toDate().toLocaleString('tr-TR') : 'Yeni'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )}
  </div>
</div>
);
}
