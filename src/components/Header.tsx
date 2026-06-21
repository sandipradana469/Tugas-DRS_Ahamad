import { Droplet } from 'lucide-react';

interface HeaderProps {
  profilePicUrl: string;
  onProfileClick: () => void;
}

export default function Header({ profilePicUrl, onProfileClick }: HeaderProps) {
  return (
    <header className="bg-white sticky top-0 z-40 flex justify-between items-center w-full px-5 h-14 border-b border-gray-100 shadow-xs">
      <div className="flex items-center gap-2">
        <div className="bg-blue-50 p-1.5 rounded-lg">
          <Droplet className="text-primary w-5 h-5 fill-primary/20 animate-pulse" />
        </div>
        <h1 className="font-sans text-lg font-extrabold text-primary tracking-tight">
          Irigasi Presisi
        </h1>
      </div>
      <button 
        onClick={onProfileClick}
        className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center overflow-hidden border border-gray-200 transition-transform active:scale-90"
        title="Buka Profil"
      >
        <img 
          className="w-full h-full object-cover" 
          src={profilePicUrl} 
          alt="Pak Budi"
          referrerPolicy="no-referrer"
        />
      </button>
    </header>
  );
}
