import { motion } from 'motion/react';
import { Play, TrendingUp, Calendar, ChevronRight } from 'lucide-react';
import scores from '../data/scores.json';
import streams from '../data/streams.json';
import news from '../data/news.json';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-16">
      <SEO 
        title="Live Cricket Scores & Streams" 
        description="Get instant cricket updates, live scores, and watch PTV Sports, Sky Sports, and Star Sports live on CricStreamLive."
      />

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden rounded-xl mt-8">
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/60 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop" 
          alt="Stadium background"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover scale-110 blur-sm brightness-50"
        />
        
        <div className="relative z-20 px-8 max-w-4xl space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 px-3 py-1 bg-red-600 text-white rounded-sm w-fit shadow-lg shadow-red-600/20"
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest italic">LIVE: ICC Champions Trophy</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-9xl font-black font-display leading-[0.8] text-white tracking-tighter uppercase italic"
          >
            CRICKET <br /> <span className="text-brand">UNLEASHED.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-xl font-medium leading-relaxed"
          >
            Premium cricket streaming for the modern fan. High-definition channels, real-time analytics, and zero lag.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/streams" className="tech-button py-4 px-10">
              <Play className="w-5 h-5 fill-current" />
              Watch Live
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Live Scores Grid */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="section-title mb-0 border-b-0 pb-0">Live Scoreboard</h2>
          <button className="text-[10px] font-black text-brand uppercase tracking-widest hover:translate-x-1 transition-transform flex items-center gap-1">
            Browse All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scores.map((match, idx) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <span className="text-[11px] uppercase font-bold tracking-[0.1em] text-slate-500 block">
                    {match.series}
                  </span>
                  <p className="text-white font-extrabold text-xl font-display">{match.match}</p>
                </div>
                <div className={`px-2 py-1 rounded-sm text-[10px] font-black tracking-widest ${match.status.includes('LIVE') ? 'bg-red-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                  {match.status}
                </div>
              </div>
              
              <div className="bg-bg-dark rounded p-5 mb-4 border border-white/5">
                <p className="text-4xl font-extrabold font-display text-brand tracking-tighter tabular-nums italic">{match.score}</p>
              </div>

              <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <Calendar className="w-3 h-3 text-brand" />
                  {match.venue}
                </span>
                <span className="text-brand opacity-50 group-hover:opacity-100 transition-opacity">Match Info</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Streams */}
      <section className="space-y-8 py-12">
         <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 className="section-title mb-0 border-b-0 pb-0">Featured Channels</h2>
          <Link to="/streams" className="text-brand font-black uppercase text-[10px] tracking-widest hover:translate-x-1 transition-transform flex items-center gap-1">
            Browse All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {streams.slice(0, 4).map((stream, idx) => (
             <motion.div
                key={stream.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
             >
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-bg-card border border-white/5 shadow-2xl">
                  <div className="absolute inset-0 bg-brand/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                    <Play className="w-12 h-12 text-white fill-current" />
                  </div>
                  <img 
                    src={`https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=600&auto=format&fit=crop&sig=${idx}`} 
                    alt={stream.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[0.5] group-hover:grayscale-0"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 bg-red-600 rounded-sm text-[8px] font-black text-white uppercase tracking-[0.2em] shadow-lg shadow-red-600/40">
                    LIVE
                  </div>
                </div>
                <h3 className="text-white font-black text-xs uppercase tracking-widest group-hover:text-brand transition-colors">{stream.title}</h3>
                <p className="text-slate-500 text-[11px] font-medium mt-1 uppercase tracking-tighter leading-tight group-hover:text-slate-400 transition-colors">Digital Broadcast HD</p>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Breaking News Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-12 py-12">
        <div className="lg:col-span-2 space-y-8">
           <div className="border-b border-white/10 pb-4">
              <h2 className="section-title mb-0 border-b-0 pb-0">Latest News Feed</h2>
          </div>
          <div className="space-y-6">
            {news.map((item) => (
              <div key={item.id} className="flex gap-6 group cursor-pointer">
                <div className="w-40 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-bg-card">
                  <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-bold text-brand uppercase tracking-tighter">{item.category}</span>
                  <h3 className="text-xl font-bold text-white group-hover:text-brand transition-colors leading-tight">{item.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
           <div className="flex items-end justify-between border-b border-white/5 pb-4">
              <h2 className="text-xl font-bold font-display text-white">Upcoming Events</h2>
          </div>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card p-4 flex gap-4 items-center">
                <div className="w-12 h-12 rounded-lg bg-bg-accent flex flex-col items-center justify-center border border-white/5 text-brand">
                  <span className="text-xs font-black">2{i}</span>
                  <span className="text-[8px] uppercase font-bold">MAY</span>
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">IPL Final 2026</h4>
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Narendra Modi Stadium</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="bg-brand p-8 rounded-3xl space-y-4">
            <h3 className="text-bg-dark text-2xl font-black font-display leading-[0.9]">NEVER MISS A MATCH.</h3>
            <p className="text-bg-dark/70 text-sm font-bold">Subscribe to our newsletter for instant match notifications and daily highlights.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full px-4 py-3 bg-bg-dark/10 border-b-2 border-bg-dark/20 focus:border-bg-dark outline-none text-bg-dark font-bold placeholder:text-bg-dark/50" 
              />
              <button className="absolute right-2 top-2 p-1 bg-bg-dark text-white rounded">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
