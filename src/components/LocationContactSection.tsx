import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { buildWhatsAppDirectUrl } from '../utils/whatsapp';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

interface ResolvedPlace {
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI?: string;
}

function InteractivePondicherryMap({
  searchQuery,
  homestayQuery,
  homestayTitle,
  homestayAddress,
}: {
  searchQuery: string | null;
  homestayQuery: string;
  homestayTitle: string;
  homestayAddress: string;
}) {
  const placesLib = useMapsLibrary('places');
  const [homestayPlace, setHomestayPlace] = useState<ResolvedPlace | null>(null);
  const [focusedPlace, setFocusedPlace] = useState<ResolvedPlace | null>(null);
  const [activeMarker, setActiveMarker] = useState<'homestay' | 'focused' | null>('homestay');
  const [mapError, setMapError] = useState<string | null>(null);

  const [homestayMarkerRef, homestayMarkerEl] = useAdvancedMarkerRef();
  const [focusedMarkerRef, focusedMarkerEl] = useAdvancedMarkerRef();

  const lastHomestayKeyRef = useRef<string | null>(null);
  const lastFocusedKeyRef = useRef<string | null>(null);

  // Resolve PVR Home Stay location dynamically via Places API (New)
  useEffect(() => {
    if (!placesLib || !homestayQuery) return;
    if (lastHomestayKeyRef.current === homestayQuery) return;
    lastHomestayKeyRef.current = homestayQuery;

    let cancelled = false;

    const lookupHomestay = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: homestayQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'in',
        });

        let target = places?.[0];
        if (!target || !target.location) {
          const fallbackRes = await placesLib.Place.searchByText({
            textQuery: 'Swamy Mudaliar Street, Muthialpet, Puducherry 605003',
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            region: 'in',
          });
          target = fallbackRes.places?.[0];
        }

        if (cancelled) return;
        if (target?.location) {
          setHomestayPlace({
            displayName: target.displayName || homestayTitle,
            formattedAddress: target.formattedAddress || homestayAddress,
            location: {
              lat: target.location.lat(),
              lng: target.location.lng(),
            },
            googleMapsURI: target.googleMapsURI || undefined,
          });
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setMapError('Map place lookup unavailable right now.');
      }
    };

    void lookupHomestay();
    return () => {
      cancelled = true;
    };
  }, [placesLib, homestayQuery, homestayTitle, homestayAddress]);

  // Resolve selected Pondicherry landmark dynamically when user clicks "Locate on Map"
  useEffect(() => {
    if (!placesLib || !searchQuery) return;
    if (lastFocusedKeyRef.current === searchQuery) return;
    lastFocusedKeyRef.current = searchQuery;

    let cancelled = false;

    const lookupLandmark = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: searchQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          region: 'in',
        });
        if (cancelled) return;
        const target = places?.[0];
        if (target?.location) {
          setFocusedPlace({
            displayName: target.displayName || searchQuery,
            formattedAddress: target.formattedAddress || 'Puducherry',
            location: {
              lat: target.location.lat(),
              lng: target.location.lng(),
            },
            googleMapsURI: target.googleMapsURI || undefined,
          });
          setActiveMarker('focused');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };

    void lookupLandmark();
    return () => {
      cancelled = true;
    };
  }, [placesLib, searchQuery]);

  if (!homestayPlace) {
    return (
      <div className="w-full h-[380px] sm:h-[440px] rounded-xl border border-[#DFD5C3] bg-[#FAF7F2] flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-8 h-8 text-[#A58347] mb-3" aria-hidden="true" />
        <div className="font-serif text-lg font-medium text-[#1E1D1B]">{homestayTitle}</div>
        <p className="text-xs text-[#57524A] mt-1 max-w-sm">
          {mapError || homestayAddress}
        </p>
      </div>
    );
  }

  const center = focusedPlace ? focusedPlace.location : homestayPlace.location;

  return (
    <div className="w-full h-[380px] sm:h-[440px] rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#EDE6D8]">
      <Map
        center={center}
        defaultZoom={14}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={homestayMarkerRef}
          position={homestayPlace.location}
          title={homestayTitle}
          onClick={() => setActiveMarker('homestay')}
        >
          <Pin background="#1E1D1B" borderColor="#C4A265" glyphColor="#C4A265" scale={1.15} />
        </AdvancedMarker>

        {activeMarker === 'homestay' && homestayMarkerEl && (
          <InfoWindow anchor={homestayMarkerEl} onCloseClick={() => setActiveMarker(null)}>
            <div className="p-1 max-w-[220px]">
              <div className="font-semibold text-sm text-[#1E1D1B]">{homestayTitle}</div>
              <div className="text-xs text-[#57524A] mt-0.5">{homestayAddress}</div>
            </div>
          </InfoWindow>
        )}

        {focusedPlace && (
          <>
            <AdvancedMarker
              ref={focusedMarkerRef}
              position={focusedPlace.location}
              title={focusedPlace.displayName}
              onClick={() => setActiveMarker('focused')}
            >
              <Pin background="#C4A265" borderColor="#1E1D1B" glyphColor="#1E1D1B" />
            </AdvancedMarker>

            {activeMarker === 'focused' && focusedMarkerEl && (
              <InfoWindow anchor={focusedMarkerEl} onCloseClick={() => setActiveMarker(null)}>
                <div className="p-1 max-w-[220px]">
                  <div className="font-semibold text-sm text-[#1E1D1B]">
                    {focusedPlace.displayName}
                  </div>
                  <div className="text-xs text-[#57524A] mt-0.5">
                    {focusedPlace.formattedAddress}
                  </div>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </Map>
    </div>
  );
}

export function LocationContactSection() {
  const { language, t, propertyData, focusedMapQuery } = useProperty();
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    propertyData.info.mapsSearchQuery
  )}`;

  const directWhatsappUrl = buildWhatsAppDirectUrl(
    propertyData.info.whatsappNumber,
    `Hello ${propertyData.info.businessName}! I would like to get in touch regarding a stay.`
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || contactInfo.trim().length < 5 || message.trim().length < 5) {
      setFormError(t.contact.validationError);
      setFormSubmitted(false);
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  const formWhatsappUrl = buildWhatsAppDirectUrl(
    propertyData.info.whatsappNumber,
    `Hello ${propertyData.info.businessName}!\nName: ${name}\nContact: ${contactInfo}\nEnquiry: ${message}`
  );

  return (
    <section id="location" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#DFD5C3]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10">
          <p className="text-xs font-medium tracking-wider uppercase text-[#A58347]">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E1D1B] mt-2 text-balance">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-[#57524A] mt-3 leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Map & Address Details */}
          <div className="lg:col-span-7 space-y-6">
            {MAPS_API_KEY ? (
              <APIProvider
                apiKey={MAPS_API_KEY}
                libraries={['places', 'marker']}
                language={language === 'fr' ? 'fr' : 'en'}
                region="IN"
              >
                <InteractivePondicherryMap
                  searchQuery={focusedMapQuery}
                  homestayQuery={propertyData.info.mapsSearchQuery}
                  homestayTitle={propertyData.info.businessName}
                  homestayAddress={propertyData.info.address}
                />
              </APIProvider>
            ) : (
              <div className="w-full h-[380px] sm:h-[440px] rounded-xl border border-[#DFD5C3] bg-[#FFFDF9] flex flex-col items-center justify-center p-8 text-center">
                <Compass className="w-10 h-10 text-[#A58347] mb-3" aria-hidden="true" />
                <div className="font-serif text-xl font-medium text-[#1E1D1B]">
                  {propertyData.info.businessName}
                </div>
                <p className="text-sm text-[#57524A] mt-2 max-w-md">
                  {propertyData.info.address}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E1D1B] text-[#FFFDF9] text-xs font-medium rounded-md"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                  <span>{t.contact.getDirections}</span>
                </a>
              </div>
            )}

            <div className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#A58347]">
                  {t.contact.addressLabel}
                </div>
                <p className="text-xs sm:text-sm text-[#1E1D1B] mt-1.5 leading-relaxed">
                  {propertyData.info.address}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#A58347]">
                  {t.contact.phoneLabel}
                </div>
                <a
                  href={propertyData.info.phoneHref}
                  className="inline-block text-sm font-medium text-[#1E1D1B] hover:text-[#A58347] mt-1.5 tabular-nums"
                >
                  {propertyData.info.phoneDisplay}
                </a>
              </div>

              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#A58347]">
                  {t.contact.plusCodeLabel}
                </div>
                <div className="text-sm font-medium text-[#1E1D1B] mt-1.5 tabular-nums">
                  {propertyData.info.plusCode}
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={propertyData.info.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#FFFDF9] hover:bg-[#EDE6D8] border border-[#DFD5C3] text-[#1E1D1B] text-xs font-medium rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#A58347]" aria-hidden="true" />
                <span>{t.contact.callNow}</span>
              </a>

              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                <span>{t.contact.whatsappChat}</span>
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C4A265] hover:bg-[#B39053] text-[#1E1D1B] text-xs font-medium rounded-md transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.contact.getDirections}</span>
              </a>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div id="contact" className="lg:col-span-5 bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl p-6 sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-[#1E1D1B]">
              {t.contact.formTitle}
            </h3>
            <p className="text-xs text-[#57524A] mt-1">{t.contact.mapFallbackNote}</p>

            <form onSubmit={handleContactSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#57524A] mb-1.5">
                  {t.contact.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265]"
                />
              </div>

              <div>
                <label htmlFor="contact-info" className="block text-xs font-medium text-[#57524A] mb-1.5">
                  {t.contact.phoneOrEmailLabel}
                </label>
                <input
                  id="contact-info"
                  type="text"
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  className="w-full h-11 px-3.5 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#57524A] mb-1.5">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm text-[#1E1D1B] focus:outline-none focus:border-[#C4A265]"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 text-xs text-red-800 bg-red-50 border border-red-200 rounded-md p-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {formSubmitted && (
                <div
                  role="status"
                  className="space-y-3 text-xs text-[#1E1D1B] bg-[#FAF7F2] border border-[#C4A265] rounded-md p-4"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#A58347] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t.contact.successMessage}</span>
                  </div>
                  <a
                    href={formWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E1D1B] text-[#FFFDF9] text-xs font-medium rounded-md"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                    <span>{t.contact.sendViaWhatsapp}</span>
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center gap-2 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-sm font-medium rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C4A265]" aria-hidden="true" />
                <span>{t.contact.submitBtn}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
