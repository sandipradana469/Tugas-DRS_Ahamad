import { Home, TrendingUp, Bell, User } from 'lucide-react';
import { TabType } from '../types';

interface TabsProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  lang: 'ID' | 'EN';
  unreadAlertsCount: number;
}

export default function Tabs({ activeTab, onChangeTab, lang, unreadAlertsCount }: TabsProps) {
  const tabsList: { id: TabType; labelId: string; labelEn: string; icon: any }[] = [
    { id: 'home', labelId: 'Home', labelEn: 'Home', icon: Home },
    { id: 'monitoring', labelId: 'Monitoring', labelEn: 'Monitor', icon: TrendingUp },
    { id: 'alerts', labelId: 'Alerts', labelEn: 'Alerts', icon: Bell },
    { id: 'profile', labelId: 'Profile', labelEn: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 bg-white flex justify-around items-center px-4 py-2 border-t border-gray-100 rounded-t-2xl shadow-lg pb-safe">
      {tabsList.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        const label = lang === 'ID' ? tab.labelId : tab.labelEn;

        return (
          <button
            key={tab.id}
            onClick={() => onChangeTab(tab.id)}
            className={`relative flex flex-col items-center justify-center transition-all duration-200 outline-none ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container rounded-full px-5 py-1.5 font-bold shadow-xs active:scale-95'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-xl px-4 py-1.5'
            }`}
          >
            {tab.id === 'alerts' && unreadAlertsCount > 0 && (
              <span className="absolute top-1.5 right-4 w-5 h-5 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold border-2 border-white animate-bounce">
                {unreadAlertsCount}
              </span>
            )}
            
            <Icon 
              className={`w-5 h-5 ${isActive ? 'fill-current' : ''}`} 
              style={isActive ? { strokeWidth: 2.5 } : { strokeWidth: 2 }}
            />
            <span className="text-[11px] mt-0.5 tracking-tight font-semibold">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
