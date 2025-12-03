import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [moreOpen, setMoreOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] bg-[#0a0a0a]/95 backdrop-blur-[10px] ">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl md:text-3xl font-bold text-white no-underline">
          EXONIC
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/compete"
            className={`text-sm font-medium tracking-[0.05em] transition-colors duration-200 py-2 no-underline ${
              location.pathname === '/compete' ? 'text-blue-500' : 'text-white hover:text-blue-500'
            }`}
          >
            COMPETE
          </Link>
          <Link
            to="/explore"
            className={`text-sm font-medium tracking-[0.05em] transition-colors duration-200 py-2 no-underline ${
              location.pathname === '/explore' ? 'text-blue-500' : 'text-white hover:text-blue-500'
            }`}
          >
            EXPLORE
          </Link>
          <div className="relative">
            <button
              className="text-sm font-medium tracking-[0.05em] transition-colors duration-200 py-2 bg-transparent text-white hover:text-blue-500 flex items-center gap-2"
              onClick={() => setMoreOpen(!moreOpen)}
            >
              MORE <span className="text-[0.625rem] transition-transform duration-200">▼</span>
            </button>
            {moreOpen && (
              <div className="absolute top-full right-0 mt-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl min-w-[150px] py-2 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                <Link to="/team" className="block px-4 py-3 text-white text-sm font-bold transition-all duration-200 hover:bg-[#141414] no-underline">Team</Link>
                <Link to="/careers" className="block px-4 py-3 text-white text-sm font-bold transition-all duration-200 hover:bg-[#141414] no-underline">Careers</Link>
                <Link to="/media" className="block px-4 py-3 text-white text-sm font-bold transition-all duration-200 hover:bg-[#141414] no-underline">Media</Link>
                <Link to="/docs" className="block px-4 py-3 text-white text-sm font-bold transition-all duration-200 hover:bg-[#141414] no-underline">Docs</Link>
              </div>
            )}
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-semibold text-sm cursor-pointer">
            <span>A</span>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-t border-[#2a2a2a] px-4 py-4">
          <div className="flex flex-col gap-4">
            <Link
              to="/compete"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium tracking-[0.05em] py-2 no-underline ${
                location.pathname === '/compete' ? 'text-blue-500' : 'text-white'
              }`}
            >
              COMPETE
            </Link>
            <Link
              to="/explore"
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm font-medium tracking-[0.05em] py-2 no-underline ${
                location.pathname === '/explore' ? 'text-blue-500' : 'text-white'
              }`}
            >
              EXPLORE
            </Link>
            <Link
              to="/team"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.05em] py-2 no-underline text-white"
            >
              TEAM
            </Link>
            <Link
              to="/careers"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.05em] py-2 no-underline text-white"
            >
              CAREERS
            </Link>
            <Link
              to="/media"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.05em] py-2 no-underline text-white"
            >
              MEDIA
            </Link>
            <Link
              to="/docs"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium tracking-[0.05em] py-2 no-underline text-white"
            >
              DOCS
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
