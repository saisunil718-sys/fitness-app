import { motion } from 'motion/react';

export function ActivityTracking() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="space-y-10 pb-10"
    >
      {/* Velocity Ghost Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <span className="absolute -left-10 top-1/4 font-headline font-black text-[15rem] leading-none text-surface-container opacity-10 -rotate-90 select-none">PACE</span>
      </div>

      <section className="relative z-10 space-y-10">
        {/* Timer Display */}
        <div className="flex flex-col items-center">
          <span className="font-body text-secondary uppercase tracking-[0.3em] text-xs font-bold mb-2">Active Session</span>
          <div className="font-headline font-black text-7xl md:text-8xl tracking-tighter text-on-background italic flex items-baseline">
            00:42:15
          </div>
          <div className="w-full h-1 bg-surface-container-highest mt-6 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '66%' }}
              transition={{ duration: 1 }}
              className="h-full bg-gradient-to-r from-primary to-primary-container"
            ></motion.div>
          </div>
        </div>

        {/* Bento Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1 bg-surface-container-high rounded-xl p-5 relative overflow-hidden group">
            <div className="relative z-10">
              <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest mb-1 font-bold">Distance</p>
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-3xl font-bold text-on-surface">6.42</span>
                <span className="font-headline text-sm font-medium text-primary">KM</span>
              </div>
            </div>
            <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-6xl text-on-surface opacity-5 transform rotate-12">route</span>
          </div>
          
          <div className="col-span-1 bg-surface-container-high rounded-xl p-5 relative overflow-hidden">
            <div className="relative z-10">
              <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest mb-1 font-bold">Calories</p>
              <div className="flex items-baseline gap-1">
                <span className="font-headline text-3xl font-bold text-on-surface">482</span>
                <span className="font-headline text-sm font-medium text-tertiary">KCAL</span>
              </div>
            </div>
            <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-6xl text-on-surface opacity-5 transform -rotate-12">local_fire_department</span>
          </div>

          <div className="col-span-2 bg-surface-container-low rounded-xl p-6 border-t border-primary/10">
            <div className="flex justify-between items-center mb-4">
              <div>
                <p className="font-body text-on-surface-variant text-xs uppercase tracking-widest mb-1 font-bold">Heart Rate</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline text-3xl font-bold text-secondary">158</span>
                  <span className="font-headline text-sm font-medium text-on-surface-variant">BPM</span>
                </div>
              </div>
              <div className="bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                <span className="font-body text-secondary text-[10px] font-bold uppercase tracking-widest">Zone 4: Anaerobic</span>
              </div>
            </div>
            
            <div className="h-20 w-full flex items-end gap-[2px]">
              {Array.from({ length: 15 }).map((_, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.random() * 80 + 20}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`flex-1 rounded-t-sm ${i > 5 && i < 10 ? 'bg-secondary-dim shadow-[0_0_10px_rgba(0,227,243,0.2)]' : 'bg-surface-container-highest opacity-40'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* GPS Map */}
        <div className="group cursor-crosshair">
          <div className="flex justify-between items-end mb-4">
            <h3 className="font-headline text-xl font-bold italic text-on-surface">Route Momentum</h3>
            <span className="font-body text-xs text-on-surface-variant font-bold uppercase tracking-widest">San Francisco, CA</span>
          </div>
          <div className="relative h-64 w-full rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5">
            <img 
              className="w-full h-full object-cover brightness-50 grayscale contrast-125" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC16KJaIXrebBDv5Nh_gnw5P7yY-7HTE0QrGrdQrJ3XvBLMeAN47qSAfhITxn_55GmACKmxL9iDrU31X_bPPj2GOZKLBTAF8F620evtFky-b-k0ECdFQJCfNHz17N1gdm0jS_-J99yGT6IeWy5QPHUcOElrogkdSvb5BhPlopl3Kn8qyItvMMdtRbXbbQakuhdyk0g4JSIBKyQD1i1LzKoi6O0MWX1V-REJFblXvpmlZ3-yg4mUAJHX4WrTrACEZoa05QXudMVAEdk"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
              <motion.path 
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="drop-shadow-[0_0_8px_rgba(0,227,253,0.8)]" 
                d="M 50 250 Q 150 200 200 150 T 350 50" 
                fill="none" 
                stroke="#00e3fd" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="4" 
              />
              <circle className="animate-pulse" cx="350" cy="50" fill="#00e3fd" r="6" />
            </svg>
            <div className="absolute bottom-4 left-4 bg-surface-container-highest/80 backdrop-blur-md px-4 py-2 rounded-xl border border-outline-variant/30">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-lg">navigation</span>
                <span className="font-headline text-sm font-bold">12.5 km/h</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interaction Layer */}
        <div className="grid grid-cols-2 gap-6 pb-10">
          <button className="flex flex-col items-center justify-center gap-2 bg-surface-container-highest text-on-surface py-6 rounded-full font-headline font-bold uppercase tracking-widest transition-transform active:scale-95 duration-150 group">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined text-3xl">pause</span>
            </div>
            <span className="text-sm">Pause</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-tertiary to-tertiary-container text-on-tertiary-container py-6 rounded-full font-headline font-bold uppercase tracking-widest transition-transform active:scale-95 duration-150 shadow-[0_10px_30px_rgba(255,111,124,0.3)]">
            <div className="w-12 h-12 rounded-full bg-black/10 flex items-center justify-center">
              <span className="material-symbols-outlined text-3xl">stop</span>
            </div>
            <span className="text-sm">Finish</span>
          </button>
        </div>
      </section>
    </motion.div>
  );
}
