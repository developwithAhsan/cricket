import { useState } from 'react';
import streams from '../data/streams.json';
import { Settings, Save, Layout as LayoutIcon, Tv, Book } from 'lucide-react';
import SEO from '../components/SEO';

export default function Admin() {
  const [localStreams, setLocalStreams] = useState(streams);

  return (
    <div className="space-y-12 py-12">
      <SEO title="Admin Console" description="CricStreamLive Content Management System" />
      
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold font-display text-white italic">CMS Console <span className="text-brand">v1.0</span></h1>
        <button className="tech-button">
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="p-6 glass-card space-y-6">
            <h3 className="text-white font-bold flex items-center gap-2">
              <LayoutIcon className="w-5 h-5 text-brand" /> Navigation
            </h3>
            <div className="space-y-2">
              {['Dashboard', 'Streams', 'Blogs', 'News', 'SEO Settings', 'Users'].map(item => (
                <button key={item} className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${item === 'Streams' ? 'bg-brand text-bg-dark' : 'text-slate-400 hover:bg-white/5'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="p-8 glass-card space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-bold flex items-center gap-2">
                <Tv className="w-5 h-5 text-brand" /> Managed Streams
              </h3>
              <button className="text-xs font-bold text-brand uppercase border border-brand/30 px-3 py-1 rounded hover:bg-brand/10 transition-all">+ Add New Stream</button>
            </div>

            <div className="space-y-4">
              {localStreams.map((stream, idx) => (
                <div key={stream.id} className="p-4 bg-bg-dark/40 rounded-xl border border-white/5 space-y-4 group">
                  <div className="flex justify-between items-start">
                     <div className="space-y-1">
                        <input 
                          value={stream.title} 
                          className="bg-transparent text-white font-bold outline-none focus:text-brand transition-colors w-full" 
                        />
                        <textarea 
                          value={stream.description} 
                          className="bg-transparent text-slate-500 text-xs outline-none focus:text-slate-300 w-full resize-none h-12" 
                        />
                     </div>
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-[10px] font-bold text-slate-500 uppercase hover:text-white">Edit Embed Code</button>
                    <button className="text-[10px] font-bold text-red-500/50 uppercase hover:text-red-500">Remove</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-brand/5 border border-brand/20 rounded-2xl flex gap-4 mt-8">
               <div className="p-2 bg-brand/10 rounded-lg h-fit text-brand">
                  <Settings className="w-5 h-5" />
               </div>
               <div className="space-y-1">
                  <h4 className="text-brand font-bold text-sm underline-thickness-2">Note for Developer</h4>
                  <p className="text-brand/60 text-xs leading-relaxed">
                    This CMS interface is a visual demonstration. In a production environment, these actions would trigger API calls to a database or updates to a Git-based headless CMS to persist changes to the site.
                  </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
