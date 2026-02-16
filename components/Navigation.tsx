import React from 'react';
import { BookOpen, Moon, Book, GraduationCap, Trophy, History } from 'lucide-react';

interface NavigationProps {
  onNavigate: (view: string) => void;
}

const MenuButton = ({ icon: Icon, label, onClick, colorClass, borderClass }: any) => (
  <button
    onClick={onClick}
    className={`${colorClass} ${borderClass} w-full aspect-square md:aspect-auto md:h-32 flex flex-col items-center justify-center gap-3 rounded-2xl border-b-[6px] active:border-b-0 active:translate-y-[6px] transition-all shadow-lg hover:brightness-110 text-white p-4`}
  >
    <Icon size={36} strokeWidth={2.5} />
    <span className="font-bold text-lg text-center leading-tight shadow-black drop-shadow-md">{label}</span>
  </button>
);

export const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 p-4">
      <MenuButton 
        icon={BookOpen} 
        label="Input Jurnal" 
        onClick={() => onNavigate('journal')}
        colorClass="bg-emerald-500" 
        borderClass="border-emerald-700"
      />
      <MenuButton 
        icon={Moon} 
        label="Ibadah & Sholat" 
        onClick={() => onNavigate('sholat')}
        colorClass="bg-indigo-500" 
        borderClass="border-indigo-700"
      />
      <MenuButton 
        icon={Book} 
        label="Quran Web" 
        onClick={() => onNavigate('quran')}
        colorClass="bg-teal-500" 
        borderClass="border-teal-700"
      />
      <MenuButton 
        icon={GraduationCap} 
        label="Materi Belajar" 
        onClick={() => onNavigate('materi')}
        colorClass="bg-amber-500" 
        borderClass="border-amber-700"
      />
      <MenuButton 
        icon={Trophy} 
        label="Quiz Seru" 
        onClick={() => onNavigate('quiz')}
        colorClass="bg-rose-500" 
        borderClass="border-rose-700"
      />
      <MenuButton 
        icon={History} 
        label="Riwayat Jurnal" 
        onClick={() => onNavigate('history')}
        colorClass="bg-slate-500" 
        borderClass="border-slate-700"
      />
    </div>
  );
};
