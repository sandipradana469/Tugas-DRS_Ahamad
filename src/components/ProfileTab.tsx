import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Sprout, History, Headphones, Languages, ChevronRight, 
  LogOut, Pencil, X, MapPin, Check, Save, Phone, Mail, FileText, Send
} from 'lucide-react';
import { UserProfile, AlertLog } from '../types';

interface ProfileTabProps {
  user: UserProfile;
  setUser: (u: UserProfile) => void;
  lang: 'ID' | 'EN';
  setLang: (l: 'ID' | 'EN') => void;
  onLogout: () => void;
  alerts: AlertLog[];
}

export default function ProfileTab({ user, setUser, lang, setLang, onLogout, alerts }: ProfileTabProps) {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Form input states for Detail Akun
  const [editName, setEditName] = useState(user.name);
  const [editLoc, setEditLoc] = useState(user.location);
  const [editPhone, setEditPhone] = useState(user.phone);
  const [editPin, setEditPin] = useState(user.pin);
  const [editPicUrl, setEditPicUrl] = useState(user.profilePicUrl);

  // Form input states for Pengaturan Lahan
  const [editArea, setEditArea] = useState(user.totalArea);
  const [editCrop, setEditCrop] = useState(user.cropType);
  const [editInterval, setEditInterval] = useState(user.sensorInterval);

  // Support simulator chat
  const [supportMessage, setSupportMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: lang === 'ID' 
        ? 'Halo Pak Budi! Ada yang bisa kami bantu mengenai sistem Irigasi Presisi hari ini?' 
        : 'Hello! How can we assist you with the Precision Irrigation system today?' }
  ]);

  const saveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      name: editName,
      location: editLoc,
      phone: editPhone,
      pin: editPin,
      profilePicUrl: editPicUrl
    });
    setActiveModal(null);
  };

  const saveLahan = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      ...user,
      totalArea: Number(editArea),
      cropType: editCrop,
      sensorInterval: Number(editInterval)
    });
    setActiveModal(null);
  };

  const handleSendSupport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportMessage.trim()) return;

    const userText = supportMessage;
    setChatHistory((prev) => [...prev, { sender: 'user', text: userText }]);
    setSupportMessage('');

    // Simulated chatbot reply
    setTimeout(() => {
      let reply = '';
      if (lang === 'ID') {
        if (userText.toLowerCase().includes('pompa') || userText.toLowerCase().includes('alir')) {
          reply = 'Jika pompa air Anda tidak menyala, mohon periksa apakah lampu indikator pada alat menyala hijau (Aktif) dan tegangan baterai sel surya di atas 12V.';
        } else if (userText.toLowerCase().includes('kering') || userText.toLowerCase().includes('moisture')) {
          reply = 'Sensor kelembapan tanah dapat dicap dengan kain basah untuk mencobanya secara manual. Ambang batas rekomendasi untuk padi di Surabaya adalah sekitar 45%.';
        } else {
          reply = 'Terima kasih atas laporan Anda. Pertanyaan Anda telah diteruskan ke teknisi Balai Serealia dan Pertanian Surabaya. Kami akan segera menghubungi nomor telepon Anda.';
        }
      } else {
        reply = 'Thank you for your report. Our engineering support in Surabaya has received your query and will contact you via mobile shortly.';
      }
      setChatHistory((prev) => [...prev, { sender: 'bot', text: reply }]);
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Profile Header Box (identical to user screenshot) */}
      <section className="profile-gradient rounded-3xl p-6 text-white shadow-md flex flex-col items-center text-center relative overflow-hidden">
        {/* Subtle water droplets decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-10 translate-x-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-12"></div>

        <div className="relative mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white/20 overflow-hidden shadow-lg">
            <img 
              className="w-full h-full object-cover" 
              src={user.profilePicUrl} 
              alt={user.name}
              referrerPolicy="no-referrer"
            />
          </div>
          <button 
            onClick={() => setActiveModal('pic')}
            className="absolute bottom-0 right-0 bg-secondary-container text-on-secondary-container p-2 rounded-full shadow-md border-2 border-white flex items-center justify-center transition-transform active:scale-90"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-white mb-0.5">{user.name}</h2>
        
        <div className="flex items-center gap-1 text-white/95 text-xs font-semibold">
          <MapPin className="text-emerald-300 w-3.5 h-3.5" />
          <span>{user.location}</span>
        </div>

        {/* Total Lahan & Status Alat Bento Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-4 w-full">
          <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl text-left border border-white/15">
            <p className="text-[10px] uppercase tracking-wider text-white/80 font-bold">
              {lang === 'ID' ? 'Total Lahan' : 'Total Area'}
            </p>
            <p className="font-extrabold text-xl mt-0.5 text-white">{user.totalArea} Ha</p>
          </div>
          <button 
            onClick={() => {
              const nextStatus = user.toolStatus === 'Aktif' ? 'Nonaktif' : 'Aktif';
              setUser({ ...user, toolStatus: nextStatus });
            }}
            className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl text-left border border-white/15 transition-all hover:bg-white/15 text-left"
          >
            <p className="text-[10px] uppercase tracking-wider text-white/80 font-bold">
              {lang === 'ID' ? 'Status Alat' : 'Tool Status'}
            </p>
            <p className="font-extrabold text-xl mt-0.5 text-white flex items-center gap-1.5 leading-none">
              <span className={`w-2.5 h-2.5 rounded-full ${user.toolStatus === 'Aktif' ? 'bg-green-400 pulsing-indicator' : 'bg-red-400'}`}></span>
              {user.toolStatus === 'Aktif' ? (lang === 'ID' ? 'Aktif' : 'Active') : (lang === 'ID' ? 'Off' : 'Offline')}
            </p>
          </button>
        </div>
      </section>

      {/* Settings List Section */}
      <section className="space-y-3">
        <h3 className="font-extrabold text-sm text-[#121c2a] px-1 uppercase tracking-wider">
          {lang === 'ID' ? 'Pengaturan & Akun' : 'Settings & Account'}
        </h3>
        
        <div className="grid grid-cols-1 gap-2.5">
          {/* Account Details */}
          <button 
            onClick={() => {
              setEditName(user.name);
              setEditLoc(user.location);
              setEditPhone(user.phone);
              setEditPin(user.pin);
              setActiveModal('account');
            }}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:bg-blue-50/25 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-blue-50 text-[#005e97] flex items-center justify-center shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-sm text-[#121c2a]">{lang === 'ID' ? 'Detail Akun' : 'Account Details'}</p>
                <p className="text-xs text-gray-400">{lang === 'ID' ? 'Kelola profil dan keamanan' : 'Manage profile & securityPIN'}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Field Settings */}
          <button 
            onClick={() => {
              setEditArea(user.totalArea);
              setEditCrop(user.cropType);
              setEditInterval(user.sensorInterval);
              setActiveModal('field');
            }}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:bg-blue-50/25 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#a0f399]/20 text-[#217128] flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-sm text-[#121c2a]">{lang === 'ID' ? 'Pengaturan Lahan' : 'Field Configuration'}</p>
                <p className="text-xs text-gray-400">{lang === 'ID' ? 'Konfigurasi zona irigasi Sawah' : 'Irrigation zones & soil types'}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Activity Logs History */}
          <button 
            onClick={() => setActiveModal('history')}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:bg-blue-50/25 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <History className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-sm text-[#121c2a]">{lang === 'ID' ? 'Riwayat Aktivitas' : 'Activity History'}</p>
                <p className="text-xs text-gray-400">{lang === 'ID' ? 'Log penyiraman dan telemetri' : 'Irrigation loops & sensors logs'}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Technical Support */}
          <button 
            onClick={() => setActiveModal('support')}
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100 hover:bg-blue-50/25 active:scale-[0.99] transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#ffddb8] text-[#653e00] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-sm text-[#121c2a]">{lang === 'ID' ? 'Bantuan Teknis' : 'Technical Support'}</p>
                <p className="text-xs text-gray-400">{lang === 'ID' ? 'WhatsApp atau Panggilan langsung' : 'WhatsApp direct consultation & FAQs'}</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>

          {/* Language Switch */}
          <div 
            className="w-full flex items-center justify-between p-4 bg-white rounded-2xl border border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gray-50 text-gray-600 flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-extrabold text-sm text-[#121c2a]">{lang === 'ID' ? 'Bahasa' : 'Language'}</p>
                <p className="text-xs text-gray-400">{lang === 'ID' ? 'Indonesia' : 'English (US)'}</p>
              </div>
            </div>
            <div className="flex gap-1.5 p-1 bg-gray-50 rounded-xl border">
              <button 
                onClick={() => setLang('ID')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${lang === 'ID' ? 'bg-primary text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
              >
                ID
              </button>
              <button 
                onClick={() => setLang('EN')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${lang === 'EN' ? 'bg-primary text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Logout / Keluar button (identical styling to red button in user screenshot) */}
      <section className="pt-2">
        <button 
          onClick={onLogout}
          className="w-full py-4 bg-red-100 hover:bg-red-200 text-red-700 active:scale-95 duration-150 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
        >
          <LogOut className="w-5 h-5" />
          <span>{lang === 'ID' ? 'Keluar' : 'Logout Session'}</span>
        </button>

        <div className="mt-8 text-center pb-8">
          <p className="text-[11px] font-bold text-gray-400/80">Irigasi Presisi v2.4.0</p>
          <p className="text-[10px] text-gray-400/60 mt-1">
            {lang === 'ID' ? 'Dibuat dengan bangga untuk Petani Indonesia' : 'Proudly crafted for Indonesian Agriculture Operators'}
          </p>
        </div>
      </section>

      {/* FULL SCREEN POP-UP MODALS WITH ANIMATIONS */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center sm:items-center p-4"
          >
            <motion.div 
              initial={{ y: 100, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 100, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl w-full max-w-md max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 flex flex-col"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-gray-50 flex justify-between items-center bg-gray-50/50 sticky top-0 backdrop-blur-md z-10">
                <h4 className="font-extrabold text-[#121c2a] text-base">
                  {activeModal === 'pic' && (lang === 'ID' ? 'Ganti Foto Profil' : 'Change Avatar')}
                  {activeModal === 'account' && (lang === 'ID' ? 'Edit Detail Akun' : 'Edit Account Info')}
                  {activeModal === 'field' && (lang === 'ID' ? 'Pengaturan Zona Sawah' : 'Field Settings')}
                  {activeModal === 'history' && (lang === 'ID' ? 'Log Riwayat Aktivitas' : 'Activity Irrigation History')}
                  {activeModal === 'support' && (lang === 'ID' ? 'Hubungi Bantuan Teknis' : 'Helpdesk & WhatsApp Assistance')}
                </h4>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="bg-gray-100 p-1.5 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Modal Contents */}
              <div className="p-6 overflow-y-auto">
                
                {/* --- photo avatar modal --- */}
                {activeModal === 'pic' && (
                  <form onSubmit={(e) => { e.preventDefault(); setUser({...user, profilePicUrl: editPicUrl}); setActiveModal(null); }} className="space-y-4">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {lang === 'ID' 
                        ? 'Masukkan tautan URL foto Anda sendiri untuk mempersonalisasi dashboard perangkat.' 
                        : 'Enter any valid image URL address below to custom brand your device dashboard portrait.'}
                    </p>
                    <div className="space-y-1">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">URL Gambar</label>
                      <input 
                        type="url" 
                        value={editPicUrl} 
                        onChange={(e) => setEditPicUrl(e.target.value)}
                        className="w-full p-3 bg-gray-50 border rounded-xl text-xs font-semibold focus:ring-2 focus:ring-primary focus:outline-none"
                        required
                      />
                    </div>
                    <div className="flex gap-2 justify-end pt-4 border-t">
                      <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-xs font-bold rounded-xl">{lang === 'ID' ? 'Batal' : 'Cancel'}</button>
                      <button type="submit" className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        {lang === 'ID' ? 'Simpan' : 'Save'}
                      </button>
                    </div>
                  </form>
                )}

                {/* --- detail akun modal --- */}
                {activeModal === 'account' && (
                  <form onSubmit={saveAccount} className="space-y-4 text-xs font-semibold text-gray-800">
                    <div className="grid grid-cols-1 gap-3.5">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">{lang === 'ID' ? 'Nama Petani' : 'Operator Name'}</label>
                        <input 
                          type="text" 
                          value={editName} 
                          onChange={(e) => setEditName(e.target.value)}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">{lang === 'ID' ? 'Lokasi Registrasi Sawah' : 'Registered Field coordinates'}</label>
                        <input 
                          type="text" 
                          value={editLoc} 
                          onChange={(e) => setEditLoc(e.target.value)}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">{lang === 'ID' ? 'Nomor Telepon Seluler' : 'Cellular Phone'}</label>
                        <input 
                          type="tel" 
                          value={editPhone} 
                          onChange={(e) => setEditPhone(e.target.value)}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">{lang === 'ID' ? 'PIN Keamanan Masuk' : 'Device Authentication PIN'}</label>
                        <input 
                          type="password" 
                          maxLength={6}
                          value={editPin} 
                          onChange={(e) => setEditPin(e.target.value)}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl tracking-widest text-center text-sm"
                          required
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end pt-4 border-t border-gray-50 mt-4">
                      <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-gray-100 text-xs font-bold rounded-xl">{lang === 'ID' ? 'Batal' : 'Cancel'}</button>
                      <button type="submit" className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1">
                        <Save className="w-3.5 h-3.5" />
                        {lang === 'ID' ? 'Simpan Profil' : 'Apply Changes'}
                      </button>
                    </div>
                  </form>
                )}

                {/* --- pengaturan lahan modal --- */}
                {activeModal === 'field' && (
                  <form onSubmit={saveLahan} className="space-y-4 text-xs font-semibold">
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">{lang === 'ID' ? 'Luas Bidang Lahan (Hektar)' : 'Paddy Field Size (Ha)'}</label>
                        <input 
                          type="number" 
                          step="0.1"
                          value={editArea} 
                          onChange={(e) => setEditArea(Number(e.target.value))}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-mono text-sm font-bold"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">{lang === 'ID' ? 'Komoditas Tanaman' : 'Cultivated Crop Segment'}</label>
                        <select 
                          value={editCrop}
                          onChange={(e) => setEditCrop(e.target.value)}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                        >
                          <option value="Padi Ciherang">Padi Ciherang (Unggulan)</option>
                          <option value="Padi Pandan Wangi">Padi Pandan Wangi</option>
                          <option value="Jagung Hibrida">Jagung Hibrida</option>
                          <option value="Tebu Sawah Giling">Tebu Sawah Giling</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">{lang === 'ID' ? 'Interval Pengambilan Data Sensor' : 'Sensor Telemetry Interval'}</label>
                        <select 
                          value={editInterval}
                          onChange={(e) => setEditInterval(Number(e.target.value))}
                          className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                        >
                          <option value={5}>Setiap 5 menit (Real-time)</option>
                          <option value={15}>Setiap 15 menit</option>
                          <option value={60}>Setiap 1 jam (Sangat Hemat Daya GPRS)</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end pt-4 border-t border-gray-50 mt-4">
                      <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 bg-gray-100 text-xs font-bold rounded-xl">{lang === 'ID' ? 'Batal' : 'Cancel'}</button>
                      <button type="submit" className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1">
                        <Save className="w-3.5 h-3.5" />
                        {lang === 'ID' ? 'Simpan Setelan' : 'Save Config'}
                      </button>
                    </div>
                  </form>
                )}

                {/* --- riwayat aktivitas modal (live logs) --- */}
                {activeModal === 'history' && (
                  <div className="space-y-4">
                    <div className="text-[11px] text-gray-500 leading-relaxed font-semibold">
                      📝 {lang === 'ID' ? 'Berikut adalah rekaman log telemetri nirkabel dari katup bendungan aliran air di sawah Anda.' : 'Historical telemetry logs retrieved from your registered LoRa sensor node gateways.'}
                    </div>

                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {alerts.map((log) => {
                        const dateObj = new Date(log.timestamp);
                        const displayTime = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + ' ' + dateObj.toLocaleTimeString('id-id', { hour: '2-digit', minute: '2-digit' });

                        return (
                          <div key={log.id} className="p-3 bg-gray-50 rounded-xl border border-gray-100 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-extrabold text-[#121c2a]">{lang === 'ID' ? log.titleId : log.titleEn}</p>
                              <p className="text-gray-400 mt-0.5 text-[11px]">{lang === 'ID' ? log.messageId : log.messageEn}</p>
                            </div>
                            <span className="text-[9px] font-mono font-bold bg-white px-2 py-0.5 rounded-md border text-gray-400 shrink-0 select-none">
                              {displayTime}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* --- bantuan teknis chat modal --- */}
                {activeModal === 'support' && (
                  <div className="space-y-4">
                    {/* Action Quick Links */}
                    <div className="grid grid-cols-2 gap-2">
                      <a 
                        href="https://wa.me/6281234567890" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="p-3 bg-green-50 hover:bg-green-100 border border-green-200 text-green-700 rounded-xl text-center flex flex-col items-center justify-center gap-1"
                      >
                        <Phone className="w-5 h-5" />
                        <span className="text-[10px] font-extrabold uppercase">WhatsApp Layanan</span>
                      </a>
                      <a 
                        href="tel:+6281234567890" 
                        className="p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#005e97] rounded-xl text-center flex flex-col items-center justify-center gap-1"
                      >
                        <Mail className="w-5 h-5" />
                        <span className="text-[10px] font-extrabold uppercase">Panggilan Telepon</span>
                      </a>
                    </div>

                    {/* Interactive chat assistant sandbox */}
                    <div className="border border-gray-100 rounded-2xl bg-gray-50 p-3 h-52 flex flex-col justify-between">
                      <div className="overflow-y-auto space-y-2.5 flex-1 pr-1 text-[11px] font-semibold text-gray-800">
                        {chatHistory.map((chat, idx) => (
                          <div 
                            key={idx} 
                            className={`p-2.5 rounded-2xl max-w-[80%] ${
                              chat.sender === 'user' 
                                ? 'bg-primary text-white ml-auto rounded-tr-none' 
                                : 'bg-white border text-gray-700 mr-auto rounded-tl-none'
                            }`}
                          >
                            {chat.text}
                          </div>
                        ))}
                      </div>

                      <form onSubmit={handleSendSupport} className="mt-2 flex gap-1.5 bg-white p-1 rounded-xl border">
                        <input 
                          type="text" 
                          value={supportMessage}
                          onChange={(e) => setSupportMessage(e.target.value)}
                          placeholder={lang === 'ID' ? 'Ketik pertanyaan...' : 'Type feedback...'}
                          className="flex-1 px-3 py-1.5 focus:outline-none text-xs"
                        />
                        <button type="submit" className="bg-[#005e97] text-white p-2 rounded-lg hover:opacity-90 active:scale-95">
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    </div>
                  </div>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
