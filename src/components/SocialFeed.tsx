import { motion } from 'motion/react';
import { POSTS, ACHIEVEMENTS } from '../constants';

export function SocialFeed() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-10 pb-10"
    >
      {/* Stories */}
      <section className="overflow-x-auto no-scrollbar py-2">
        <div className="flex gap-4">
          {[
            { name: 'MARCUS', color: 'from-secondary to-tertiary' },
            { name: 'ELENA', color: 'bg-primary' },
            { name: 'JAKE', color: 'bg-outline-variant/30 grayscale' },
            { name: 'SARAH', color: 'from-primary to-secondary' },
          ].map((friend, i) => (
            <div key={friend.name} className="flex-shrink-0 flex flex-col items-center gap-2 group cursor-pointer">
              <div className={`w-16 h-16 rounded-full p-0.5 ${friend.color}`}>
                <div className="w-full h-full rounded-full border-2 border-background overflow-hidden active:scale-95 transition-transform">
                  <img 
                    className="w-full h-full object-cover" 
                    src={`https://picsum.photos/seed/friend${i}/200/200`}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant group-hover:text-on-surface transition-colors">{friend.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Leaderboard Bento */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-surface-container-low p-6 rounded-xl relative overflow-hidden group border border-white/5">
          <div className="absolute -right-8 -top-8 text-on-surface opacity-[0.03] font-black text-8xl font-headline italic uppercase leading-none select-none">PULSE</div>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-black font-headline italic uppercase tracking-tighter text-primary">WEEKLY CLIMB</h2>
            <span className="text-xs font-bold text-on-surface-variant tracking-widest">ENDS IN 2D 14H</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface-container-high rounded-xl border-t border-primary/10">
              <div className="flex items-center gap-4">
                <span className="text-2xl font-black font-headline text-secondary italic">01</span>
                <img className="w-10 h-10 rounded-full object-cover border border-secondary/30" src="https://picsum.photos/seed/marcus/100/100" referrerPolicy="no-referrer" />
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide">Marcus Thorne</p>
                  <p className="text-[10px] text-on-surface-variant font-bold">14,240 XP</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-primary">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span className="text-[10px] font-bold">TOP 1%</span>
              </div>
            </div>

            <motion.div 
               whileHover={{ scale: 1.02 }}
               className="flex items-center justify-between p-4 velocity-gradient rounded-xl shadow-[0_10px_30px_rgba(202,253,0,0.15)] cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl font-black font-headline text-on-primary-container italic">02</span>
                <div className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center font-black text-on-primary-container">YOU</div>
                <div>
                  <p className="text-sm font-bold uppercase tracking-wide text-on-primary-container">You</p>
                  <p className="text-[10px] text-on-primary-container/70 font-bold">12,890 XP</p>
                </div>
              </div>
              <div className="px-2 py-1 bg-on-primary-container/10 rounded-full">
                <span className="text-[10px] font-black text-on-primary-container">ON YOUR HEELS</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="bg-surface-container-high p-6 rounded-xl flex flex-col justify-between border-t border-white/5">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-on-surface-variant mb-4 font-body">LATEST BADGE</h3>
            <div className="aspect-square w-24 mx-auto mb-4 relative">
              <div className="absolute inset-0 bg-secondary rounded-full opacity-20 blur-xl"></div>
              <div className="relative w-full h-full flex items-center justify-center">
                <span className="material-symbols-outlined text-5xl text-secondary material-symbols-fill">bolt</span>
              </div>
            </div>
            <p className="text-center text-lg font-black font-headline uppercase leading-tight text-on-surface">KINETIC OVERLOAD</p>
            <p className="text-center text-[10px] text-on-surface-variant font-bold mt-1 uppercase tracking-widest">7 CONSECUTIVE DAYS</p>
          </div>
          <button className="w-full py-3 mt-6 border border-outline-variant/20 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-surface-variant transition-colors active:scale-95">VIEW ALL</button>
        </div>
      </section>

      {/* Feed */}
      <section className="space-y-8">
        <div className="flex justify-between items-center">
          <h2 className="text-4xl font-black font-headline italic uppercase tracking-tighter">FEED</h2>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-surface-container-high rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">FRIENDS</button>
            <button className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">GLOBAL</button>
          </div>
        </div>

        {POSTS.map((post) => (
          <div key={post.id} className="bg-surface-container-low rounded-xl overflow-hidden shadow-2xl border border-white/5">
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img className="w-10 h-10 rounded-full object-cover" src={post.author.avatar} referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wide">{post.author.name}</h4>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{post.time} • {post.type}</p>
                </div>
              </div>
              <button className="text-on-surface-variant"><span className="material-symbols-outlined">more_horiz</span></button>
            </div>
            
            {post.image && (
              <div className="relative aspect-video mx-6 rounded-lg overflow-hidden group">
                <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale" src={post.image} referrerPolicy="no-referrer" />
                {post.stats && (
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <div className="backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-lg flex items-center gap-2 border border-white/10">
                      <span className="material-symbols-outlined text-secondary text-sm">timer</span>
                      <span className="text-xs font-bold">{post.stats.duration}</span>
                    </div>
                    <div className="backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-lg flex items-center gap-2 border border-white/10">
                      <span className="material-symbols-outlined text-tertiary text-sm">local_fire_department</span>
                      <span className="text-xs font-bold">{post.stats.calories}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="p-6 space-y-4">
              <p className="text-sm leading-relaxed text-on-surface-variant font-body">{post.content}</p>
              <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-primary group active:scale-110 transition-transform">
                    <span className="material-symbols-outlined material-symbols-fill">favorite</span>
                    <span className="text-xs font-bold">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors">
                    <span className="material-symbols-outlined">chat_bubble</span>
                    <span className="text-xs font-bold">{post.comments}</span>
                  </button>
                </div>
                <button className="text-on-surface-variant hover:text-secondary transition-colors">
                  <span className="material-symbols-outlined">share</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* FAB */}
      <button className="fixed bottom-28 right-6 w-14 h-14 velocity-gradient rounded-full shadow-[0_10px_30px_rgba(202,253,0,0.4)] flex items-center justify-center z-40 active:scale-95 transition-transform">
        <span className="material-symbols-outlined text-[#0e0e0e] text-3xl">add</span>
      </button>

      {/* Ghost text background decoration */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none">
        <span className="font-headline font-black text-[25vw] opacity-[0.02] text-white italic select-none">SOCIAL</span>
      </div>
    </motion.div>
  );
}
