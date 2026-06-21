import { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend
} from 'recharts';
import { 
  Activity, Calendar, Filter, Droplet, Thermometer, Database, CheckCircle
} from 'lucide-react';
import { UserProfile } from '../types';

interface MonitoringTabProps {
  user: UserProfile;
  lang: 'ID' | 'EN';
  moisture: number;
}

export default function MonitoringTab({ user, lang, moisture }: MonitoringTabProps) {
  const [metric, setMetric] = useState<'soil' | 'reservoir' | 'flow'>('soil');
  const [timeRange, setTimeRange] = useState<'1d' | '7d'>('1d');

  // Hardcoded historical data for plotting
  const dailyData = [
    { time: '04:00', moisture: 42, reservoir: 85, flow: 0, temperature: 24.1 },
    { time: '06:00', moisture: 41.5, reservoir: 85, flow: 0, temperature: 25.4 },
    { time: '08:00', moisture: 40.2, reservoir: 84.8, flow: 15, temperature: 27.8 },
    { time: '10:00', moisture: 58.0, reservoir: 81.2, flow: 25, temperature: 29.5 },
    { time: '12:00', moisture: 64.2, reservoir: 80.5, flow: 0, temperature: 31.8 },
    { time: '14:00', moisture: 61.8, reservoir: 80.4, flow: 0, temperature: 32.5 },
    { time: '16:00', moisture: 59.0, reservoir: 80.3, flow: 0, temperature: 30.1 },
    { time: '18:00', moisture: 57.1, reservoir: 80.2, flow: 0, temperature: 28.3 },
    { time: '20:00', moisture: 55.4, reservoir: 80.2, flow: 0, temperature: 26.5 },
    { time: '22:00', moisture: 53.8, reservoir: 80.2, flow: 0, temperature: 25.1 },
    { time: '00:00', moisture: 52.4, reservoir: 80.1, flow: 0, temperature: 24.3 },
    // Current user state injected at end
    { time: 'Sekarang', moisture: moisture, reservoir: 79.5, flow: 0, temperature: 31.4 },
  ];

  const weeklyData = [
    { date: 'Senin', moisture: 55, reservoir: 90, flow: 420 },
    { date: 'Selasa', moisture: 52, reservoir: 87, flow: 380 },
    { date: 'Rabu', moisture: 48, reservoir: 86, flow: 520 },
    { date: 'Kamis', moisture: 62, reservoir: 82, flow: 200 },
    { date: 'Jumat', moisture: 58, reservoir: 80, flow: 150 },
    { date: 'Sabtu', moisture: 54, reservoir: 79, flow: 210 },
    { date: 'Minggu', moisture: moisture, reservoir: 78, flow: 0 },
  ];

  const getMetricTitle = () => {
    if (metric === 'soil') return lang === 'ID' ? 'Model Grafik Kelembapan Tanah (%)' : 'Soil Moisture Tracking (%)';
    if (metric === 'reservoir') return lang === 'ID' ? 'Ketinggian Air Waduk Utama (cm)' : 'Main Water Reservoir Level (cm)';
    return lang === 'ID' ? 'Laju Debit Pompa Air (L/mnt)' : 'Water Pump Debit Flow Rate (L/min)';
  };

  const getActiveMetricColor = () => {
    if (metric === 'soil') return '#1B6D24';
    if (metric === 'reservoir') return '#0077BE';
    return '#E59866';
  };

  const chartData: any[] = timeRange === '1d' ? dailyData : weeklyData;
  const xAxisKey = timeRange === '1d' ? 'time' : 'date';

  return (
    <div className="space-y-6 pb-28">
      {/* Tab Title header */}
      <div className="flex justify-between items-center bg-white rounded-2xl p-4 border border-gray-100 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="bg-green-100 text-green-700 p-2 rounded-xl">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-blue-950 uppercase tracking-wider">
              {lang === 'ID' ? 'Dashboard Telemetri' : 'Telemetry Analytics'}
            </h2>
            <p className="text-xs text-gray-400">
              {lang === 'ID' ? 'Sensor nirkabel LoRa aktif terkalibrasi' : 'LoRa wireless active sensors calibrated'}
            </p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full font-bold text-[10px] uppercase border border-green-100">
          <span className="w-2 h-2 rounded-full bg-green-500 pulsing-indicator"></span>
          Online
        </span>
      </div>

      {/* Grid Switchers */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => setMetric('soil')}
          className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all active:scale-95 text-center ${
            metric === 'soil'
              ? 'bg-secondary-container text-on-secondary-container border-secondary-container font-extrabold'
              : 'bg-white text-gray-600 border-gray-100'
          }`}
        >
          <Droplet className="w-5 h-5 mb-1" />
          <span className="text-[11px] leading-tight">{lang === 'ID' ? 'Kelembapan' : 'Moisture'}</span>
        </button>

        <button
          onClick={() => setMetric('reservoir')}
          className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all active:scale-95 text-center ${
            metric === 'reservoir'
              ? 'bg-secondary-container text-on-secondary-container border-secondary-container font-extrabold'
              : 'bg-white text-gray-600 border-gray-100'
          }`}
        >
          <Database className="w-5 h-5 mb-1" />
          <span className="text-[11px] leading-tight">{lang === 'ID' ? 'Level Waduk' : 'Reservoir'}</span>
        </button>

        <button
          onClick={() => setMetric('flow')}
          className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all active:scale-95 text-center ${
            metric === 'flow'
              ? 'bg-secondary-container text-on-secondary-container border-secondary-container font-extrabold'
              : 'bg-white text-gray-600 border-gray-100'
          }`}
        >
          <Activity className="w-5 h-5 mb-1" />
          <span className="text-[11px] leading-tight">{lang === 'ID' ? 'Debit Pompa' : 'Pump Flow'}</span>
        </button>
      </div>

      {/* Main Chart Card */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-extrabold text-blue-900 uppercase">
            {getMetricTitle()}
          </h3>
          <div className="flex bg-gray-50 rounded-xl p-1 border">
            <button
              onClick={() => setTimeRange('1d')}
              className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase ${
                timeRange === '1d' ? 'bg-primary text-white shadow-xs' : 'text-gray-500'
              }`}
            >
              24 Jam
            </button>
            <button
              onClick={() => setTimeRange('7d')}
              className={`px-3 py-1 rounded-lg text-[10px] font-extrabold uppercase ${
                timeRange === '7d' ? 'bg-primary text-white shadow-xs' : 'text-gray-500'
              }`}
            >
              7 Hari
            </button>
          </div>
        </div>

        {/* Dynamic Recharts Visualization */}
        <div className="w-full h-64 text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="colorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={getActiveMetricColor()} stopOpacity={0.4}/>
                  <stop offset="95%" stopColor={getActiveMetricColor()} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F2F4F7" />
              <XAxis 
                dataKey={xAxisKey} 
                stroke="#98A2B3" 
                tickLine={false} 
                axisLine={false} 
                fontSize={10}
                fontWeight="bold"
              />
              <YAxis 
                stroke="#98A2B3" 
                tickLine={false} 
                axisLine={false} 
                fontSize={10} 
                fontWeight="bold" 
                domain={metric === 'soil' ? [20, 100] : [0, 'auto']}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#FFFFFF', 
                  borderRadius: '12px', 
                  border: '1px solid #E4E7EC',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  fontWeight: 'bold',
                  fontSize: '11px'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey={metric} 
                stroke={getActiveMetricColor()} 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#colorGrad)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend stats summary footer block */}
        <div className="mt-4 p-3 bg-gray-55 bg-[#fcfdff] rounded-xl border border-dashed border-gray-200 flex justify-between items-center text-xs">
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">RATA-RATA TERKINI</p>
            <p className="text-base font-extrabold text-blue-950">
              {metric === 'soil' ? `${moisture}%` : metric === 'reservoir' ? '79.5 cm' : '18.4 L/mnt'}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">AMBANG AMAN</p>
            <p className="text-base font-extrabold text-green-700">
              {metric === 'soil' ? `> ${user.minMoisture}%` : metric === 'reservoir' ? '> 30.0 cm' : 'Otomatis'}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-gray-400">STATUS</p>
            <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 font-extrabold text-[10px] rounded-md uppercase flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Stabil
            </span>
          </div>
        </div>
      </section>

      {/* Temperature & Humidity Auxiliary Sensor Card */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-xs font-extrabold text-blue-900 uppercase mb-4 flex items-center gap-1.5">
          <Thermometer className="w-4 h-4 text-orange-500" />
          {lang === 'ID' ? 'Korelasi Evapotranspirasi Suhu Sawah' : 'Paddy Field Crop Evapotranspiration'}
        </h3>
        
        <div className="w-full h-44 text-xs">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F9FAFB" />
              <XAxis dataKey="time" stroke="#98A2B3" tickLine={false} axisLine={false} fontSize={9} />
              <YAxis stroke="#98A2B3" tickLine={false} axisLine={false} fontSize={9} />
              <Tooltip />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Line 
                name="Suhu (°C)" 
                type="monotone" 
                dataKey="temperature" 
                stroke="#E05B13" 
                strokeWidth={2.5} 
                dot={{ r: 3 }} 
                activeDot={{ r: 5 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
