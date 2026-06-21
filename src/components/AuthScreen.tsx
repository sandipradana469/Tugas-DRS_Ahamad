import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Droplet, Sprout, ShieldCheck, ArrowRight, Lock } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (name: string, pin: string) => void;
  lang: 'ID' | 'EN';
}

export default function AuthScreen({ onLogin, lang }: AuthScreenProps) {
  const [phone, setPhone] = useState('081234567890');
  const [pin, setPin] = useState('1234');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || !pin) {
      setError(lang === 'ID' ? 'Nomor telepon dan PIN wajib diisi' : 'Phone number and PIN are required');
      return;
    }
    if (pin.length < 4) {
      setError(lang === 'ID' ? 'PIN minimal 4 angka' : 'PIN must be at least 4 digits');
      return;
    }

    setLoading(true);
    setError('');

    // Simulate authenticating
    setTimeout(() => {
      setLoading(false);
      onLogin('Pak Budi', pin);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between p-6">
      {/* Top Welcome Title */}
      <div className="flex flex-col items-center justify-center pt-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
          className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl mb-4 relative"
        >
          <Droplet className="w-12 h-12 fill-white animate-bounce" />
          <Sprout className="w-5 h-5 absolute -right-1 -bottom-1 text-secondary bg-white rounded-full p-0.5 border" />
        </motion.div>
        
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-3xl font-extrabold tracking-tight text-primary"
        >
          Irigasi Presisi
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-sm text-gray-500 mt-2 max-w-xs"
        >
          {lang === 'ID'
            ? 'Sistem Monitoring & Otomatisasi Aliran Air Sawah Pintar'
            : 'Smart Paddy Field Water Flow Monitoring & Automation System'}
        </motion.p>
      </div>

      {/* Login Card Form */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring' }}
        className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xl max-w-sm w-full mx-auto"
      >
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <ShieldCheck className="text-primary w-5 h-5" />
          {lang === 'ID' ? 'Masuk ke Sistem' : 'Log Into System'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-xs font-semibold border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
              {lang === 'ID' ? 'Nomor Telepon' : 'Phone Number'}
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">
                📱
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
              PIN Keamanan
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm tracking-widest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                disabled={loading}
              />
            </div>
            <p className="text-[11px] text-gray-400 mt-1">
              {lang === 'ID' ? 'Gunakan PIN bawaan: 1234' : 'Use default PIN: 1234'}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-container text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 mt-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                {lang === 'ID' ? 'Memvalidasi...' : 'Validating...'}
              </span>
            ) : (
              <>
                <span>{lang === 'ID' ? 'Masuk Sekarang' : 'Log In Now'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Footer Signature */}
      <div className="text-center pb-2">
        <p className="text-xs text-gray-400">Irigasi Presisi v2.4.0</p>
        <p className="text-[10px] text-gray-400/80 mt-0.5">
          {lang === 'ID'
            ? 'Dibuat dengan bangga untuk Petani Indonesia • Keputih, Sukolilo, Surabaya'
            : 'Proudly crafted for Indonesian Farmers • Keputih, Sukolilo, Surabaya'}
        </p>
      </div>
    </div>
  );
}
