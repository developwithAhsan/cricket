import { useState } from 'react';
import streams from '../data/streams.json';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Tv, Share2, Info, ChevronLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function Streams() {
  const [activeStream, setActiveStream] = useState(streams[0]);

  return (
    <div className="space-y-12">
      <SEO 
        title={`Live - ${activeStream.title}`} 
        description={`Watch ${activeStream.title} live streaming online HD. High-quality cricket streaming for free on CricStreamLive.`}
        image="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200&auto=format&fit=crop"
      />

      {/* Breadcrumb / Back */}
      <div className="flex items-center gap-4 mt-8">
        <button className="p-2 bg-white/5 rounded-lg text-slate-400 hover:text-brand transition-colors">
          <ChevronLeft />
        </button>
        <div className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <span className="text-slate-500">Live Streaming</span>
          <span className="text-slate-700">/</span>
          <span className="text-brand">{activeStream.title}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 pt-8">
        {/* Player Section */}
        <div className="lg:col-span-3 space-y-12">
          <div className="relative aspect-video glass-card overflow-hidden bg-black shadow-[0_0_100px_rgba(249,115,22,0.15)] border-white/5 group">
             {/* Fallback Overlay */}
             <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-bg-dark text-center p-8">
                <Tv className="w-16 h-16 text-slate-700 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tighter">Broadcast Loading...</h3>
                <p className="text-slate-500 text-sm max-w-sm mb-6">If the player is blocked by your browser's sandbox settings, use the button below to open the official stream directly.</p>
                <a 
                  href={(activeStream as any).directUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="tech-button py-3 px-8 bg-brand/20 border border-brand/50 text-brand hover:bg-brand hover:text-white"
                >
                  <Tv className="w-4 h-4" /> DIRECT BROADCAST LINK
                </a>
             </div>

             <div className="absolute top-6 left-6 z-20 flex gap-2">
                <div className="px-5 py-1.5 bg-red-600 text-white text-[11px] font-black uppercase rounded-sm shadow-2xl flex items-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  LIVE
                </div>
                <div className="px-5 py-1.5 bg-bg-card/80 backdrop-blur-md text-white text-[11px] font-black uppercase rounded-sm border border-white/10 tracking-[0.2em] shadow-2xl italic">
                  {activeStream.title}
                </div>
             </div>
             
             {/* The actual iframe embed from the user */}
             <div 
               className="w-full h-full [&_iframe]:h-full [&_iframe]:w-full"
               dangerouslySetInnerHTML={{ __html: activeStream.iframe }} 
             />
          </div>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-y border-white/5 gap-10">
              <div className="space-y-4">
                <h1 className="text-5xl font-black font-display text-white uppercase tracking-tighter italic leading-none">{activeStream.title}</h1>
                <p className="text-slate-400 text-[14px] max-w-2xl font-medium tracking-tight leading-relaxed">{activeStream.description}</p>
              </div>
              <div className="flex gap-4 w-full md:w-auto self-end">
                <a 
                  href={(activeStream as any).directUrl || '#'} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-none tech-button py-4 px-8 text-[11px] bg-slate-800 text-white hover:bg-slate-700"
                >
                  <Tv className="w-4 h-4" /> WATCH IN NEW TAB
                </a>
                <button className="flex-1 md:flex-none tech-button py-4 px-8 text-[11px]">
                  <Share2 className="w-4 h-4" /> Share Broadcast
                </button>
              </div>
          </div>

          {/* Player Tips / Disclaimer */}
          <div className="p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex gap-4">
             <div className="p-2 bg-yellow-500/20 rounded-lg h-fit">
                <Info className="w-5 h-5 text-yellow-500" />
             </div>
             <div className="space-y-1">
                <h4 className="text-yellow-500 font-bold text-sm">Streaming Tip</h4>
                <p className="text-yellow-500/60 text-xs leading-relaxed">
                  If the player doesn't load or shows an error, please refresh the page or try switching to another channel. 
                  Some ad-blockers might interfere with the stream. Consider disabling them for the best experience.
                </p>
             </div>
          </div>
        </div>

        {/* Channel Selection Sidebar */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Tv className="w-5 h-5 text-brand" />
            <h2 className="text-lg font-bold text-white uppercase tracking-tighter">Switch Channels</h2>
          </div>
          
          <div className="space-y-3">
            {streams.map((stream) => (
              <button
                key={stream.id}
                onClick={() => setActiveStream(stream)}
                className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all border ${
                  activeStream.id === stream.id 
                    ? 'bg-brand/10 border-brand/50 ring-1 ring-brand' 
                    : 'bg-white/5 border-transparent hover:bg-white/10'
                }`}
              >
                <div className={`p-2 rounded-lg ${activeStream.id === stream.id ? 'bg-brand' : 'bg-white/5'}`}>
                   <Play className={`w-4 h-4 ${activeStream.id === stream.id ? 'text-bg-dark fill-current' : 'text-slate-500'}`} />
                </div>
                <div className="text-left">
                  <p className={`font-bold text-sm ${activeStream.id === stream.id ? 'text-white' : 'text-slate-300'}`}>
                    {stream.title}
                  </p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Live HD</p>
                </div>
              </button>
            ))}
          </div>

          <div className="p-6 glass-card space-y-4">
             <h3 className="text-white font-bold text-sm uppercase tracking-widest">Chat with Fans</h3>
             <div className="h-64 flex flex-col items-center justify-center text-center space-y-2 bg-bg-dark/40 rounded-xl border border-white/5 p-4">
                <div className="p-3 bg-white/5 rounded-full text-slate-600">
                   <Share2 className="w-8 h-8" />
                </div>
                <p className="text-xs text-slate-500 font-medium">Join the community conversation and cheer for your team! Login to participate.</p>
                <button className="text-xs font-bold text-brand uppercase hover:underline">Sign In Now</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
