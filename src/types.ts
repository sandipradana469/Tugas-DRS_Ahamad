export interface UserProfile {
  name: string;
  location: string;
  profilePicUrl: string;
  totalArea: number; // in Ha
  toolStatus: 'Aktif' | 'Nonaktif';
  phone: string;
  email: string;
  pin: string;
  cropType: string; // e.g., "Padi Ciherang", "Jagung Hibrida", "Tebu Sawah"
  minMoisture: number; // threshold % to auto-water
  lastWatered: string; // DateTime ISO
  sensorInterval: number; // in minutes
}

export type TabType = 'home' | 'monitoring' | 'alerts' | 'profile';

export type LanguageType = 'ID' | 'EN';

export interface AlertLog {
  id: string;
  timestamp: string; // ISO string 
  type: 'info' | 'warning' | 'success' | 'error';
  titleId: string;
  titleEn: string;
  messageId: string;
  messageEn: string;
  acknowledged: boolean;
}

export interface SensorDataPoint {
  time: string; // HH:mm format
  moisture: number; // %
  waterLevel: number; // cm inside reservoir
  flowRate: number; // L/min pump rate
  temperature: number; // degrees Celsius
}
