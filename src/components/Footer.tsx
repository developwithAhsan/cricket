import { Facebook, Twitter, Instagram, Github, Mail, Share2, Rss } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: '#', name: 'Facebook' },
    { icon: Twitter, href: '#', name: 'Twitter' },
    { icon: Instagram, href: '#', name: 'Instagram' },
    { icon: Mail, href: 'mailto:contact@cricstreamlive.com', name: 'Email' },
  ];

  return (
    <footer className="mt-20 border-t border-white/5 bg-bg-card/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <span className="text-2xl font-bold font-display text-white">
              Cric<span className="text-brand">Stream</span>Live
            </span>
          </Link>
          <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
            Your destination for the fastest live cricket scores, high-quality streams, and breaking sports news. Built for fans, by fans.
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="p-3 bg-bg-accent rounded-full text-slate-400 hover:text-brand hover:scale-110 transition-all"
                aria-label={social.name}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-slate-400">
            <li><Link to="/streams" className="hover:text-brand transition-colors">Live Streams</Link></li>
            <li><Link to="/news" className="hover:text-brand transition-colors">Latest News</Link></li>
            <li><Link to="/blog" className="hover:text-brand transition-colors">Cricket Blog</Link></li>
            <li><Link to="/about" className="hover:text-brand transition-colors">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Popular Channels</h4>
          <ul className="space-y-4 text-slate-400">
            <li>PTV Sports Live</li>
            <li>Sky Sports Cricket</li>
            <li>Star Sports Hindi</li>
            <li>Willow Cricket</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear()} CricStreamLive. All rights reserved.
        </p>
        <div className="flex gap-8 text-sm text-slate-500">
          <a href="#" className="hover:text-brand">Privacy Policy</a>
          <a href="#" className="hover:text-brand">Terms of Service</a>
          <a href="#" className="hover:text-brand">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
