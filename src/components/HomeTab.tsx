import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Droplets, Thermometer, Wind, Play, Square, AlertTriangle, 
  Settings, Sun, CloudRain, ShieldAlert, Cpu, Database
} from 'lucide-react';
import { UserProfile, AlertLog } from '../types';
import WeatherForecast from './WeatherForecast';

interface HomeTabProps {
  user: UserProfile;
  setUser: (u: UserProfile) => void;
  lang: 'ID' | 'EN';
  addAlert: (type: 'info' | 'warning' | 'success' | 'error', titleId: string, titleEn: string, msgId: string, msgEn: string) => void;
  moisture: number;
  setMoisture: (m: number | ((prev: number) => number)) => void;
  isWatering: boolean;
  setIsWatering: (w: boolean) => void;
  waterUsed: number;
  setWaterUsed: (w: number | ((prev: number) => number)) => void;
}

export default function HomeTab({
  user,
  setUser,
  lang,
  addAlert,
  moisture,
  setMoisture,
  isWatering,
  setIsWatering,
  waterUsed,
  setWaterUsed
}: HomeTabProps) {
  const [autoMode, setAutoMode] = useState(true);
  const [isSimulating, setIsSimulating] = useState(true);

  // Simulation: Soil moisture slowly dries down, or increases when watering
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      if (isWatering) {
        setMoisture((prev) => {
          if (prev >= 98) {
            setIsWatering(false);
            addAlert(
              'success',
              'Selesai Menyiram',
              'Watering Complete',
              'Kelembapan tanah mencapai target maksimum (98%). Pompa dimatikan.',
              'Soil moisture reached maximum target (98%). Pump turned off.'
            );
            return 98;
          }
          const added = Math.floor(Math.random() * 3) + 2;
          const next = Math.min(100, prev + added);
          
          // Increment water used
          setWaterUsed((prevWater) => prevWater + (added * 18)); // 18 liters per moisture % increment 
          return next;
        });
      } else {
        // Naturally dries over time
        setMoisture((prev) => {
          const loss = Number((Math.random() * 0.4 + 0.1).toFixed(2));
          const next = Math.max(10, prev - loss);
          
          // Auto water trigger
          if (autoMode && next < user.minMoisture) {
            setIsWatering(true);
            addAlert(
              'warning',
              'Irigasi Otomatis Aktif',
              'Automatic Irrigation Triggered',
              `Kelembapan tanah (${next.toFixed(1)}%) di bawah batas minimum (${user.minMoisture}%). Pompa diaktifkan otomatis.`,
              `Soil moisture (${next.toFixed(1)}%) dropped below target threshold (${user.minMoisture}%). Pump activated automatically.`
            );
          }
          return Number(next.toFixed(1));
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isWatering, autoMode, user.minMoisture, isSimulating]);

  // Determine moisture gauge color 
  const getMoistureColor = (val: number) => {
    if (val < 45) return { stroke: '#DC2626', text: 'text-red-600', bg: 'bg-red-50', desc: lang === 'ID' ? 'Kering (Butuh Air)' : 'Dry (Needs Water)' };
    if (val > 80) return { stroke: '#0077BE', text: 'text-blue-600', bg: 'bg-blue-50', desc: lang === 'ID' ? 'Jenuh Air' : 'Water Saturated' };
    return { stroke: '#1B6D24', text: 'text-green-600', bg: 'bg-green-50', desc: lang === 'ID' ? 'Optimal (Sempurna)' : 'Optimal (Perfect)' };
  };

  const status = getMoistureColor(moisture);

  const togglePump = () => {
    if (autoMode) {
      addAlert(
        'info',
        'Ubah ke Manual',
        'Changed to Manual',
        'Pertama, matikan mode otomatis untuk mengontrol pompa secara manual.',
        'First, disable automatic mode to control the water pump manually.'
      );
      // Give visual feedback and auto trigger switch
      setAutoMode(false);
      return;
    }

    if (isWatering) {
      setIsWatering(false);
      addAlert(
        'info',
        'Pompa Dihentikan',
        'Pump Stopped',
        'Pompa irigasi dinonaktifkan secara manual oleh pengguna.',
        'Irrigation water pump turned off manually by user.'
      );
    } else {
      setIsWatering(true);
      addAlert(
        'success',
        'Pompa Dihidupkan',
        'Pump Running',
        'Pompa irigasi dinyalakan secara manual oleh pengguna.',
        'Irrigation water pump started manually by user.'
      );
    }
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Simulation Banner */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex justify-between items-center text-xs">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Cpu className="w-4 h-4 animate-spin text-primary" />
          <span>{lang === 'ID' ? 'Simulator Kondisi Sawah' : 'Paddy Field Conditions Simulator'}</span>
          <span className={`w-2 h-2 rounded-full ${isWatering ? 'bg-blue-500 animate-ping' : 'bg-green-500'}`}></span>
        </div>
        <button 
          onClick={() => setIsSimulating(!isSimulating)}
          className={`px-3 py-1 rounded-lg font-bold text-[10px] uppercase tracking-wider transition-all active:scale-95 ${
            isSimulating ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
          }`}
        >
          {isSimulating ? (lang === 'ID' ? 'BERJALAN' : 'RUNNING') : (lang === 'ID' ? 'BERHENTI' : 'PAUSED')}
        </button>
      </div>

      {/* Field Overview Header Card */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] uppercase font-bold text-primary tracking-wider px-2 py-0.5 bg-blue-50 rounded-md">
              {lang === 'ID' ? 'Lokasi Aktif' : 'Active Location'}
            </span>
            <h2 className="text-xl font-extrabold text-gray-900 mt-1">{user.location}</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              💡 {lang === 'ID' ? `Tanaman: ${user.cropType}` : `Crop Type: ${user.cropType}`} ({user.totalArea} Ha)
            </p>
          </div>
          <div className="flex gap-2">
            <div className="text-right">
              <p className="text-[10px] uppercase font-bold text-gray-400">{lang === 'ID' ? 'Cuaca Surabaya' : 'Surabaya Weather'}</p>
              <p className="text-sm font-extrabold text-blue-900">Cerah Berawan, 31°C</p>
            </div>
            <Sun className="w-8 h-8 text-amber-500 fill-amber-100 animate-spin-slow" />
          </div>
        </div>

        {/* Mini weather details */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-50 text-xs">
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
            <Thermometer className="text-red-400 w-4 h-4" />
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">{lang === 'ID' ? 'Suhu' : 'Suhu'}</p>
              <p className="font-extrabold text-[#121c2a]">31.4 °C</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
            <Wind className="text-blue-400 w-4 h-4" />
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">{lang === 'ID' ? 'Kelep Keup' : 'Wind'}</p>
              <p className="font-extrabold text-[#121c2a]">12.8 km/h</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-2.5">
            <CloudRain className="text-[#0077be] w-4 h-4" />
            <div>
              <p className="text-[10px] text-gray-400 font-bold uppercase">{lang === 'ID' ? 'Presip' : 'Humidity'}</p>
              <p className="font-extrabold text-[#121c2a]">71% RH</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mini weather forecast with recommended schedule suggestion */}
      <WeatherForecast 
        location={user.location} 
        lang={lang} 
        minMoisture={user.minMoisture} 
      />

      {/* Moisture Gauge Section */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col items-center">
        <h3 className="font-bold text-gray-800 text-sm mb-4 tracking-tight self-start flex items-center gap-2">
          <Droplets className="text-primary w-4 h-4" />
          {lang === 'ID' ? 'Kelembapan Tanah Saat Ini' : 'Current Soil Moisture Sensor'}
        </h3>

        {/* Custom Circular SVG Progress */}
        <div className="relative w-44 h-44 flex items-center justify-center my-2">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Background Circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              className="stroke-gray-100 fill-none"
              strokeWidth="10"
            />
            {/* Value Circle */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              className="fill-none transition-all duration-1000 ease-out"
              stroke={status.stroke}
              strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 40}`}
              strokeDashoffset={`${2 * Math.PI * 40 * (1 - moisture / 100)}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute text-center">
            <p className="text-4xl font-extrabold text-blue-950 tracking-tight">{moisture}%</p>
            <p className={`text-[10px] font-extrabold uppercase mt-1 px-2.5 py-1 rounded-full ${status.bg} ${status.text}`}>
              {status.desc}
            </p>
          </div>
        </div>

        {/* Moisture target config */}
        <div className="w-full bg-gray-50 rounded-2xl p-4 mt-4 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-gray-600 flex items-center gap-1.5">
              <Settings className="w-3.5 h-3.5 text-gray-400" />
              {lang === 'ID' ? 'Ambang Batas Air Otomatis' : 'Auto Watering Threshold'}
            </span>
            <span className="font-extrabold text-primary text-sm bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-100">
              {user.minMoisture}%
            </span>
          </div>
          
          <input
            type="range"
            min="20"
            max="70"
            step="5"
            value={user.minMoisture}
            onChange={(e) => setUser({ ...user, minMoisture: parseInt(e.target.value) })}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between text-[10px] text-gray-400 font-bold">
            <span>20% (Kering Ekstrim)</span>
            <span>45% (Rekomendasi Padi)</span>
            <span>70% (Tinggi)</span>
          </div>
        </div>
      </section>

      {/* Control Actions Bento Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Pump Switch */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                {lang === 'ID' ? 'KONTROL POMPA' : 'PUMP CONTROL'}
              </p>
              <h4 className="text-sm font-extrabold text-gray-900 mt-1">
                {isWatering ? (lang === 'ID' ? 'Sedang Menyiram' : 'Watering...') : (lang === 'ID' ? 'Matikan Aliran' : 'Pump Off')}
              </h4>
            </div>
            <span className={`w-3 h-3 rounded-full ${isWatering ? 'bg-blue-500 pulsing-indicator' : 'bg-gray-300'}`}></span>
          </div>

          <div className="flex items-center justify-between pb-1">
            <button
              onClick={togglePump}
              className={`w-14 h-8 rounded-full transition-colors flex items-center p-1 cursor-pointer outline-none ${
                isWatering ? 'bg-primary-container' : 'bg-gray-300'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                  isWatering ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-xs font-bold text-gray-600 uppercase">
              {isWatering ? (lang === 'ID' ? 'BUKA' : 'OPEN') : (lang === 'ID' ? 'TUTUP' : 'CLOSE')}
            </span>
          </div>
        </section>

        {/* Auto Mode Selector */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col justify-between h-44">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              {lang === 'ID' ? 'SISTEM IRIGASI' : 'SYSTEM ACTION'}
            </p>
            <h4 className="text-sm font-extrabold text-gray-900 mt-1">
              {autoMode ? (lang === 'ID' ? 'Mode Otomatis' : 'Automated Mode') : (lang === 'ID' ? 'Mode Manual' : 'Manual Control')}
            </h4>
          </div>

          <p className="text-[10px] text-gray-400">
            {autoMode 
              ? (lang === 'ID' ? 'Pompa otomatis aktif jika kelembapan rendah.' : 'Pump turns on automatically if soil gets dry.')
              : (lang === 'ID' ? 'Anda yang memegang kontrol penuh saklar pompa.' : 'You have full control over pump operations.')}
          </p>

          <button
            onClick={() => {
              setAutoMode(!autoMode);
              addAlert(
                'info',
                'Status Mode Diubah',
                'System Mode Altered',
                `Mode irigasi diubah menjadi ${!autoMode ? 'Otomatis' : 'Manual'}.`,
                `Irrigation mode changed to ${!autoMode ? 'Automatic' : 'Manual'}.`
              );
            }}
            className={`w-full py-2.5 rounded-xl text-xs font-extrabold transition-all active:scale-95 ${
              autoMode 
                ? 'bg-secondary-container text-on-secondary-container' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            {autoMode ? (lang === 'ID' ? 'Ganti ke MANUAL' : 'Change to MANUAL') : (lang === 'ID' ? 'Ganti ke OTOMATIS' : 'Change to AUTOMATIC')}
          </button>
        </section>
      </div>

      {/* Water Usage Cumulative Tile */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-blue-50 text-primary rounded-xl flex items-center justify-center">
            <Database className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
              {lang === 'ID' ? 'TOTAL AIR DIGUNAKAN' : 'TOTAL WATER CONSUMED'}
            </p>
            <h4 className="text-lg font-extrabold text-blue-950 mt-0.5">
              {waterUsed.toLocaleString('id-ID')} Liter{' '}
              <span className="text-xs text-gray-400 font-normal">({(waterUsed / 1000).toFixed(2)} m³)</span>
            </h4>
          </div>
        </div>
        <button
          onClick={() => {
            setWaterUsed(0);
            addAlert(
              'info',
              'Reset Penggunaan Air',
              'Water Consumption Reset',
              'Akumulator penggunaan air irigasi telah direset ke 0.',
              'Irrigation water accumulator has been reset to 0.'
            );
          }}
          className="text-[10px] font-extrabold text-gray-400 hover:text-red-500 uppercase tracking-wider"
        >
          Reset
        </button>
      </section>
    </div>
  );
}
