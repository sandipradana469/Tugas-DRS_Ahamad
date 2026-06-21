import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile, TabType, LanguageType, AlertLog } from './types';
import AuthScreen from './components/AuthScreen';
import Header from './components/Header';
import Tabs from './components/Tabs';
import HomeTab from './components/HomeTab';
import MonitoringTab from './components/MonitoringTab';
import AlertsTab from './components/AlertsTab';
import ProfileTab from './components/ProfileTab';

// Initial farmer profile from Surabaya
const INITIAL_PROFILE: UserProfile = {
  name: 'Pak Budi',
  location: 'Keputih, Sukolilo, Surabaya',
  profilePicUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAPIBVlOGNJUPsb-kYb2SqwSefA7CY9CvCaMi_6Zlvl-f15UnTiA58AN7nU_FH6eENxc3mqXSusYPhTLvBXct-gk9AlupXfyVUN-rV30K-pri02gmSL3qP4O1uieatBkFmD0GN_r92uKDggiKbpRPWoueKWJafi8oOKeaV5bE0HUR9OKfk2MsNeNNSGdBcCMA1NedA7zMOUK9cJgyNmJhhjBRX0w1OkG4uUnuuLkHk5bNAirKfa233eEktSjmaYyEe14V14TUIx8fs',
  totalArea: 4.2,
  toolStatus: 'Aktif',
  phone: '081234567890',
  email: 'budi.sukolilo@gmail.com',
  pin: '1234',
  cropType: 'Padi Ciherang',
  minMoisture: 45,
  lastWatered: new Date().toISOString(),
  sensorInterval: 15
};

const INITIAL_ALERTS: AlertLog[] = [
  {
    id: 'la-1',
    timestamp: new Date(Date.now() - 3600000 * 2.5).toISOString(),
    type: 'success',
    titleId: 'Sistem Sinkron',
    titleEn: 'Gateway Synced',
    messageId: 'Kemudi nirkabel terhubung ke Stasiun Pusat Surabaya.',
    messageEn: 'Node LoRa connected to Surabaya Ground Control Center.',
    acknowledged: true
  },
  {
    id: 'la-2',
    timestamp: new Date(Date.now() - 3600000 * 6.8).toISOString(),
    type: 'warning',
    titleId: 'Irigasi Otomatis Selesai',
    titleEn: 'Auto Watering Done',
    messageId: 'Pengairan pintu air 1 telah ditutup otomatis. Debit total: 4500L.',
    messageEn: 'Gate water flow valve 1 closed automatically. Output volume: 4500 Liters.',
    acknowledged: true
  },
  {
    id: 'la-3',
    timestamp: new Date(Date.now() - 3600000 * 18).toISOString(),
    type: 'info',
    titleId: 'Kalibrasi Sensor Berhasil',
    titleEn: 'Soil Probe Calibrated',
    messageId: 'Sensor dielektrik tanah selesai kalibrasi berkala.',
    messageEn: 'Capacitive dielectric soil probe completed routine calibration cycle.',
    acknowledged: true
  }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Pre-logged in to immediately show design
  const [user, setUser] = useState<UserProfile>(INITIAL_PROFILE);
  const [activeTab, setActiveTab] = useState<TabType>('profile'); // Default to profile as requested by user's screenshot
  const [lang, setLang] = useState<LanguageType>('ID');
  const [alerts, setAlerts] = useState<AlertLog[]>(INITIAL_ALERTS);

  // Live physical states inside loop
  const [moisture, setMoisture] = useState<number>(48.2);
  const [isWatering, setIsWatering] = useState<boolean>(false);
  const [waterUsed, setWaterUsed] = useState<number>(125400); // cumulative Liters

  // Triggered when adding a message to alert log
  const addAlert = (
    type: 'info' | 'warning' | 'success' | 'error',
    titleId: string,
    titleEn: string,
    msgId: string,
    msgEn: string
  ) => {
    const newAlert: AlertLog = {
      id: `alert-${Date.now()}-${Math.random()}`,
      timestamp: new Date().toISOString(),
      type,
      titleId,
      titleEn,
      messageId: msgId,
      messageEn: msgEn,
      acknowledged: false
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  const handleLogin = (farmerName: string, pinCode: string) => {
    if (pinCode === user.pin) {
      setIsLoggedIn(true);
      setActiveTab('profile');
    }
  };

  const handleAcknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((alert) => (alert.id === id ? { ...alert, acknowledged: true } : alert))
    );
  };

  const handleClearAllAlerts = () => {
    setAlerts([]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  if (!isLoggedIn) {
    return <AuthScreen onLogin={handleLogin} lang={lang} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative max-w-md mx-auto shadow-2xl bg-[#f8f9ff]">
      {/* Visual background edge bounds */}
      <Header 
        profilePicUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCVP8jmJtOHhMQrUdTBgxT7ZCXaNd2D1fMEStNL4vMAugQ78BxuNhNta1t7wqQj-IgK6y7BcW0qob9oow9UPXpYyDMq3eSpZxx-I_u2eHqkq7YJtvaoUYIrPWShV_BAWxoicBScFbxCR_VcUv2HO1jSbmTwJlyiK6-81vaYWRlFt62tOfRPPQlSP0FJPUcT84CKTBAJDKjkuRkYvKsP558xNdOKzhBFo8T3pkwvt5niXVEjyebJUp3Gd7oRKx_FccfLzpQfpiQWobA"
        onProfileClick={() => setActiveTab('profile')}
      />

      <main className="flex-1 overflow-y-auto px-5 pt-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'home' && (
              <HomeTab
                user={user}
                setUser={setUser}
                lang={lang}
                addAlert={addAlert}
                moisture={moisture}
                setMoisture={setMoisture}
                isWatering={isWatering}
                setIsWatering={setIsWatering}
                waterUsed={waterUsed}
                setWaterUsed={setWaterUsed}
              />
            )}

            {activeTab === 'monitoring' && (
              <MonitoringTab 
                user={user} 
                lang={lang} 
                moisture={moisture}
              />
            )}

            {activeTab === 'alerts' && (
              <AlertsTab
                alerts={alerts}
                onAcknowledge={handleAcknowledgeAlert}
                onClearAll={handleClearAllAlerts}
                lang={lang}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileTab
                user={user}
                setUser={setUser}
                lang={lang}
                setLang={setLang}
                onLogout={handleLogout}
                alerts={alerts}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Tabs
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        lang={lang}
        unreadAlertsCount={unreadAlertsCount}
      />
    </div>
  );
}
