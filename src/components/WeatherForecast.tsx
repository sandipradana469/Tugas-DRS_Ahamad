import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Cloud, CloudRain, CloudSun, CloudLightning, 
  Droplet, Sparkles, RefreshCw, Clock, ArrowRight,
  Calculator, Info, Smile
} from 'lucide-react';

interface WeatherForecastProps {
  location: string;
  lang: 'ID' | 'EN';
  minMoisture: number;
}

interface ForecastItem {
  time: string;
  temp: number;
  humidity: number;
  rainChance: number;
  condition: 'sunny' | 'partly' | 'cloudy' | 'rainy' | 'stormy';
  windSpeed: number;
}

export default function WeatherForecast({ location, lang, minMoisture }: WeatherForecastProps) {
  const [loading, setLoading] = useState(false);
  const [forecastData, setForecastData] = useState<ForecastItem[]>([]);
  const [lastSync, setLastSync] = useState<string>('');
  
  // Seedable simulation based on location string 
  const generateForecast = (loc: string) => {
    setLoading(true);
    
    setTimeout(() => {
      // Create relative deterministic forecasts based on string hash code
      let hash = 0;
      for (let i = 0; i < loc.length; i++) {
        hash = loc.charCodeAt(i) + ((hash << 5) - hash);
      }
      
      const isWetSeason = Math.abs(hash) % 2 === 0;
      const baseHour = new Date().getHours();
      
      const items: ForecastItem[] = [];
      const conditions: ('sunny' | 'partly' | 'cloudy' | 'rainy' | 'stormy')[] = ['sunny', 'partly', 'cloudy', 'rainy', 'stormy'];
      
      for (let offset = 1; offset <= 4; offset++) {
        const hour = (baseHour + offset * 3) % 24;
        const timeString = `${hour.toString().padStart(2, '0')}:00`;
        
        // Temperatures hot around noon, cooler in sabah/morning
        let temp = 28 + Math.sin((hour - 6) * Math.PI / 12) * 5;
        temp = Math.round(temp + (isWetSeason ? -2 : 1));
        
        let humidity = 70 - Math.sin((hour - 6) * Math.PI / 12) * 20;
        humidity = Math.round(Math.min(98, Math.max(40, humidity + (isWetSeason ? 10 : -5))));
        
        // Rain probability calculation 
        // Rain higher in afternoon/evening (15:00 - 21:00) 
        let rainChance = isWetSeason ? 45 : 15;
        if (hour >= 14 && hour <= 20) {
          rainChance += 40;
        } else if (hour >= 21 || hour <= 4) {
          rainChance += 15;
        }
        rainChance = Math.min(95, Math.max(5, rainChance));
        
        // Select condition
        let condition: ForecastItem['condition'] = 'partly';
        if (rainChance > 80) condition = 'stormy';
        else if (rainChance > 50) condition = 'rainy';
        else if (humidity > 80) condition = 'cloudy';
        else if (humidity < 55) condition = 'sunny';
        else condition = 'partly';
        
        items.push({
          time: timeString,
          temp,
          humidity,
          rainChance,
          condition,
          windSpeed: Math.round(8 + Math.random() * 8)
        });
      }
      
      setForecastData(items);
      setLastSync(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    generateForecast(location);
  }, [location]);

  const getWeatherIcon = (cond: ForecastItem['condition']) => {
    switch (cond) {
      case 'sunny':
        return <Sun className="w-8 h-8 text-amber-500 fill-amber-100" />;
      case 'partly':
        return <CloudSun className="w-8 h-8 text-blue-400" />;
      case 'cloudy':
        return <Cloud className="w-8 h-8 text-slate-400" />;
      case 'rainy':
        return <CloudRain className="w-8 h-8 text-[#0077be]" />;
      case 'stormy':
        return <CloudLightning className="w-8 h-8 text-purple-600" />;
    }
  };

  const getConditionName = (cond: ForecastItem['condition']) => {
    if (lang === 'ID') {
      switch (cond) {
        case 'sunny': return 'Cerah';
        case 'partly': return 'Berawan Sebagian';
        case 'cloudy': return 'Mendung Berawan';
        case 'rainy': return 'Hujan Sedang';
        case 'stormy': return 'Hujan Badai';
      }
    } else {
      switch (cond) {
        case 'sunny': return 'Sunny';
        case 'partly': return 'Partly Cloudy';
        case 'cloudy': return 'Mostly Overcast';
        case 'rainy': return 'Moderate Rain';
        case 'stormy': return 'Thunderstorm';
      }
    }
  };

  // Algoritma Penjadwalan Irigasi Pintar (Smart Irrigation Suggestion)
  const calculateOptimalIrrigationAdvice = () => {
    if (forecastData.length === 0) return null;
    
    // Check if rain probability is extremely high in coming slots 
    const highRainSlot = forecastData.find(f => f.rainChance >= 65);
    const extremeHeatSlot = forecastData.find(f => f.temp >= 33);
    
    if (highRainSlot) {
      return {
        isOptimal: false,
        time: highRainSlot.time,
        style: 'yellow',
        title: lang === 'ID' ? 'Tunda Pengairan Lahan' : 'Postpone Irrigation Flow',
        desc: lang === 'ID' 
          ? `Ada peluang hujan tinggi (${highRainSlot.rainChance}%) sekitar jam ${highRainSlot.time}. Tunda pengairan otomatis untuk menghemat persediaan air waduk Anda.` 
          : `High chance of natural rainfall (${highRainSlot.rainChance}%) expected near ${highRainSlot.time}. Save reservoir water by suspending automated cycles.`
      };
    }
    
    // Suggest cool evening or early morning times 
    const coolTime = forecastData.find(f => f.temp < 28 && (f.time.startsWith('0') || f.time.startsWith('18') || f.time.startsWith('21')));
    
    if (coolTime) {
      return {
        isOptimal: true,
        time: coolTime.time,
        style: 'green',
        title: lang === 'ID' ? 'Waktu Pengairan Sangat Optimal' : 'Highly Optimal Watering Window',
        desc: lang === 'ID'
          ? `Kondisi suhu sejuk (${coolTime.temp}°C) pada pukul ${coolTime.time} dapat meminimalkan penguapan (evapotranspirasi) pada padi Anda.`
          : `Cool temperature conditions (${coolTime.temp}°C) at ${coolTime.time} minimizes crop leaf evapotranspiration losses.`
      };
    }
    
    // Fallback normal advice 
    return {
      isOptimal: true,
      time: lang === 'ID' ? 'Pagi Hari (06:00)' : 'Early Morning (06:00)',
      style: 'blue',
      title: lang === 'ID' ? 'Rekomendasi Rutin' : 'Standard Routine Advice',
      desc: lang === 'ID'
        ? 'Lakukan pengairan tipis antara jam 06:00 - 08:00 WIB untuk menjaga stabilitas kelembapan tanah di ambang batas aman.'
        : 'Perform conservative light water dosing between 06:00 - 08:00 AM to retain stable soil moisture parameters.'
    };
  };

  const advice = calculateOptimalIrrigationAdvice();

  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
      {/* Forecast Header */}
      <div className="flex justify-between items-center pb-2 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <div className="bg-blue-50 text-primary p-1.5 rounded-lg">
            <CloudSun className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-blue-950 text-sm tracking-tight leading-tight">
              {lang === 'ID' ? 'Prakiraan Cuaca Lokal' : 'Local Crop Forecast'}
            </h3>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              {lang === 'ID' ? `Stasiun BMKG Surabaya • ${location.split(',')[0]}` : `Meteo Station Sync • ${location.split(',')[0]}`}
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => generateForecast(location)}
          disabled={loading}
          className="p-1.5 rounded-xl hover:bg-gray-50 active:scale-90 transition-transform flex items-center gap-1"
          title={lang === 'ID' ? 'Sinkron Cuaca' : 'Sync Live Weather'}
        >
          <RefreshCw className={`w-3.5 h-3.5 text-gray-400 ${loading ? 'animate-spin text-primary' : ''}`} />
          {lastSync && !loading && (
            <span className="text-[9px] font-mono font-bold text-gray-400">{lastSync}</span>
          )}
        </button>
      </div>

      {/* Forecast Horizontal Strip */}
      <div className="grid grid-cols-4 gap-2 text-center relative">
        {loading ? (
          <div className="col-span-4 py-8 flex flex-col items-center justify-center gap-2">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">
              {lang === 'ID' ? 'Mendongkrak data cuaca...' : 'Querying spatial models...'}
            </p>
          </div>
        ) : (
          forecastData.map((forecast, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={forecast.time}
              className="flex flex-col items-center bg-gray-50/50 hover:bg-blue-50/20 rounded-xl p-2 border border-gray-100 transition-all"
            >
              <span className="text-[11px] font-extrabold text-[#121c2a]">{forecast.time}</span>
              <div className="my-1.5 flex items-center justify-center h-8">
                {getWeatherIcon(forecast.condition)}
              </div>
              <span className="text-xs font-black text-gray-900 leading-tight">
                {forecast.temp}°C
              </span>
              <span className="text-[9px] font-bold text-gray-400 truncate w-full mt-0.5">
                {getConditionName(forecast.condition)}
              </span>
              
              {/* Rain chance pill */}
              <div className={`mt-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-black ${
                forecast.rainChance > 50 
                  ? 'bg-blue-50 text-[#0077be]' 
                  : 'bg-gray-100 text-gray-500'
              }`}>
                <Droplet className="w-2.5 h-2.5 shrink-0" />
                <span>{forecast.rainChance}%</span>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* AI SUGGESTION BLOCK - Optimal irrigation timing based on weather models */}
      {!loading && advice && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`p-4 rounded-xl border flex gap-3.5 items-start text-xs ${
            advice.style === 'yellow' 
              ? 'bg-amber-50/75 border-amber-200 text-amber-900' 
              : advice.style === 'green'
                ? 'bg-[#a0f399]/15 border-[#217128]/25 text-[#217128]'
                : 'bg-[#eff4ff] border-[#cfe5ff] text-[#004a79]'
          }`}
        >
          <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
            advice.style === 'yellow' 
              ? 'bg-amber-100 text-amber-700 font-bold' 
              : advice.style === 'green'
                ? 'bg-green-100 text-green-700'
                : 'bg-blue-100 text-blue-700'
          }`}>
            <Sparkles className="w-4 h-4 animate-pulse fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-extrabold tracking-tight text-sm">
                {advice.title}
              </h4>
              <span className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold font-mono uppercase ${
                advice.style === 'yellow' 
                  ? 'bg-amber-200 text-amber-950' 
                  : advice.style === 'green'
                    ? 'bg-green-200 text-green-950'
                    : 'bg-blue-200 text-blue-950'
              }`}>
                {advice.time}
              </span>
            </div>
            
            <p className="text-xs mt-1 leading-relaxed opacity-90">
              {advice.desc}
            </p>
            
            <div className="mt-3 pt-2.5 border-t border-current/10 flex justify-between items-center text-[10px] font-bold uppercase tracking-wider">
              <span>{lang === 'ID' ? 'Indeks Evaporasi:' : 'Estimated Evaporation:'} <span className="font-extrabold">{advice.style === 'yellow' ? 'Rendah (Hujan)' : advice.style === 'green' ? 'Sangat Rendah' : 'Normal'}</span></span>
              <span className="flex items-center gap-1">
                {lang === 'ID' ? 'Ambang Batas Sawah:' : 'Target Moisture:'} <span className="font-mono">{minMoisture}%</span>
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
