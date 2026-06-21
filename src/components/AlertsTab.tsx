import { Bell, CheckSquare, Trash2, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { AlertLog } from '../types';

interface AlertsTabProps {
  alerts: AlertLog[];
  onAcknowledge: (id: string) => void;
  onClearAll: () => void;
  lang: 'ID' | 'EN';
}

export default function AlertsTab({ alerts, onAcknowledge, onClearAll, lang }: AlertsTabProps) {
  const unreadCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="space-y-6 pb-28">
      {/* Tab Header */}
      <div className="flex justify-between items-center bg-white rounded-2xl p-4 border border-gray-100 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="bg-red-50 text-red-600 p-2 rounded-xl relative">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full animate-ping" />
            )}
          </div>
          <div>
            <h2 className="text-sm font-extrabold text-blue-950 uppercase tracking-wider">
              {lang === 'ID' ? 'Notifikasi & Alarm' : 'System Alerts & Logs'}
            </h2>
            <p className="text-xs text-gray-400">
              {lang === 'ID' ? `${unreadCount} pesan belum dibaca` : `${unreadCount} unread system notifications`}
            </p>
          </div>
        </div>
        
        {alerts.length > 0 && (
          <button
            onClick={onClearAll}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 active:scale-95 rounded-xl font-bold text-[11px] transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {lang === 'ID' ? 'Hapus Semua' : 'Clear All'}
          </button>
        )}
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3">
        {alerts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center flex flex-col items-center justify-center">
            <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-3">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-gray-800 text-sm">
              {lang === 'ID' ? 'Sistem Beroperasi Normal' : 'System Running Smoothly'}
            </h3>
            <p className="text-xs text-gray-400 mt-1 max-w-xs">
              {lang === 'ID' 
                ? 'Tidak ada peringatan atau alarm aktif. Irigasi presisi sawah terpantau aman.' 
                : 'No active alarms or warnings. Soil hydration conditions are fully satisfied.'}
            </p>
          </div>
        ) : (
          alerts.map((alert) => {
            const isUnread = !alert.acknowledged;
            const cardBorder = isUnread 
              ? alert.type === 'error' ? 'border-l-4 border-red-500' : 'border-l-4 border-amber-500' 
              : 'border-l-4 border-gray-300';
            const iconBg = alert.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-amber-100 text-amber-700';

            return (
              <div
                key={alert.id}
                className={`flex justify-between items-start p-4 bg-white rounded-xl border border-gray-100 shadow-xs transition-all ${cardBorder} ${
                  isUnread ? 'bg-amber-50/10' : ''
                }`}
              >
                <div className="flex gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${iconBg}`}>
                    {alert.type === 'error' ? (
                      <ShieldAlert className="w-5 h-5" />
                    ) : (
                      <AlertCircle className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-[#121c2a] flex items-center gap-1.5">
                      {lang === 'ID' ? alert.titleId : alert.titleEn}
                      {isUnread && (
                        <span className="px-1.5 py-0.5 rounded-full text-[8px] bg-red-100 text-red-700 font-extrabold uppercase">
                          BARU
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {lang === 'ID' ? alert.messageId : alert.messageEn}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-2 font-mono">
                      {new Date(alert.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </p>
                  </div>
                </div>

                {isUnread && (
                  <button
                    onClick={() => onAcknowledge(alert.id)}
                    className="flex text-[10px] items-center gap-1 bg-[#eff4ff] text-[#005e97] hover:bg-[#dee9fc] px-2 py-1 rounded-lg font-bold"
                    title={lang === 'ID' ? 'Tandai dibaca' : 'Mark as read'}
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    {lang === 'ID' ? 'Tandai' : 'Dismiss'}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
