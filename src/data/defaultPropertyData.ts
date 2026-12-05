import { AttractionItem, PropertyData } from '../types/property';

export const HERO_IMAGE = '/src/assets/images/hero_pondicherry_homestay_1796487932072.jpg';
export const ROOM_DELUXE_IMAGE = '/src/assets/images/room_deluxe_suite_1796487932832.jpg';
export const ROOM_FAMILY_IMAGE = '/src/assets/images/room_family_retreat_1796487932564.jpg';
export const INTERIOR_LOUNGE_IMAGE = '/src/assets/images/interior_lounge_gallery_1796487933398.jpg';
export const PROMENADE_IMAGE = '/src/assets/images/pondicherry_promenade_whitetown_1796487933269.jpg';
export const SERENITY_ASHRAM_IMAGE = '/src/assets/images/pondicherry_serenity_ashram_1796487933798.jpg';

export const DEFAULT_PROPERTY_DATA: PropertyData = {
  info: {
    businessName: 'PVR HOME STAY',
    businessType: 'Homestay',
    address: '42, Mithiya, Swamy Mudaliar Street, Muthialpet, Puducherry – 605003.',
    phoneDisplay: '+91 99943 14014',
    phoneHref: 'tel:+919994314014',
    whatsappNumber: '919994314014',
    googleRating: '5.0/5',
    totalReviews: 17,
    locationArea: 'Muthialpet, Pondicherry',
    plusCode: 'XR3M+VR Puducherry',
    mapsSearchQuery:
      'PVR HOME STAY, 42, Mithiya, Swamy Mudaliar Street, Muthialpet, Puducherry 605003',
  },
  rooms: [
    {
      id: 'sample-room-1',
      slug: 'courtyard-comfort-room',
      name: {
        en: 'Sample Room A — Courtyard Comfort',
        ta: 'மாதிரி அறை A — முற்றம் வசதி அறை',
        fr: 'Chambre Exemple A — Confort Cour',
      },
      category: {
        en: 'Editable Sample Category',
        ta: 'திருத்தக்கூடிய மாதிரி வகை',
        fr: 'Catégorie Exemple Modifiable',
      },
      description: {
        en: 'Editable sample room showcase highlighting calm residential comfort, crisp linens, air conditioning, and natural light in Muthialpet.',
        ta: 'முத்தியால்பேட்டையில் அமைதியான குடியிருப்பு வசதி, சுத்தமான படுக்கை, ஏர் கண்டிஷனிங் மற்றும் இயற்கை ஒளியை வெளிப்படுத்தும் மாதிரி அறை.',
        fr: 'Présentation d’exemple modifiable mettant en avant calme résidentiel, literie fraîche, climatisation et lumière naturelle à Muthialpet.',
      },
      capacityAdults: 2,
      capacityChildren: 1,
      roomSizeSqFt: 240,
      samplePricePerNight: 'Tariff on Enquiry (Sample)',
      facilities: [
        'Air Conditioning',
        'Comfortable Beds',
        'Fan',
        'Wi-Fi',
        'Clean & Maintained',
        '24/7 Assistance',
      ],
      highlights: [
        {
          en: 'Quiet street-facing atmosphere',
          ta: 'அமைதியான தெரு பார்வை சூழல்',
          fr: 'Atmosphère paisible côté rue',
        },
        {
          en: 'Well-maintained linen & housekeeping',
          ta: 'சுத்தமாக பராமரிக்கப்படும் அறை & படுக்கை',
          fr: 'Linge et entretien soignés',
        },
      ],
      image: ROOM_DELUXE_IMAGE,
      panorama360Url: '',
    },
    {
      id: 'sample-room-2',
      slug: 'family-homestay-suite',
      name: {
        en: 'Sample Room B — Family Stay Suite',
        ta: 'மாதிரி அறை B — குடும்ப தங்கும் அறை',
        fr: 'Chambre Exemple B — Suite Familiale',
      },
      category: {
        en: 'Editable Sample Category',
        ta: 'திருத்தக்கூடிய மாதிரி வகை',
        fr: 'Catégorie Exemple Modifiable',
      },
      description: {
        en: 'Editable sample multi-bed layout ideal for families or small groups visiting Pondicherry together, with dedicated parking and 24/7 host support.',
        ta: 'புதுச்சேரிக்கு ஒன்றாக வரும் குடும்பங்கள் அல்லது சிறிய குழுக்களுக்கு ஏற்ற வசதியான மாதிரி குடும்ப அறை.',
        fr: 'Configuration exemple à plusieurs lits idéale pour les familles ou petits groupes visitant Pondichéry, avec parking et accueil 24/7.',
      },
      capacityAdults: 4,
      capacityChildren: 2,
      roomSizeSqFt: 360,
      samplePricePerNight: 'Tariff on Enquiry (Sample)',
      facilities: [
        'Air Conditioning',
        'Comfortable Beds',
        'Fan',
        'Wi-Fi',
        'Parking',
        'Clean & Maintained',
        '24/7 Assistance',
      ],
      highlights: [
        {
          en: 'Spacious family floor plan',
          ta: 'விசாலமான குடும்ப அறை அமைப்பு',
          fr: 'Agencement spacieux pour la famille',
        },
        {
          en: 'Dedicated parking access',
          ta: 'பிரத்யேக வாகன நிறுத்துமிடம்',
          fr: 'Accès parking dédié',
        },
      ],
      image: ROOM_FAMILY_IMAGE,
      panorama360Url: '',
    },
    {
      id: 'sample-room-3',
      slug: 'quiet-heritage-lounge-stay',
      name: {
        en: 'Sample Room C — Peaceful Standard Room',
        ta: 'மாதிரி அறை C — அமைதியான சாதாரண அறை',
        fr: 'Chambre Exemple C — Chambre Standard Calme',
      },
      category: {
        en: 'Editable Sample Category',
        ta: 'திருத்தக்கூடிய மாதிரி வகை',
        fr: 'Catégorie Exemple Modifiable',
      },
      description: {
        en: 'Editable sample single or couple accommodation designed for restful stays, offering friendly hospitality, clean upkeep, and high-speed Wi-Fi.',
        ta: 'அமைதியான ஓய்வுக்கு ஏற்ற தனிநபர் அல்லது தம்பதியர் தங்கும் மாதிரி அறை, நட்புறவான விருந்தோம்பல் மற்றும் Wi-Fi வசதியுடன்.',
        fr: 'Hébergement exemple pensé pour des séjours reposants en solo ou en couple, avec accueil chaleureux, propreté et Wi-Fi.',
      },
      capacityAdults: 2,
      capacityChildren: 0,
      roomSizeSqFt: 200,
      samplePricePerNight: 'Tariff on Enquiry (Sample)',
      facilities: [
        'Air Conditioning',
        'Comfortable Beds',
        'Fan',
        'Wi-Fi',
        'Friendly Hospitality',
        'Clean & Maintained',
      ],
      highlights: [
        {
          en: 'Ideal value for solo or couple stays',
          ta: 'தனிநபர் மற்றும் தம்பதியருக்கு சிறந்த மதிப்பு',
          fr: 'Excellent rapport qualité-prix en solo ou duo',
        },
        {
          en: 'Ceiling fan & climate control',
          ta: 'மின்விசிறி மற்றும் ஏசி வசதி',
          fr: 'Ventilateur de plafond et climatisation',
        },
      ],
      image: INTERIOR_LOUNGE_IMAGE,
      panorama360Url: '',
    },
  ],
  facilities: [
    {
      id: 'fac-ac',
      iconKey: 'ac',
      title: {
        en: 'Air Conditioning',
        ta: 'ஏர் கண்டிஷனிங் (AC)',
        fr: 'Climatisation',
      },
      description: {
        en: 'Quiet, well-serviced cooling for comfortable Pondicherry afternoons and restful nights.',
        ta: 'புதுச்சேரியின் வெப்பமான பகல் மற்றும் இரவுகளில் சுகமான குளிர்ச்சியான தங்கும் அனுபவம்.',
        fr: 'Fraîcheur silencieuse et bien entretenue pour des nuits reposantes à Pondichéry.',
      },
    },
    {
      id: 'fac-beds',
      iconKey: 'bed',
      title: {
        en: 'Comfortable Beds',
        ta: 'வசதியான படுக்கைகள்',
        fr: 'Lits Confortables',
      },
      description: {
        en: 'Supportive mattresses with crisp, fresh cotton bedding prepared prior to every arrival.',
        ta: 'ஒவ்வொரு விருந்தினரின் வருகைக்கு முன்பும் சுத்தமாக தயாரிக்கப்படும் மெத்தையான படுக்கைகள்.',
        fr: 'Matelas confortables avec linge en coton frais préparé avant chaque arrivée.',
      },
    },
    {
      id: 'fac-fan',
      iconKey: 'fan',
      title: {
        en: 'Ceiling Fan',
        ta: 'மின்விசிறி வசதி',
        fr: 'Ventilateur',
      },
      description: {
        en: 'Gentle air circulation for guests who prefer natural coastal breeze alongside AC.',
        ta: 'இயற்கையான காற்றோட்டத்தை விரும்பும் விருந்தினர்களுக்கான அமைதியான மின்விசிறி.',
        fr: 'Circulation d’air douce pour ceux qui préfèrent la brise côtière naturelle.',
      },
    },
    {
      id: 'fac-clean',
      iconKey: 'clean',
      title: {
        en: 'Clean & Maintained Rooms',
        ta: 'சுத்தமான & பராமரிக்கப்பட்ட அறைகள்',
        fr: 'Chambres Propres et Entretenues',
      },
      description: {
        en: 'Spotless housekeeping standards praised consistently by guests across our Google reviews.',
        ta: 'கூகுள் மதிப்புரைகளில் விருந்தினர்களால் தொடர்ந்து பாராட்டப்படும் தூய்மை தரம்.',
        fr: 'Normes de propreté impeccables régulièrement saluées dans nos avis Google.',
      },
    },
    {
      id: 'fac-hospitality',
      iconKey: 'hospitality',
      title: {
        en: 'Friendly Hospitality',
        ta: 'நட்புறவான விருந்தோம்பல்',
        fr: 'Accueil Chaleureux',
      },
      description: {
        en: 'Warm, attentive local hosts offering genuine care and helpful Puducherry guidance.',
        ta: 'அன்பான கவனிப்பு மற்றும் உள்ளூர் வழிகாட்டுதல்களை வழங்கும் குடும்ப விருந்தோம்பல்.',
        fr: 'Hôtes locaux attentifs offrant un accueil authentique et des conseils sur Pondichéry.',
      },
    },
    {
      id: 'fac-wifi',
      iconKey: 'wifi',
      title: {
        en: 'Wi-Fi Access',
        ta: 'Wi-Fi இணைய வசதி',
        fr: 'Accès Wi-Fi',
      },
      description: {
        en: 'Reliable wireless connectivity for itinerary planning, remote work, and video calls.',
        ta: 'பயண திட்டமிடல் மற்றும் வேலை தேவைகளுக்கு நம்பகமான வயர்லெஸ் இணைய வசதி.',
        fr: 'Connexion sans fil fiable pour planifier vos visites ou travailler à distance.',
      },
    },
    {
      id: 'fac-parking',
      iconKey: 'parking',
      title: {
        en: 'Parking Facility',
        ta: 'வாகன நிறுத்துமிடம்',
        fr: 'Stationnement',
      },
      description: {
        en: 'Convenient on-site/residential parking access for guests travelling by car or two-wheeler.',
        ta: 'கார் அல்லது இருசக்கர வாகனங்களில் வரும் விருந்தினர்களுக்கு வசதியான பார்க்கிங்.',
        fr: 'Stationnement pratique pour les voyageurs arrivant en voiture ou deux-roues.',
      },
    },
    {
      id: 'fac-assist',
      iconKey: 'assistance',
      title: {
        en: '24/7 Assistance',
        ta: '24/7 உதவி சேவை',
        fr: 'Assistance 24h/24',
      },
      description: {
        en: 'Round-the-clock support for late arrivals, local transport tips, and stay requests.',
        ta: 'தாமதமான வருகை மற்றும் அனைத்து தங்குமிட தேவைகளுக்கும் எந்நேரமும் உதவி.',
        fr: 'Soutien continu pour les arrivées tardives, les transports et vos besoins sur place.',
      },
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      category: 'exterior',
      title: {
        en: 'Courtyard & Homestay Entrance',
        ta: 'முற்றம் & இல்லத்தின் நுழைவாயில்',
        fr: 'Cour & Entrée de la Maison',
      },
      caption: {
        en: 'Warm Pondicherry residential architecture surrounded by greenery (sample imagery).',
        ta: 'பசுமையான சூழலில் அமைந்த புதுச்சேரி பாரம்பரிய இல்ல தோற்றம் (மாதிரி புகைப்படம்).',
        fr: 'Architecture résidentielle chaleureuse entourée de verdure (image d’exemple).',
      },
      image: HERO_IMAGE,
    },
    {
      id: 'gal-2',
      category: 'rooms',
      title: {
        en: 'Sample Bedroom Suite',
        ta: 'மாதிரி படுக்கையறை',
        fr: 'Suite Chambre Exemple',
      },
      caption: {
        en: 'Clean cotton bedding, warm teak accents, and peaceful lighting.',
        ta: 'சுத்தமான பருத்தி படுக்கை விரிப்புகள் மற்றும் அமைதியான ஒளியமைப்பு.',
        fr: 'Literie en coton frais, bois chaleureux et éclairage apaisant.',
      },
      image: ROOM_DELUXE_IMAGE,
    },
    {
      id: 'gal-3',
      category: 'rooms',
      title: {
        en: 'Sample Family Accommodation',
        ta: 'மாதிரி குடும்ப அறை',
        fr: 'Chambre Familiale Exemple',
      },
      caption: {
        en: 'Thoughtfully arranged multi-bed suite for comfortable group stays.',
        ta: 'குடும்பங்கள் வசதியாக தங்குவதற்கு ஏற்ற இரட்டை படுக்கை அறை.',
        fr: 'Suite à plusieurs lits aménagée pour des séjours en famille confortables.',
      },
      image: ROOM_FAMILY_IMAGE,
    },
    {
      id: 'gal-4',
      category: 'interior',
      title: {
        en: 'Sunlit Living Lounge',
        ta: 'இயற்கை ஒளி நிறைந்த வரவேற்பறை',
        fr: 'Salon Lumineux',
      },
      caption: {
        en: 'Quiet common space for morning tea, reading, and relaxing.',
        ta: 'காலை தேநீர், வாசிப்பு மற்றும் ஓய்வுக்கான அமைதியான பொது அறை.',
        fr: 'Espace commun paisible pour le thé du matin, la lecture et la détente.',
      },
      image: INTERIOR_LOUNGE_IMAGE,
    },
    {
      id: 'gal-5',
      category: 'facilities',
      title: {
        en: 'Climate & Breeze Comfort',
        ta: 'ஏசி & காற்றோட்ட வசதிகள்',
        fr: 'Confort Climatisation & Ventilation',
      },
      caption: {
        en: 'Air conditioning, ceiling fans, and maintained interiors across rooms.',
        ta: 'அறைகளில் ஏர் கண்டிஷனிங், மின்விசிறி மற்றும் தூய்மையான பராமரிப்பு.',
        fr: 'Climatisation, ventilateurs et intérieurs impeccablement entretenus.',
      },
      image: ROOM_FAMILY_IMAGE,
    },
    {
      id: 'gal-6',
      category: 'exterior',
      title: {
        en: 'Pondicherry Coastal Neighbourhood',
        ta: 'புதுச்சேரி கடற்கரை அருகாமையில்',
        fr: 'Quartier Côtier de Pondichéry',
      },
      caption: {
        en: 'Easy access from Muthialpet to White Town and the coastal promenade.',
        ta: 'முத்தியால்பேட்டையிலிருந்து வைட் டவுன் மற்றும் கடற்கரைக்கு எளிதான அணுகல்.',
        fr: 'Accès facile depuis Muthialpet vers White Town et la promenade côtière.',
      },
      image: PROMENADE_IMAGE,
    },
  ],
  virtualSpaces: [
    {
      id: 'vs-exterior',
      type: 'exterior',
      title: {
        en: 'Exterior Courtyard & Facade',
        ta: 'வெளிப்புற முற்றம் & முகப்பு',
        fr: 'Cour Extérieure & Façade',
      },
      subtitle: {
        en: 'Swamy Mudaliar Street Entrance',
        ta: 'சுவாமி முதலியார் தெரு நுழைவாயில்',
        fr: 'Entrée Rue Swamy Mudaliar',
      },
      description: {
        en: 'Preview the tranquil residential entrance and courtyard ambience. Upload an owner-provided equirectangular 360° photo in Owner Studio to unlock interactive spherical pan.',
        ta: 'அமைதியான குடியிருப்பு நுழைவாயில் மற்றும் முற்றத்தின் தோற்றத்தை காண்க. உரிமையாளர் 360° புகைப்படம் பதிவேற்றும்போது முழு 360° பார்வை செயல்படும்.',
        fr: 'Aperçu de l’entrée résidentielle et de la cour. Ajoutez une photo équirectangulaire 360° fournie par le propriétaire pour activer la vue panoramique interactive.',
      },
      previewImage: HERO_IMAGE,
      panorama360Url: '',
    },
    {
      id: 'vs-interior',
      type: 'interior',
      title: {
        en: 'Homestay Living & Lounge Interior',
        ta: 'இல்லத்தின் உள் வரவேற்பறை',
        fr: 'Intérieur & Salon de la Maison',
      },
      subtitle: {
        en: 'Common Sitting & Dining Area',
        ta: 'பொது அமர்வு & உணவு அறை',
        fr: 'Espace Salon & Détente',
      },
      description: {
        en: 'Airy, peaceful common lounge designed to make every guest feel at home away from home.',
        ta: 'வீட்டிலிருந்து விலகி இருந்தாலும் வீட்டில் இருப்பது போன்ற அமைதியான பொது அறை.',
        fr: 'Salon commun aéré et paisible conçu pour vous faire sentir comme chez vous.',
      },
      previewImage: INTERIOR_LOUNGE_IMAGE,
      panorama360Url: '',
    },
    {
      id: 'vs-rooms',
      type: 'rooms',
      title: {
        en: 'Guest Bedroom Space',
        ta: 'விருந்தினர் படுக்கையறை',
        fr: 'Espace Chambre d’Hôtes',
      },
      subtitle: {
        en: 'Restful & Maintained Interiors',
        ta: 'தூய்மையான & வசதியான படுக்கையறை',
        fr: 'Intérieurs Soignés & Reposants',
      },
      description: {
        en: 'Inspect bedroom proportions, natural window light, and comfortable sleeping arrangements.',
        ta: 'அறையின் அளவு, இயற்கை வெளிச்சம் மற்றும் வசதியான படுக்கை அமைப்பைப் பார்வையிடுங்கள்.',
        fr: 'Découvrez les proportions de la chambre, la lumière naturelle et la literie confortable.',
      },
      previewImage: ROOM_DELUXE_IMAGE,
      panorama360Url: '',
    },
  ],
  packages: [
    {
      id: 'pkg-weekend',
      badge: {
        en: 'Editable Package',
        ta: 'திருத்தக்கூடிய தொகுப்பு',
        fr: 'Forfait Modifiable',
      },
      title: {
        en: 'Weekend Getaway',
        ta: 'வார இறுதி சுற்றுலா தொகுப்பு',
        fr: 'Escapade Week-end',
      },
      description: {
        en: 'Designed for short coastal breaks in Pondicherry with flexible check-in coordination and local sightseeing tips.',
        ta: 'புதுச்சேரியில் குறுகிய வார இறுதி விடுமுறைக்கு ஏற்ற தங்குமிடம் மற்றும் உள்ளூர் பயண வழிகாட்டுதல்.',
        fr: 'Conçu pour une courte pause côtière à Pondichéry avec accueil flexible et conseils locaux.',
      },
      includedFacilities: [
        { en: 'AC Room & Comfortable Bedding', ta: 'ஏசி அறை & வசதியான படுக்கை', fr: 'Chambre climatisée & literie confortable' },
        { en: 'High-Speed Wi-Fi & Parking', ta: 'Wi-Fi & வாகன நிறுத்துமிடம்', fr: 'Wi-Fi & parking sur place' },
        { en: 'Pondicherry Local Guide Tips', ta: 'உள்ளூர் சுற்றுலா வழிகாட்டுதல்', fr: 'Conseils de visite à Pondichéry' },
      ],
      samplePrice: 'Enquire for Sample Tariff',
      image: HERO_IMAGE,
    },
    {
      id: 'pkg-couple',
      badge: {
        en: 'Editable Package',
        ta: 'திருத்தக்கூடிய தொகுப்பு',
        fr: 'Forfait Modifiable',
      },
      title: {
        en: 'Couple Stay Package',
        ta: 'தம்பதியர் சிறப்புத் தொகுப்பு',
        fr: 'Séjour en Duo',
      },
      description: {
        en: 'A serene, private homestay experience ideal for couples seeking quiet comfort near White Town and Promenade Beach.',
        ta: 'வைட் டவுன் மற்றும் கடற்கரைக்கு அருகில் அமைதியான தங்குமிடத்தை விரும்பும் தம்பதியருக்கான தொகுப்பு.',
        fr: 'Une expérience calme et intime idéale pour les couples près de White Town et de la plage.',
      },
      includedFacilities: [
        { en: 'Peaceful Private Room', ta: 'அமைதியான தனி அறை', fr: 'Chambre privée paisible' },
        { en: '24/7 Host Assistance', ta: '24/7 விருந்தோம்பல் உதவி', fr: 'Assistance hôte 24h/24' },
        { en: 'Clean & Maintained Upkeep', ta: 'தூய்மையான பராமரிப்பு', fr: 'Entretien soigné' },
      ],
      samplePrice: 'Enquire for Sample Tariff',
      image: ROOM_DELUXE_IMAGE,
    },
    {
      id: 'pkg-family',
      badge: {
        en: 'Editable Package',
        ta: 'திருத்தக்கூடிய தொகுப்பு',
        fr: 'Forfait Modifiable',
      },
      title: {
        en: 'Family Stay Package',
        ta: 'குடும்ப தங்கும் தொகுப்பு',
        fr: 'Forfait Séjour en Famille',
      },
      description: {
        en: 'Thoughtful accommodation arrangements for parents, children, and multi-generational family visits to Puducherry.',
        ta: 'பெற்றோர்கள், குழந்தைகள் மற்றும் குடும்பத்தினருடன் புதுச்சேரியை சுற்றிப்பார்க்க வசதியான தங்குமிடம்.',
        fr: 'Hébergement adapté aux parents, enfants et séjours familiaux à Pondichéry.',
      },
      includedFacilities: [
        { en: 'Spacious Family Room Setup', ta: 'விசாலமான குடும்ப அறை அமைப்பு', fr: 'Configuration chambre familiale spacieuse' },
        { en: 'Dedicated Parking Access', ta: 'வாகன நிறுத்துமிட வசதி', fr: 'Accès parking dédié' },
        { en: 'Homely Warm Atmosphere', ta: 'வீட்டு போன்ற அன்பான சூழல்', fr: 'Ambiance familiale chaleureuse' },
      ],
      samplePrice: 'Enquire for Sample Tariff',
      image: ROOM_FAMILY_IMAGE,
    },
    {
      id: 'pkg-extended',
      badge: {
        en: 'Editable Package',
        ta: 'திருத்தக்கூடிய தொகுப்பு',
        fr: 'Forfait Modifiable',
      },
      title: {
        en: 'Extended Stay Package',
        ta: 'நீண்ட நாள் தங்கும் தொகுப்பு',
        fr: 'Séjour Longue Durée',
      },
      description: {
        en: 'Tailored for remote professionals, ashram visitors, and long-stay travellers looking for reliable Wi-Fi and peaceful rest.',
        ta: 'தொலைநிலை பணியாளர்கள் மற்றும் நீண்ட நாட்கள் புதுச்சேரியில் தங்க விரும்புவோருக்கான சிறப்பு தொகுப்பு.',
        fr: 'Adapté au télétravail, aux visiteurs de l’Ashram et aux longs séjours au calme.',
      },
      includedFacilities: [
        { en: 'Reliable Wi-Fi & Quiet Room', ta: 'நம்பகமான Wi-Fi & அமைதியான அறை', fr: 'Wi-Fi fiable & chambre calme' },
        { en: 'Regular Room Maintenance', ta: 'வழக்கமான அறை பராமரிப்பு', fr: 'Entretien régulier des chambres' },
        { en: 'Flexible Direct Support', ta: 'நேரடி 24/7 உதவி', fr: 'Support direct flexible' },
      ],
      samplePrice: 'Enquire for Sample Tariff',
      image: INTERIOR_LOUNGE_IMAGE,
    },
  ],
};

