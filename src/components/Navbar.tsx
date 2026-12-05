import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProperty } from '../context/PropertyContext';
import { Language } from '../types/property';

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'fr', label: 'FR' },
];

export function Navbar() {
  const { language, setLanguage, t, propertyData } = useProperty();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'rooms', label: t.nav.rooms },
    { id: 'amenities', label: t.nav.amenities },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'experiences', label: t.nav.experiences },
    { id: 'offers', label: t.nav.offers },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'location', label: t.nav.location },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#DFD5C3]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#1E1D1B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C4A265] cursor-pointer"
        >
          {propertyData.info.businessName}
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="text-[13px] font-medium text-[#57524A] hover:text-[#1E1D1B] transition-colors relative py-1 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C4A265] hover:after:w-full after:transition-all after:duration-200 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Switcher & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="hidden sm:flex items-center bg-[#EDE6D8] rounded-md p-0.5 border border-[#DFD5C3]"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => setLanguage(lang.code)}
                className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === lang.code
                    ? 'bg-[#FFFDF9] text-[#1E1D1B] shadow-xs'
                    : 'text-[#57524A] hover:text-[#1E1D1B]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('booking')}
            className="px-4 py-2 text-xs sm:text-[13px] font-medium bg-[#1E1D1B] text-[#FFFDF9] hover:bg-[#33302C] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.bookNow}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2 text-[#1E1D1B] hover:bg-[#EDE6D8] rounded-md transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#FFFDF9] border-t border-[#DFD5C3] px-4 py-4 shadow-lg">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EDE6D8] sm:hidden">
            <span className="text-xs font-medium text-[#57524A]">Language</span>
            <div className="flex items-center gap-1 bg-[#EDE6D8] rounded-md p-0.5">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                    language === lang.code ? 'bg-[#FFFDF9] text-[#1E1D1B]' : 'text-[#57524A]'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="text-left px-3 py-2.5 text-sm font-medium text-[#1E1D1B] hover:bg-[#FAF7F2] rounded-md transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
