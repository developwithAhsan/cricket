import { Link, useLocation } from 'react-router-dom';
import { Trophy, Tv, Newspaper, BookOpen, Search, Menu, X, Share2 } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/', icon: Trophy },
    { name: 'Live Streams', path: '/streams', icon: Tv },
    { name: 'News', path: '/news', icon: Newspaper },
    { name: 'Blog', path: '/blog', icon: BookOpen },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-bg-dark/80 backdrop-blur-xl border-bottom border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-extrabold font-display tracking-[-0.05em] uppercase text-brand">
            CricStream<span className="text-white">Live</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link flex items-center gap-2 ${location.pathname === link.path ? 'text-brand' : ''}`}
            >
              <link.icon className="w-4 h-4" />
              {link.name}
            </Link>
          ))}
          <button className="p-2 text-slate-400 hover:text-brand transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-card border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 text-lg font-medium p-3 rounded-xl hover:bg-white/5"
                >
                  <link.icon className="w-5 h-5 text-brand" />
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
