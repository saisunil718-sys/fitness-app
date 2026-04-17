import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../constants';

export function Profile() {
  const records = [
    { label: 'Deadlift', value: '165', unit: 'kg', pr: true, icon: 'fitness_center', color: 'text-secondary' },
    { label: '5KM Run', value: '18:42', unit: 'min', date: 'Feb 12', icon: 'speed', color: 'text-primary' },
    { label: 'Murph WOD', value: '34:12', unit: 'min', pr: true, icon: 'timer', color: 'text-tertiary' },
    { label: '100M Swim', value: '1:12', unit: 'min', date: 'Jan 04', icon: 'water_drop', color: 'text-on-surface-variant' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      className="space-y-12 pb-10"
    >
      {/* Hero Profile */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-8 space-y-4">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant/20">
            <span className="w-2 h-2 rounded-full bg-secondary mr-2"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-secondary">Elite Member</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-black italic tracking-tighter text-on-background leading-none uppercase">
            ALEXA <span className="velocity-gradient bg-clip-text text-transparent">VANCE</span>
          </h1>
          <p className="text-on-surface-variant max-w-md text-lg leading-relaxed font-body">
            Hybrid athlete focusing on explosive power and endurance. Currently training for the Nordic Ultra-Trail. Pushing boundaries through kinetic data.
          </p>
        </div>
        <div className="md:col-span-4 grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-6 rounded-xl space-y-1 border border-white/5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-body">Rank</span>
            <div className="text-3xl font-headline font-bold text-on-surface">#42</div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-xl space-y-1 border-t border-primary/10 border-x border-x-white/5 border-b border-b-white/5">
            <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-body">Level</span>
            <div className="text-3xl font-headline font-bold text-primary">84</div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-2xl font-bold italic tracking-tight uppercase">Achievements</h2>
          <button className="text-[10px] font-bold uppercase tracking-widest text-primary">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.id} className="group bg-surface-container-high aspect-square rounded-xl p-6 flex flex-col justify-between hover:bg-surface-variant transition-colors relative overflow-hidden border border-white/5">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
              <div className={`w-12 h-12 flex items-center justify-center rounded-full ${a.id === '1' ? 'velocity-gradient' : a.id === '4' ? 'secondary-velocity' : 'bg-surface-variant'}`}>
                <span className={`material-symbols-outlined material-symbols-fill ${a.id === '1' ? 'text-on-primary-container' : a.id === '4' ? 'text-white' : `text-${a.color}`}`}>
                  {a.icon}
                </span>
              </div>
              <div className="space-y-1 relative z-10">
                <div className={`text-xs font-bold uppercase tracking-widest ${a.id === '1' ? 'text-primary' : a.id === '4' ? 'text-secondary' : 'text-on-surface'}`}>{a.title}</div>
                <div className="text-[10px] text-on-surface-variant leading-tight font-medium uppercase tracking-tighter">{a.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats and Records */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-surface-container-low p-8 rounded-xl relative overflow-hidden border border-white/5">
            <div className="flex justify-between items-start mb-12">
              <div>
                <h3 className="font-headline text-xl font-black italic uppercase">Weekly Intensity</h3>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold">Training Volume (Hours)</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-headline font-black text-primary">34.2h</div>
                <div className="text-[10px] text-secondary font-bold uppercase tracking-widest">+12% vs last week</div>
              </div>
            </div>
            <div className="h-48 flex items-end justify-between gap-2 relative">
              <div className="absolute inset-x-0 top-0 bottom-0 flex flex-col justify-between opacity-5">
                <div className="border-b border-on-surface"></div>
                <div className="border-b border-on-surface"></div>
                <div className="border-b border-on-surface"></div>
              </div>
              {Array.from({ length: 7 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-full ${i === 3 ? 'bg-primary' : 'bg-surface-variant'} rounded-t-sm relative group transition-all duration-500`}
                  style={{ height: `${[40, 65, 50, 90, 30, 75, 45][i]}%` }}
                >
                  <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold ${i === 3 ? 'opacity-100 text-primary' : 'opacity-0 group-hover:opacity-100'}`}>
                    {['M','T','W','T','F','S','S'][i]}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-container-high p-6 rounded-xl border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-body">Active Calories</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-headline font-bold">12,480</span>
                <span className="text-xs text-on-surface-variant uppercase font-bold tracking-widest">kcal</span>
              </div>
            </div>
            <div className="bg-surface-container-high p-6 rounded-xl border border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant font-body">Total Distance</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-headline font-bold">184.2</span>
                <span className="text-xs text-on-surface-variant uppercase font-bold tracking-widest">km</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl space-y-8 border-l border-primary/10 border-r border-r-white/5 border-t border-t-white/5 border-b border-b-white/5">
          <h3 className="font-headline text-xl font-black italic uppercase">Personal Records</h3>
          <div className="space-y-6">
            {records.map((r) => (
              <div key={r.label} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-transform">
                <div className="flex items-center gap-3">
                  <span className={`material-symbols-outlined ${r.color} opacity-50 group-hover:opacity-100 transition-opacity`}>{r.icon}</span>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">{r.label}</div>
                    <div className="text-lg font-headline font-bold">{r.value} <span className="text-xs font-normal opacity-50">{r.unit}</span></div>
                  </div>
                </div>
                {r.pr ? (
                  <span className="text-[10px] font-bold text-tertiary-dim px-2 py-1 bg-tertiary/10 rounded uppercase tracking-widest">PR</span>
                ) : (
                  <span className="text-[10px] font-bold text-on-surface-variant px-2 py-1 border border-outline-variant/30 rounded uppercase tracking-widest">{r.date}</span>
                )}
              </div>
            ))}
          </div>
          <button className="w-full py-4 rounded-full border border-primary/20 text-primary font-headline text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-primary/5 transition-all active:scale-95">
            Update Progress Bio
          </button>
        </div>
      </section>

      {/* Ghost Background Decoration */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none">
        <span className="font-headline font-black text-[25vw] opacity-[0.02] text-white italic select-none">PACE</span>
      </div>
    </motion.div>
  );
}