export const PONDICHERRY_ATTRACTIONS: AttractionItem[] = [
  {
    id: 'white-town',
    name: { en: 'White Town', ta: 'வைட் டவுன் (White Town)', fr: 'White Town (Ville Blanche)' },
    area: { en: 'Heritage Precinct · Puducherry', ta: 'பாரம்பரிய பகுதி · புதுச்சேரி', fr: 'Quartier Historique · Pondichéry' },
    description: {
      en: 'Iconic mustard-and-ivory colonial avenues lined with heritage villas, artisanal boutiques, and sunlit cafés.',
      ta: 'மஞ்சள் மற்றும் தந்த நிற பாரம்பரிய வீடுகள், கைவினைப் பொருள் கடைகள் மற்றும் கஃபேக்கள் நிறைந்த அழகிய வீதிகள்.',
      fr: 'Avenues coloniales emblématiques aux façades ocre et ivoire, boutiques artisanales et cafés ensoleillés.',
    },
    image: PROMENADE_IMAGE,
    accentTone: '#C4A265',
    mapQuery: 'White Town, Puducherry',
  },
  {
    id: 'promenade-beach',
    name: { en: 'Promenade Beach', ta: 'புரோமனேட் கடற்கரை', fr: 'Plage de la Promenade' },
    area: { en: 'Goubert Avenue Coastline', ta: 'கூபெர்ட் அவென்யூ கடற்கரை', fr: 'Avenue Goubert · Littoral' },
    description: {
      en: 'Pedestrian oceanfront boulevard along the Bay of Bengal, celebrated for tranquil sunrise walks and cool evening sea breezes.',
      ta: 'வங்காள விரிகுடா ஓரத்தில் காலை நடைப்பயணம் மற்றும் மாலை கடற்காற்றுக்குப் புகழ்பெற்ற நடைபாதை.',
      fr: 'Boulevard piéton face au golfe du Bengale, prisé pour les promenades au lever du soleil et la brise du soir.',
    },
    image: PROMENADE_IMAGE,
    accentTone: '#A58347',
    mapQuery: 'Promenade Beach, Puducherry',
  },
  {
    id: 'rock-beach',
    name: { en: 'Rock Beach', ta: 'ராக் பீச் (கற்கள் கடற்கரை)', fr: 'Rock Beach' },
    area: { en: 'Central Coastal Stretch', ta: 'மைய கடற்கரை பகுதி', fr: 'Littoral Central' },
    description: {
      en: 'Dramatic coastal boulders meeting rolling waves beside the Mahatma Gandhi Statue and historic French war memorial.',
      ta: 'அலைகள் மோதும் கடற்கரை பாறைகள் மற்றும் மகாத்மா காந்தி சிலை அருகே உள்ள பிரபல கடற்கரை.',
      fr: 'Rochers côtiers baignés par les vagues, à deux pas de la statue de Gandhi et du front de mer.',
    },
    accentTone: '#8C6D3A',
    mapQuery: 'Rock Beach, Puducherry',
  },
  {
    id: 'sri-aurobindo-ashram',
    name: { en: 'Sri Aurobindo Ashram', ta: 'ஸ்ரீ அரவிந்தர் ஆசிரமம்', fr: 'Ashram de Sri Aurobindo' },
    area: { en: 'Rue de la Marine · White Town', ta: 'மரீன் தெரு · வைட் டவுன்', fr: 'Rue de la Marine · Ville Blanche' },
    description: {
      en: 'A serene spiritual sanctuary founded in 1926, offering flower-draped courtyards and quiet spaces for meditation.',
      ta: 'மலர்கள் நிறைந்த முற்றங்கள் மற்றும் அமைதியான தியான சூழலைக் கொண்ட ஆன்மீக மையம்.',
      fr: 'Sanctuaire spirituel paisible fondé en 1926, célèbre pour ses cours fleuries et ses espaces de méditation.',
    },
    image: SERENITY_ASHRAM_IMAGE,
    accentTone: '#C4A265',
    mapQuery: 'Sri Aurobindo Ashram, Puducherry',
  },
  {
    id: 'french-quarter',
    name: { en: 'French Quarter', ta: 'பிரெஞ்சு காலனி பகுதி', fr: 'Quartier Français' },
    area: { en: 'Rue Romain Rolland & Surroundings', ta: 'ரோமைன் ரோலண்ட் தெரு பகுதி', fr: 'Rue Romain Rolland & Alentours' },
    description: {
      en: 'Tree-shaded bougainvillea lanes with arched wooden shutters, Franco-Tamil bakeries, and quiet art galleries.',
      ta: 'பூங்கொத்துகள் தொங்கும் மரநிழல் தெருக்கள், பிரெஞ்சு-தமிழ் பேக்கரிகள் மற்றும் கலைக்கூடங்கள்.',
      fr: 'Ruelles ombragées ornées de bougainvilliers, boulangeries franco-tamoules et galeries discrètes.',
    },
    accentTone: '#B69150',
    mapQuery: 'French Quarter, White Town, Puducherry',
  },
  {
    id: 'serenity-beach',
    name: { en: 'Serenity Beach', ta: 'செரினிட்டி கடற்கரை', fr: 'Plage de Serenity' },
    area: { en: 'Kottakuppam Coast · North Puducherry', ta: 'கொட்டக்குப்பம் கடற்கரை · வடக்கு புதுச்சேரி', fr: 'Côte Nord · Kottakuppam' },
    description: {
      en: 'Golden sandy shoreline north of Muthialpet, popular for peaceful morning strolls, fishing boats, and gentle surf.',
      ta: 'முத்தியால்பேட்டைக்கு வடக்கே அமைந்துள்ள அமைதியான பொன் மணல் கடற்கரை மற்றும் மீன்பிடி படகுகள்.',
      fr: 'Plage de sable doré au nord de Muthialpet, idéale pour les balades matinales et les vagues douces.',
    },
    image: SERENITY_ASHRAM_IMAGE,
    accentTone: '#7D6A4E',
    mapQuery: 'Serenity Beach, Puducherry',
  },
  {
    id: 'paradise-beach',
    name: { en: 'Paradise Beach', ta: 'பாரடைஸ் கடற்கரை', fr: 'Paradise Beach' },
    area: { en: 'Chunnambar Backwaters', ta: 'சுண்ணாம்பாறு உப்பங்கழி', fr: 'Lagune de Chunnambar' },
    description: {
      en: 'Secluded sandbar beach reached via serene backwater boat rides through lush coastal mangroves.',
      ta: 'பசுமையான உப்பங்கழி படகு சவாரி மூலம் சென்றடையும் அழகிய தனிமைக் கடற்கரை.',
      fr: 'Banc de sable préservé accessible en bateau à travers les paisibles lagunes de Chunnambar.',
    },
    accentTone: '#9C8253',
    mapQuery: 'Paradise Beach, Chunnambar, Puducherry',
  },
];
