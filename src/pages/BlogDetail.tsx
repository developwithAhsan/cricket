import { useParams, Link } from 'react-router-dom';
import blogs from '../data/blogs.json';
import { Calendar, User, ChevronLeft, Share2, Tag } from 'lucide-react';
import SEO from '../components/SEO';

export default function BlogDetail() {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  if (!blog) {
    return (
      <div className="py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold text-white">Article not found</h1>
        <Link to="/blog" className="text-brand hover:underline font-bold underline-offset-4">Back to blog</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-12">
      <SEO 
        title={blog.title} 
        description={blog.content.substring(0, 160)} 
        image={blog.image}
      />

      <Link to="/blog" className="flex items-center gap-2 text-slate-500 hover:text-brand transition-colors font-bold uppercase text-xs tracking-widest">
        <ChevronLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <div className="space-y-8">
        <div className="space-y-6">
           <span className="px-3 py-1 bg-brand text-white font-black uppercase text-[10px] tracking-widest rounded-sm">{blog.category}</span>
           <h1 className="text-5xl md:text-8xl font-black text-white font-display leading-[0.85] tracking-tighter uppercase italic">{blog.title}</h1>
           <div className="flex flex-wrap items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-slate-500 py-6 border-y border-white/10">
              <span className="flex items-center gap-2"><User className="w-4 h-4 text-brand" /> {blog.author}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-brand" /> {blog.date}</span>
              <button className="flex items-center gap-2 hover:text-brand transition-colors ml-auto"><Share2 className="w-4 h-4" /> Share Article</button>
           </div>
        </div>

        <div className="aspect-video w-full rounded-xl overflow-hidden shadow-[0_0_100px_rgba(249,115,22,0.1)] border border-white/10">
           <img src={blog.image} alt={blog.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        </div>

        <div className="prose prose-invert prose-brand max-w-none">
           <p className="text-xl text-slate-200 leading-relaxed font-medium mb-8">
             {blog.content}
           </p>
           {/* In a real app we'd have more body content here */}
           <div className="bg-white/5 p-8 rounded-2xl border border-white/5 space-y-4">
              <h3 className="text-white font-bold text-lg">Key Highlights</h3>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                 <li>In-depth analysis of the current meta</li>
                 <li>Expert commentary on player performance</li>
                 <li>Strategic breakdown of upcoming matches</li>
              </ul>
           </div>
        </div>

        <div className="flex gap-2 pt-8">
          {blog.tags.map(tag => (
            <span key={tag} className="flex items-center gap-1 text-[10px] font-black text-slate-400 bg-white/5 px-3 py-1 rounded-full uppercase tracking-widest">
              <Tag className="w-3 h-3" /> {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
