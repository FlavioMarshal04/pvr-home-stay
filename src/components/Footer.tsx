import { ArrowUp, Edit3, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppDirectUrl } from '../utils/whatsapp';

export function Footer() {
  const { t, propertyData, setOwnerStudioOpen } = useProperty();
  const navigate = useNavigate();
  const location = useLocation();

  const quickLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'rooms', label: t.nav.rooms },
    { id: 'amenities', label: t.nav.amenities },
    { id: 'gallery', label: t.nav.gallery },
    { id: 'experiences', label: t.nav.experiences },
    { id: 'offers', label: t.nav.offers },
    { id: 'reviews', label: t.nav.reviews },
    { id: 'location', label: t.nav.location },
  ];

  const handleLink = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    propertyData.info.mapsSearchQuery
  )}`;

  const whatsappUrl = buildWhatsAppDirectUrl(
    propertyData.info.whatsappNumber,
    `Hello ${propertyData.info.businessName}! I would like to enquire about a stay.`
  );

  return (
    <footer className="bg-[#1E1D1B] text-[#FAF7F2] pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF7F2]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-serif text-2xl font-semibold tracking-tight text-[#FFFDF9]">
              {propertyData.info.businessName}
            </div>
            <p className="text-sm text-[#EDE6D8]/80 leading-relaxed max-w-md">
              {t.footer.tagline}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C4A265] hover:bg-[#B39053] text-[#1E1D1B] text-xs font-medium rounded-md transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.contact.whatsappChat}</span>
              </a>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFDF9]/10 hover:bg-[#FFFDF9]/18 text-[#FFFDF9] text-xs font-medium rounded-md transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#C4A265] mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLink(link.id)}
                    className="text-[#EDE6D8]/80 hover:text-[#FFFDF9] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Owner Studio */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#C4A265]">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#EDE6D8]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C4A265] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{propertyData.info.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C4A265] shrink-0" aria-hidden="true" />
                <a
                  href={propertyData.info.phoneHref}
                  className="hover:text-[#FFFDF9] tabular-nums"
                >
                  {propertyData.info.phoneDisplay}
                </a>
              </div>
              <div className="text-xs text-[#EDE6D8]/65 tabular-nums">
                {t.contact.plusCodeLabel}: {propertyData.info.plusCode}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setOwnerStudioOpen(true)}
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#FAF7F2]/20 hover:border-[#C4A265] text-xs text-[#EDE6D8] hover:text-[#FFFDF9] rounded-md transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                <span>{t.footer.ownerStudioBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EDE6D8]/65">
          <div>
            © {new Date().getFullYear()} {propertyData.info.businessName}. {t.footer.rightsReserved}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#EDE6D8] hover:text-[#FFFDF9] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
