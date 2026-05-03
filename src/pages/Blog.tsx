import { useState } from 'react';
import blogs from '../data/blogs.json';
import news from '../data/news.json';
import { motion } from 'motion/react';
import { Search, Filter, Calendar, User, Tag, ChevronRight, Newspaper, BookOpen } from 'lucide-react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [activeTab, setActiveTab] = useState<'news' | 'blog'>('blog');
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const content = activeTab === 'blog' ? blogs : news;
  const categories = ['All', ...new Set(content.map(item => item.category))];
  
  const filteredItems = content.filter(item => 
    (activeCategory === 'All' || item.category === activeCategory) &&
    (item.title.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-12">
      <SEO 
        title="Cricket News & Analysis" 
        description="The latest cricket news, expert analysis, and in-depth blog posts about the gentleman's game."
      />

      {/* Header section */}
      <section className="mt-12 space-y-6 text-center max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-black font-display text-white italic -skew-x-6 tracking-tighter uppercase leading-[0.85]">
          CRICKET <span className="text-brand">INSIDER.</span>
        </h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Expert analysis • Historical deep dives • Live match reports</p>
        
        <div className="flex bg-bg-card p-1 rounded-sm w-fit mx-auto border border-white/10 shadow-2xl">
           <button 
             onClick={() => { setActiveTab('blog'); setActiveCategory('All'); }}
             className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'blog' ? 'bg-brand text-bg-dark' : 'text-slate-500 hover:text-white'}`}
           >
             <BookOpen className="w-4 h-4" /> Editorial Blog
           </button>
           <button 
             onClick={() => { setActiveTab('news'); setActiveCategory('All'); }}
             className={`flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all ${activeTab === 'news' ? 'bg-brand text-bg-dark' : 'text-slate-500 hover:text-white'}`}
           >
             <Newspaper className="w-4 h-4" /> News Feed
           </button>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-30 flex flex-col md:flex-row gap-6 justify-between items-center py-4 px-6 glass-card border-none bg-bg-dark/60">
         <div className="flex gap-2 p-1 overflow-x-auto w-full md:w-auto scrollbar-hide">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-brand text-bg-dark' : 'bg-white/5 text-slate-500 border border-white/5 hover:border-white/20'}`}
              >
                {cat}
              </button>
            ))}
         </div>

         <div className="relative w-full md:w-64">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
           <input 
             type="text" 
             placeholder="Search articles..."
             value={search}
             onChange={(e) => setSearch(e.target.value)}
             className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-full focus:border-brand outline-none text-white text-sm"
           />
         </div>
      </section>

      {/* Content Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="group cursor-pointer flex flex-col h-full glass-card overflow-hidden transition-transform active:scale-[0.98]"
          >
            <Link to={activeTab === 'blog' ? `/blog/${item.id}` : '#'} className="contents">
              <div className="relative aspect-[16/10] overflow-hidden bg-bg-accent">
                 <img src={item.image} alt={item.title} referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                 <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-brand text-bg-dark font-black uppercase text-[10px] tracking-widest rounded shadow-xl">
                      {item.category}
                    </span>
                 </div>
              </div>

              <div className="p-6 flex flex-col flex-1 space-y-4">
                 <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                    {activeTab === 'blog' && <span className="flex items-center gap-1"><User className="w-3 h-3" /> {(item as any).author}</span>}
                 </div>

                 <h2 className="text-xl font-bold text-white group-hover:text-brand transition-colors leading-tight">
                   {item.title}
                 </h2>

                 <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed">
                   {activeTab === 'blog' ? (item as any).content : (item as any).summary}
                 </p>

                 <div className="pt-4 mt-auto border-t border-white/5 flex items-center justify-between">
                    <div className="flex gap-2">
                      {(item as any).tags?.slice(0, 2).map((tag: string) => (
                        <span key={tag} className="text-[9px] font-black text-slate-600 bg-white/5 px-2 py-0.5 rounded uppercase">{tag}</span>
                      ))}
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-700 group-hover:text-brand group-hover:translate-x-1 transition-all" />
                 </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </section>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-20 space-y-4 animate-in fade-in zoom-in duration-300">
           <div className="p-4 bg-white/5 rounded-full w-fit mx-auto text-slate-700">
              <Search className="w-12 h-12" />
           </div>
           <h3 className="text-xl font-bold text-white">No articles found</h3>
           <p className="text-slate-500">Try adjusting your filters or search terms.</p>
           <button onClick={() => { setSearch(''); setActiveCategory('All'); }} className="text-brand font-bold uppercase text-xs tracking-widest hover:underline">Clear all filters</button>
        </div>
      )}
    </div>
  );
}
