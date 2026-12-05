import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Utensils, Phone, MapPin, Globe, Share2 } from 'lucide-react';

export default function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' }, // <-- ADDED ABOUT PAGE HERE
    { name: 'Reservations', path: '/reserve' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0a] font-sans text-[#F5F2EB]">
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || isMobileMenuOpen ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          <Link to="/" className="flex items-center gap-2 text-white">
            <Utensils className="text-[#C5A880]" size={28} />
            <span className="text-2xl font-serif font-bold tracking-widest text-[#C5A880]">SAVORIA</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="text-gray-300 hover:text-[#C5A880] font-medium text-sm tracking-widest uppercase transition-colors relative group">
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C5A880] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link to="/reserve" className="border border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-[#0a0a0a] px-6 py-2 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300">
              Book a Table
            </Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden bg-[#0a0a0a] transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-96 opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="block px-4 py-3 text-gray-300 hover:text-[#C5A880] uppercase tracking-wider text-sm font-medium">
                {link.name}
              </Link>
            ))}
            <Link to="/reserve" className="block text-center mt-4 border border-[#C5A880] text-[#C5A880] px-4 py-3 font-bold uppercase tracking-widest text-sm rounded-full">
              Book a Table
            </Link>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-[#151515] text-gray-400 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Utensils className="text-[#C5A880]" size={24} />
              <span className="text-2xl font-serif font-bold tracking-widest text-[#C5A880]">SAVORIA</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">Experience culinary perfection in the heart of the city.</p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-500 hover:text-[#C5A880] transition-colors"><Globe size={20} /></a>
              <a href="#" className="text-gray-500 hover:text-[#C5A880] transition-colors"><Share2 size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">CONTACT US</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3"><MapPin size={18} className="text-[#C5A880] shrink-0" /> 123 Culinary Avenue, Food District</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-[#C5A880] shrink-0" /> +1 (555) 123-4567</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6">HOURS</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex justify-between border-b border-gray-800 pb-2"><span>Mon - Thu</span> <span className="text-[#C5A880]">5:00 PM - 11:00 PM</span></li>
              <li className="flex justify-between border-b border-gray-800 pb-2"><span>Fri - Sat</span> <span className="text-[#C5A880]">5:00 PM - 12:00 AM</span></li>
              <li className="flex justify-between pb-2"><span>Sunday</span> <span className="text-[#C5A880]">12:00 PM - 10:00 PM</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-xs tracking-widest text-gray-600">
          © {new Date().getFullYear()} SAVORIA. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  );
}