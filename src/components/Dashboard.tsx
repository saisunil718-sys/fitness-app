import { motion } from 'motion/react';

export function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-12 pb-10"
    >
      {/* Progress Section */}
      <section className="relative">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-0 -right-20 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]"></div>
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle className="text-surface-container-highest" cx="128" cy="128" fill="transparent" r="110" stroke="currentColor" strokeWidth="12" />
              <motion.circle 
                initial={{ strokeDashoffset: 691 }}
                animate={{ strokeDashoffset: 180 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                cx="128" cy="128" fill="transparent" r="110" 
                stroke="url(#gradient-primary)" strokeDasharray="691" 
                strokeLinecap="round" strokeWidth="16" 
              />
              <defs>
                <linearGradient id="gradient-primary" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#f3ffca" />
                  <stop offset="100%" stopColor="#cafd00" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute flex flex-col items-center text-center">
              <span className="text-on-surface-variant font-body uppercase tracking-[0.2em] text-xs font-bold">Steps</span>
              <span className="text-5xl font-black font-headline tracking-tighter mt-1">12,482</span>
              <span className="text-primary font-bold text-sm mt-1 uppercase">82% of Goal</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
            <div className="bg-surface-container-high p-6 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-secondary opacity-20"></div>
              <span className="material-symbols-outlined text-secondary text-3xl">local_fire_department</span>
              <div className="text-center">
                <span className="block text-2xl font-black font-headline">842</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Calories</span>
              </div>
            </div>
            <div className="bg-surface-container-high p-6 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-tertiary opacity-20"></div>
              <span className="material-symbols-outlined text-tertiary text-3xl material-symbols-fill">favorite</span>
              <div className="text-center">
                <span className="block text-2xl font-black font-headline">124</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Avg BPM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Today's Goal */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-3xl font-black font-headline tracking-tight uppercase italic -skew-x-6">Today's Goal</h2>
          <span className="text-primary-dim font-bold font-body text-sm uppercase tracking-widest">Active Streak: 12 Days</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-8 relative overflow-hidden min-h-[300px] flex flex-col justify-end group">
            <img 
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity grayscale transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxsFf7D-cZRZ7naNl4dtxd7GzOKlgUKX1R_7YjuZpV9_bQvXHkDmWjpZqIOxTqHLhCR-9wtjl_x4Tp5JDzot9ZVTczvco7TeKp-76rGb9_14l6kKFbOUIOOLIMV4Mwuhds0RT8VmuMpeNoxqEZ7I7kQW04_RaGrY6JeMLqUZbhDPuBsVQapp7PfUoAa3WelQw0fmQxiPHXxzf6njfcnTqUUPKYzdrv76gLWvuk9emY19G-IA8q_EPHggqD-PqzoEUWMtK_3o3oTys"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/40 to-transparent"></div>
            <div className="relative z-10 space-y-4">
              <div className="inline-block px-3 py-1 bg-primary text-on-primary text-[10px] font-black uppercase tracking-widest rounded-full">Intensity: High</div>
              <h3 className="text-4xl font-black font-headline leading-none uppercase italic tracking-tighter">Hypertrophy<br/>Upper Body</h3>
              <p className="text-on-surface-variant max-w-sm font-medium">Focus on explosive movements and 45s rest intervals to maximize the kinetic pulse.</p>
              <button className="velocity-gradient text-on-primary-container px-8 py-3 rounded-full font-black uppercase tracking-widest text-sm self-start flex items-center gap-2 hover:opacity-90 transition-all active:scale-95">
                Start Session <span className="material-symbols-outlined text-sm">play_arrow</span>
              </button>
            </div>
          </div>

          <div className="bg-surface-container-high rounded-xl p-6 flex flex-col justify-between border-t border-white/5">
            <div className="space-y-2">
              <span className="material-symbols-outlined text-secondary-dim">speed</span>
              <h4 className="font-black font-headline uppercase text-xl">Metabolic Load</h4>
            </div>
            <div className="space-y-4">
              <div className="h-32 flex items-end gap-2">
                <div className="flex-1 bg-surface-variant rounded-t-lg h-[40%]"></div>
                <div className="flex-1 bg-surface-variant rounded-t-lg h-[60%]"></div>
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: '90%' }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="flex-1 bg-secondary rounded-t-lg shadow-[0_0_15px_rgba(0,227,253,0.3)]"
                ></motion.div>
                <div className="flex-1 bg-surface-variant rounded-t-lg h-[50%]"></div>
                <div className="flex-1 bg-surface-variant rounded-t-lg h-[75%]"></div>
              </div>
              <div className="flex justify-between items-center border-t border-outline-variant/20 pt-4">
                <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Recovery Score</span>
                <span className="text-secondary font-black text-xl">88%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="space-y-6">
        <h2 className="text-2xl font-black font-headline tracking-tight uppercase">Quick Start</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Outdoor Run', icon: 'directions_run', color: 'primary' },
            { label: 'Cycling', icon: 'directions_bike', color: 'secondary' },
            { label: 'Swim', icon: 'pool', color: 'tertiary' },
            { label: 'Yoga', icon: 'self_improvement', color: 'primary-dim' },
          ].map((item) => (
            <button key={item.label} className="group bg-surface-container-high hover:bg-surface-container-highest p-6 rounded-xl transition-all flex flex-col items-center gap-4 border border-transparent hover:border-white/10 active:scale-95">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center bg-surface-variant text-on-surface group-hover:bg-${item.color} group-hover:text-on-${item.color.split('-')[0]} transition-colors`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </div>
              <span className="font-bold uppercase tracking-widest text-xs">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Squad */}
      <section className="bg-surface-container-low rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5">
        <div className="flex -space-x-4">
          {[1, 2, 3].map((i) => (
            <img 
              key={i}
              className="w-12 h-12 rounded-full border-2 border-surface-container-low object-cover" 
              src={`https://picsum.photos/seed/user${i}/200/200`}
              referrerPolicy="no-referrer"
            />
          ))}
          <div className="w-12 h-12 rounded-full border-2 border-surface-container-low bg-surface-variant flex items-center justify-center text-[10px] font-black">+42</div>
        </div>
        <div className="text-center md:text-left flex-1">
          <p className="text-lg font-bold font-headline uppercase italic">Your Squad is Active</p>
          <p className="text-on-surface-variant text-sm">4 friends have already completed their daily goal. Catch up!</p>
        </div>
        <button className="border border-outline-variant hover:bg-surface-variant text-on-surface px-6 py-2 rounded-full font-bold uppercase text-xs tracking-widest transition-all active:scale-95">
          Join Lobby
        </button>
      </section>
    </motion.div>
  );
}
