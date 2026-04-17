import { motion } from 'motion/react';
import { View } from '../types';

interface NavProps {
  currentView: View;
  setView: (view: View) => void;
}

export function TopNav() {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-[#0e0e0e]/60 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full overflow-hidden border border-primary/20">
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCc00NCuIQTrKLv2srBjZOaygeJ2tV6tPWD8qwi2z3Fr_tJP6VvwwIIDIKmW1Gaoxgo1CJxjLXj_sLM6SkhQ0ixpXn8tNJRcWB3bjZ5JTKvH0DJCXTP95t2f9y19Z23lYirTqc1HY7nWtyDcrZtX50RVA_YHwBvUCMGXSbW5I4mKpQUAD_0suQ-SG3kJXGckuTj5iuCfnsDN1XQB7_NT7y4KQnrJC_ZwNDr3YFZFXKDwPhpSICdIajCAVA25Sn37YbzKlHRARb8Y4I"
            referrerPolicy="no-referrer"
          />
        </div>
        <span className="font-headline tracking-tighter uppercase font-bold text-2xl italic text-primary tracking-widest">KINETIC</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-150">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </div>
    </nav>
  );
}

export function BottomNav({ currentView, setView }: NavProps) {
  const tabs: { id: View; label: string; icon: string }[] = [
    { id: 'dash', label: 'Dash', icon: 'grid_view' },
    { id: 'workouts', label: 'Workouts', icon: 'fitness_center' },
    { id: 'track', label: 'Track', icon: 'speed' },
    { id: 'social', label: 'Social', icon: 'group' },
    { id: 'profile', label: 'Profile', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#20201f]/60 backdrop-blur-xl rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,227,253,0.1)]">
      {tabs.map((tab) => {
        const isActive = currentView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setView(tab.id)}
            className={`flex flex-col items-center justify-center p-2 transition-all active:scale-90 duration-200 ease-in-out ${
              isActive 
                ? 'velocity-gradient text-[#0e0e0e] rounded-full p-3 scale-110 -translate-y-2 shadow-[0_0_20px_rgba(243,255,202,0.4)]' 
                : 'text-white/50 hover:text-white'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'material-symbols-fill text-2xl' : 'text-xl'}`}>
              {tab.icon}
            </span>
            {!isActive && (
              <span className="font-body text-[10px] font-bold uppercase tracking-widest mt-1">
                {tab.label}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
