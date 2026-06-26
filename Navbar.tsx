import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Paintbrush } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Find Painters', path: '/find-painters' },
  { name: 'Projects', path: '/projects' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeMenu}>
            <div className="bg-orange-500 text-white p-2 rounded-lg group-hover:bg-orange-600 transition-colors">
              <Paintbrush className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-2xl text-slate-900 tracking-tight">
              PaintNear
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-orange-500 ${
                  location.pathname === link.path ? 'text-orange-500' : 'text-slate-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
              Login
            </Link>
            <div className="h-4 w-px bg-slate-200"></div>
            <Link to="/register" className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
              Register
            </Link>
            <Link
              to="/get-quote"
              className="ml-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm shadow-orange-500/20"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4">
              <nav className="flex flex-col space-y-3">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={closeMenu}
                    className={`text-base font-medium ${
                      location.pathname === link.path ? 'text-orange-500' : 'text-slate-700'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
              <hr className="border-slate-100" />
              <div className="flex flex-col space-y-3">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="text-base font-medium text-slate-700"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="text-base font-medium text-slate-700"
                >
                  Register
                </Link>
                <Link
                  to="/get-quote"
                  onClick={closeMenu}
                  className="bg-orange-500 text-white px-4 py-3 rounded-xl text-center font-medium w-full"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
