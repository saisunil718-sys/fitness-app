import { motion } from 'motion/react';
import { WORKOUTS, RECOMMENDED } from '../constants';

export function WorkoutLibrary() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-12 pb-10"
    >
      <header>
        <h1 className="font-headline text-5xl font-black italic tracking-tighter text-glow-primary mb-2 uppercase">Workout Library</h1>
        <p className="text-on-surface-variant font-body text-sm tracking-widest uppercase font-bold">Select your next evolution</p>
      </header>

      {/* Categories */}
      <section className="overflow-x-auto no-scrollbar flex gap-4 -mx-6 px-6">
        {['All Workouts', 'Strength', 'Cardio', 'Yoga', 'Recovery'].map((cat, i) => (
          <button 
            key={cat} 
            className={`${i === 0 ? 'velocity-gradient text-on-tertiary-container shadow-[0_0_20px_rgba(243,255,202,0.2)]' : 'bg-surface-container-high text-on-surface hover:bg-surface-variant'} px-8 py-3 rounded-full font-headline font-bold uppercase tracking-widest text-xs whitespace-nowrap transition-all active:scale-95`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Featured */}
        <div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low aspect-[16/10] md:aspect-auto md:h-[500px]">
          <img 
            alt="Strength Training" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 grayscale" 
            src={WORKOUTS[0].image}
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <div className="flex gap-2 mb-4">
              <span className="bg-tertiary text-on-tertiary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{WORKOUTS[0].category}</span>
              <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{WORKOUTS[0].level}</span>
            </div>
            <h2 className="font-headline text-4xl font-black italic uppercase text-primary tracking-tighter mb-2">{WORKOUTS[0].title}</h2>
            <div className="flex items-center gap-6 text-on-surface-variant font-body text-xs uppercase tracking-widest font-bold">
              <span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">schedule</span> {WORKOUTS[0].duration}</span>
              <span className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">local_fire_department</span> {WORKOUTS[0].calories} KCAL</span>
            </div>
          </div>
        </div>

        {/* Small Cards */}
        <div className="md:col-span-4 grid grid-cols-1 gap-6">
          {WORKOUTS.slice(1, 3).map((w, i) => (
            <div key={w.id} className="group relative overflow-hidden rounded-xl bg-surface-container-high aspect-square md:aspect-auto flex-1">
              <img 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-500 grayscale" 
                src={w.image}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-high/90"></div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className={`${i === 0 ? 'text-secondary' : 'text-primary'} text-[10px] font-bold uppercase tracking-widest mb-1`}>{w.category}</span>
                <h3 className="font-headline text-xl font-bold italic uppercase text-on-surface mb-3">{w.title}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant font-body text-[10px] uppercase tracking-widest font-bold">{w.duration} • {w.level.slice(0, 3).toUpperCase()}</span>
                  <button className={`w-10 h-10 rounded-full ${i === 0 ? 'velocity-gradient text-on-tertiary-container' : 'bg-surface-container-highest text-on-surface hover:bg-primary hover:text-on-primary'} flex items-center justify-center shadow-lg transition-all active:scale-90`}>
                    <span className={`material-symbols-outlined ${i === 0 ? 'material-symbols-fill' : ''}`}>play_arrow</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Medium Card */}
        <div className="md:col-span-12 group relative overflow-hidden rounded-xl bg-surface-container-low h-64 border border-white/5">
          <div className="flex h-full">
            <div className="w-1/2 relative h-full">
              <img 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700 grayscale" 
                src={WORKOUTS[3].image}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-low"></div>
            </div>
            <div className="w-1/2 p-8 flex flex-col justify-center">
              <span className="text-tertiary-dim text-[10px] font-bold uppercase tracking-widest mb-2">{WORKOUTS[3].category}</span>
              <h3 className="font-headline text-2xl font-black italic uppercase text-on-surface leading-none mb-4">{WORKOUTS[3].title}</h3>
              <p className="text-on-surface-variant text-xs line-clamp-2 mb-6 font-body">{WORKOUTS[3].description}</p>
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="text-primary font-headline text-lg font-bold">{WORKOUTS[3].duration.split(' ')[0]}</span>
                  <span className="text-[8px] text-on-surface-variant uppercase tracking-widest font-bold">Minutes</span>
                </div>
                <div className="w-[1px] bg-outline-variant/30 h-8 self-center"></div>
                <div className="flex flex-col">
                  <span className="text-secondary font-headline text-lg font-bold">{WORKOUTS[3].calories}</span>
                  <span className="text-[8px] text-on-surface-variant uppercase tracking-widest font-bold">Est. Burn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended */}
      <section className="mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="font-headline text-3xl font-black italic uppercase text-on-surface tracking-tighter">Recommended</h2>
            <p className="text-on-surface-variant font-body text-[10px] uppercase tracking-widest font-bold">Based on your recent performance</p>
          </div>
          <button className="text-primary font-headline text-xs font-bold uppercase tracking-widest border-b border-primary/30 pb-1">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {RECOMMENDED.map((idx) => (
            <div key={idx.id} className="bg-surface-container rounded-xl p-1 overflow-hidden group active:scale-95 transition-transform cursor-pointer">
              <div className="aspect-[4/5] rounded-lg overflow-hidden relative mb-4">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale" src={idx.image} referrerPolicy="no-referrer" />
                <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md">
                  <span className="text-[8px] font-bold text-primary uppercase">{idx.duration}</span>
                </div>
              </div>
              <div className="px-2 pb-3">
                <h4 className="font-headline text-xs font-bold uppercase text-on-surface truncate">{idx.title}</h4>
                <span className="text-[9px] text-on-surface-variant font-body uppercase tracking-widest font-bold">{idx.level}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kinetic AI */}
      <section className="mt-24 mb-12 flex flex-col md:flex-row gap-12 items-center">
        <div className="md:w-1/2 relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-secondary/10 rounded-full blur-3xl"></div>
          <div className="relative bg-surface-container-high p-8 rounded-2xl border border-outline-variant/10 backdrop-blur-sm">
            <span className="material-symbols-outlined text-primary text-5xl mb-6 material-symbols-fill">bolt</span>
            <h3 className="font-headline text-3xl font-black italic uppercase text-on-surface mb-4 leading-tight">Can't Decide?<br/>Try Kinetic AI</h3>
            <p className="text-on-surface-variant font-body text-sm mb-8 leading-relaxed">Our neural engine analyzes your sleep, stress, and previous load to generate a personalized 45-minute workout unique to your current state.</p>
            <button className="w-full py-4 secondary-velocity text-on-secondary-container font-headline font-bold uppercase tracking-widest text-xs rounded-full shadow-[0_0_30px_rgba(0,227,253,0.2)] active:scale-95 transition-transform">Generate Session</button>
          </div>
        </div>
        <div className="md:w-1/2 space-y-8 w-full">
          {['Live Classes', 'Programs', 'Saved'].map((item, i) => (
            <div key={item} className={`group border-l-2 p-2 ${i === 0 ? 'border-primary' : 'border-outline-variant/20 hover:border-secondary'} pl-6 py-2 transition-colors cursor-pointer active:translate-x-1`}>
              <h4 className="font-headline text-lg font-bold uppercase text-on-surface mb-1">{item}</h4>
              <p className="text-xs text-on-surface-variant font-body uppercase tracking-widest font-bold">
                {i === 0 ? 'Join 4,200 others right now' : i === 1 ? 'Structured 4-12 week journeys' : 'Quick access to your favorites'}
              </p>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
