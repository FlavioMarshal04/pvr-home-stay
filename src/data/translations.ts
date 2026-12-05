import { Language } from '../types/property';

export const TRANSLATIONS: Record<
  Language,
  {
    nav: {
      home: string;
      rooms: string;
      amenities: string;
      gallery: string;
      experiences: string;
      offers: string;
      reviews: string;
      location: string;
      contact: string;
      bookNow: string;
    };
    hero: {
      kicker: string;
      heading: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      ratingLabel: string;
      scrollLabel: string;
    };
    booking: {
      eyebrow: string;
      title: string;
      subtitle: string;
      checkIn: string;
      checkOut: string;
      adults: string;
      children: string;
      roomsCount: string;
      selectedRoom: string;
      anyRoom: string;
      enquirySummary: string;
      nightsLabel: string;
      guestsLabel: string;
      whatsappCta: string;
      validationPastCheckIn: string;
      validationCheckOutOrder: string;
      validationMissingDates: string;
      availabilityDisclaimer: string;
      messagePreviewLabel: string;
    };
    rooms: {
      eyebrow: string;
      title: string;
      subtitle: string;
      sampleNotice: string;
      editInStudio: string;
      guestsUpTo: string;
      adultsShort: string;
      childrenShort: string;
      sizeUnit: string;
      viewDetails: string;
      bookNow: string;
      compareAdd: string;
      compareAdded: string;
      highlightsLabel: string;
      facilitiesLabel: string;
    };
    comparison: {
      eyebrow: string;
      title: string;
      subtitle: string;
      selectPrompt: string;
      highlightDiffs: string;
      clearAll: string;
      attributeCol: string;
      capacityRow: string;
      sizeRow: string;
      rateRow: string;
      highlightsRow: string;
      facilitiesRow: string;
      actionRow: string;
      enquireWhatsapp: string;
      differentTag: string;
    };
    amenities: {
      eyebrow: string;
      title: string;
      subtitle: string;
      confirmedNote: string;
      pillarsTitle: string;
      pillars: { title: string; desc: string }[];
    };
    gallery: {
      eyebrow: string;
      title: string;
      subtitle: string;
      categories: {
        all: string;
        rooms: string;
        interior: string;
        exterior: string;
        facilities: string;
      };
      openLightbox: string;
      closeLightbox: string;
    };
    virtualExp: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tabs: {
        exterior: string;
        interior: string;
        rooms: string;
      };
      fullScreen: string;
      exitFullScreen: string;
      staticNotice: string;
      active360Notice: string;
      upload360Btn: string;
      panHint: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      p1: string;
      p2: string;
      highlights: string[];
      cta: string;
    };
    reviews: {
      eyebrow: string;
      title: string;
      ratingScore: string;
      reviewCountSuffix: string;
      verifiedNote: string;
      themesTitle: string;
      themes: { title: string; detail: string }[];
      viewGoogleReviews: string;
    };
    guide: {
      eyebrow: string;
      title: string;
      subtitle: string;
      noDistanceNote: string;
      exploreBtn: string;
      askConciergeBtn: string;
    };
    offers: {
      eyebrow: string;
      title: string;
      subtitle: string;
      editableNote: string;
      includedLabel: string;
      bookPackageBtn: string;
    };
    dashboard: {
      eyebrow: string;
      title: string;
      subtitle: string;
      demoNotice: string;
      statusCardTitle: string;
      statusValue: string;
      checkInInfo: string;
      checkOutInfo: string;
      contactCardTitle: string;
      attractionsCardTitle: string;
      assistanceTitle: string;
      assistanceOptions: string[];
      sendAssistanceBtn: string;
      assistanceSentMsg: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      subtitle: string;
      addressLabel: string;
      phoneLabel: string;
      plusCodeLabel: string;
      callNow: string;
      whatsappChat: string;
      getDirections: string;
      formTitle: string;
      nameLabel: string;
      phoneOrEmailLabel: string;
      messageLabel: string;
      submitBtn: string;
      sendViaWhatsapp: string;
      validationError: string;
      successMessage: string;
      mapFallbackNote: string;
    };
    concierge: {
      title: string;
      subtitle: string;
      demoTag: string;
      placeholder: string;
      send: string;
      greeting: string;
      suggestedLabel: string;
    };
    footer: {
      tagline: string;
      quickLinks: string;
      contactTitle: string;
      ownerStudioBtn: string;
      rightsReserved: string;
      backToTop: string;
    };
    ownerStudio: {
      title: string;
      subtitle: string;
      tabs: {
        business: string;
        rooms: string;
        packages: string;
        virtual360: string;
      };
      saveNote: string;
      resetDefaults: string;
      close: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      rooms: 'Rooms',
      amenities: 'Amenities',
      gallery: 'Gallery',
      experiences: 'Experiences',
      offers: 'Offers',
      reviews: 'Reviews',
      location: 'Location',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    hero: {
      kicker: 'Muthialpet · Puducherry · Rated 5.0/5 (17 Google Reviews)',
      heading: 'Your Peaceful Stay in the Heart of Pondicherry',
      subtitle: 'Experience comfort, warmth, and memorable moments at PVR Home Stay.',
      primaryCta: 'Book Your Stay',
      secondaryCta: 'Explore Rooms',
      ratingLabel: '5.0 / 5 Google Rating',
      scrollLabel: 'Scroll to discover',
    },
    booking: {
      eyebrow: 'Direct Booking Enquiry',
      title: 'Plan Your Stay Directly via WhatsApp',
      subtitle: 'Select your preferred dates and guest details to send a clear booking enquiry straight to our host—no third-party commissions.',
      checkIn: 'Check-in Date',
      checkOut: 'Check-out Date',
      adults: 'Adults',
      children: 'Children',
      roomsCount: 'Rooms',
      selectedRoom: 'Preferred Room (Sample)',
      anyRoom: 'Any Available Room',
      enquirySummary: 'Enquiry Summary',
      nightsLabel: 'Night(s)',
      guestsLabel: 'Guests',
      whatsappCta: 'Send Enquiry on WhatsApp',
      validationPastCheckIn: 'Check-in date cannot be in the past.',
      validationCheckOutOrder: 'Check-out date must be after the check-in date.',
      validationMissingDates: 'Please choose valid check-in and check-out dates.',
      availabilityDisclaimer: 'Direct enquiry only: room availability and final tariffs are confirmed personally by PVR Home Stay.',
      messagePreviewLabel: 'Auto-generated WhatsApp message preview',
    },
    rooms: {
      eyebrow: 'Accommodation Showcase',
      title: 'Calm, Clean & Homely Rooms',
      subtitle: 'Explore our editable sample room configurations designed to demonstrate PVR Home Stay’s warm residential hospitality.',
      sampleNotice: 'Editable Sample Data — Update room names, capacities, or rates anytime in Owner Studio.',
      editInStudio: 'Edit Sample Rooms',
      guestsUpTo: 'Up to',
      adultsShort: 'Adults',
      childrenShort: 'Children',
      sizeUnit: 'sq. ft.',
      viewDetails: 'View Details',
      bookNow: 'Book Now',
      compareAdd: 'Compare',
      compareAdded: 'Added to Compare',
      highlightsLabel: 'Room Highlights',
      facilitiesLabel: 'Included Facilities',
    },
    comparison: {
      eyebrow: 'Smart Room Comparison',
      title: 'Compare Stays Side by Side',
      subtitle: 'Select two or more rooms to review guest capacities, sizes, and facilities side by side.',
      selectPrompt: 'Select rooms above or toggle below to compare:',
      highlightDiffs: 'Highlight Differences',
      clearAll: 'Reset Selection',
      attributeCol: 'Feature',
      capacityRow: 'Guest Capacity',
      sizeRow: 'Room Size (Sample)',
      rateRow: 'Nightly Tariff (Sample)',
      highlightsRow: 'Highlights',
      facilitiesRow: 'Facilities',
      actionRow: 'Direct Enquiry',
      enquireWhatsapp: 'Enquire on WhatsApp',
      differentTag: 'Differs',
    },
    amenities: {
      eyebrow: 'Confirmed Facilities',
      title: 'Thoughtful Essentials for Effortless Comfort',
      subtitle: 'Every amenity listed below reflects confirmed essentials provided by PVR Home Stay for a relaxed Pondicherry visit.',
      confirmedNote: 'Confirmed property amenities · Editable by owner',
      pillarsTitle: 'Why Guests Love Staying Here',
      pillars: [
        { title: 'Cleanliness', desc: 'Carefully maintained rooms and fresh linens before every check-in.' },
        { title: 'Comfort', desc: 'Air conditioning, ceiling fans, and restful bedding for peaceful sleep.' },
        { title: 'Peaceful Atmosphere', desc: 'Located on a calm residential street in Muthialpet.' },
        { title: 'Friendly Hospitality', desc: 'Warm, responsive host support whenever you need assistance.' },
        { title: 'Value for Money', desc: 'Direct booking transparency without intermediary platform markups.' },
      ],
    },
    gallery: {
      eyebrow: 'Photo Gallery',
      title: 'Inside PVR Home Stay',
      subtitle: 'Browse rooms, interiors, exterior architecture, and hospitality essentials. Click any photograph for full-screen viewing.',
      categories: {
        all: 'All Photos',
        rooms: 'Rooms',
        interior: 'Interior',
        exterior: 'Exterior',
        facilities: 'Facilities',
      },
      openLightbox: 'View Full Screen',
      closeLightbox: 'Close',
    },
    virtualExp: {
      eyebrow: 'Virtual Homestay Experience',
      title: 'Explore Spaces Before You Arrive',
      subtitle: 'Switch between exterior, interior, and bedroom spaces in full screen—with built-in support for owner-provided 360° panoramas.',
      tabs: {
        exterior: 'Exterior',
        interior: 'Interior',
        rooms: 'Rooms',
      },
      fullScreen: 'Full Screen View',
      exitFullScreen: 'Exit Full Screen',
      staticNotice: 'Showing curated static photograph. Real 360° interactive panoramic viewing activates automatically once the owner uploads a 360° equirectangular photo.',
      active360Notice: '360° Panorama Active — Drag horizontally to pan across the room.',
      upload360Btn: 'Load 360° Photo in Owner Studio',
      panHint: 'Drag left or right to look around 360°',
    },
    about: {
      eyebrow: 'About PVR Home Stay',
      heading: 'Feel at Home, Even When You’re Away.',
      p1: 'Tucked along Swamy Mudaliar Street in Muthialpet, PVR Home Stay welcomes families, couples, and solo travellers to a calm residential haven in Puducherry.',
      p2: 'Instead of impersonal hotel corridors, we focus on spotless comfort, attentive local hosts, and a peaceful atmosphere that lets you unwind after exploring Pondicherry’s coastline and heritage lanes.',
      highlights: [
        'Comfortable, airy accommodation',
        'Peaceful residential atmosphere',
        'Friendly and helpful host team',
        'Clean and well-maintained rooms',
        'Convenient location in Muthialpet, Puducherry',
      ],
      cta: 'Message Our Host on WhatsApp',
    },
    reviews: {
      eyebrow: 'Verified Guest Sentiment',
      title: 'Rated 5.0/5 Across 17 Google Reviews',
      ratingScore: '5.0 / 5',
      reviewCountSuffix: 'Google Reviews',
      verifiedNote: 'Summarizing recurring guest feedback themes from verified Google reviews—no fabricated names or invented quotes.',
      themesTitle: 'Highlights Frequently Praised by Guests',
      themes: [
        { title: 'Clean & Comfortable Rooms', detail: 'Guests consistently note spotless rooms, tidy bathrooms, and comfortable beds.' },
        { title: 'Friendly & Helpful Staff', detail: 'Warm communication, smooth check-in coordination, and welcoming local care.' },
        { title: 'Excellent Hospitality', detail: 'Personal attention that makes visitors feel genuinely cared for during their stay.' },
        { title: 'Peaceful Homely Atmosphere', detail: 'Quiet neighbourhood setting ideal for unwinding with family or friends.' },
        { title: 'Good Value for Money', detail: 'Thoughtful comfort and direct-booking fairness appreciated by travellers.' },
      ],
      viewGoogleReviews: 'View Google Reviews',
    },
    guide: {
      eyebrow: 'Pondicherry Tourist Guide',
      title: 'Discover Iconic Coastal & Heritage Sights',
      subtitle: 'From Muthialpet, explore Pondicherry’s beloved beaches, colonial avenues, and spiritual sanctuaries.',
      noDistanceNote: 'Ask our host or use Google Maps below for live route timing from Swamy Mudaliar Street.',
      exploreBtn: 'Locate on Map',
      askConciergeBtn: 'Ask Concierge',
    },
    offers: {
      eyebrow: 'Special Offers & Stay Packages',
      title: 'Curated Stay Packages',
      subtitle: 'Flexible stay packages tailored for weekend travellers, couples, families, and extended Puducherry visits.',
      editableNote: 'Editable sample packages—tariffs and inclusions can be updated directly by the property owner.',
      includedLabel: 'Package Inclusions',
      bookPackageBtn: 'Book This Package',
    },
    dashboard: {
      eyebrow: 'Digital Guest Experience',
      title: 'Guest Portal Preview',
      subtitle: 'An interactive preview of the digital stay companion available to confirmed PVR Home Stay guests.',
      demoNotice: 'Demonstration Preview: Sample dashboard data shown below for client walkthroughs—not a live reservation record.',
      statusCardTitle: 'Sample Enquiry Status',
      statusValue: 'Ready for Direct Host Confirmation via WhatsApp',
      checkInInfo: 'Standard Check-in Coordination · Direct host welcome at 42, Mithiya, Swamy Mudaliar Street',
      checkOutInfo: 'Smooth Check-out & Local Travel Assistance',
      contactCardTitle: 'Homestay Quick Contact',
      attractionsCardTitle: 'Nearby Highlights',
      assistanceTitle: 'Request Guest Assistance (Demo)',
      assistanceOptions: [
        'Early / Late Check-in Coordination',
        'Local Auto / Bike Rental Guidance',
        'Fresh Linen / Housekeeping Request',
        'Pondicherry Dining Recommendations',
      ],
      sendAssistanceBtn: 'Send Request via WhatsApp',
      assistanceSentMsg: 'Demonstration request prepared! You can also send this directly on WhatsApp.',
    },
    contact: {
      eyebrow: 'Location & Contact',
      title: 'Visit Us in Muthialpet, Pondicherry',
      subtitle: 'Reach out directly by phone or WhatsApp for immediate room enquiries, directions, or stay questions.',
      addressLabel: 'Homestay Address',
      phoneLabel: 'Phone & WhatsApp',
      plusCodeLabel: 'Google Maps Plus Code',
      callNow: 'Call +91 99943 14014',
      whatsappChat: 'Chat on WhatsApp',
      getDirections: 'Get Directions',
      formTitle: 'Send a Direct Enquiry',
      nameLabel: 'Your Name',
      phoneOrEmailLabel: 'Phone or Email',
      messageLabel: 'Your Message or Dates',
      submitBtn: 'Submit Enquiry',
      sendViaWhatsapp: 'Open in WhatsApp',
      validationError: 'Please enter your name, valid phone/email, and enquiry message.',
      successMessage: 'Thank you! Your enquiry is recorded below and ready to send directly via WhatsApp.',
      mapFallbackNote: 'Interactive Pondicherry map powered by Google Maps Platform.',
    },
    concierge: {
      title: 'Pondicherry Concierge',
      subtitle: 'Local Guide & Stay Helper',
      demoTag: 'Predefined Local Guide Demo',
      placeholder: 'Ask about beaches, White Town, dining, shopping...',
      send: 'Ask',
      greeting: 'Vanakkam & Bonjour! I am the PVR Home Stay local concierge guide. Choose a topic below or ask about Pondicherry beaches, attractions, cafés, or shopping.',
      suggestedLabel: 'Suggested Topics',
    },
    footer: {
      tagline: 'A peaceful, clean, and welcoming homestay in Muthialpet, Puducherry — designed for comfort and authentic local hospitality.',
      quickLinks: 'Explore',
      contactTitle: 'Direct Contact',
      ownerStudioBtn: 'Owner Studio (Edit Sample Data)',
      rightsReserved: 'All rights reserved.',
      backToTop: 'Back to Top',
    },
    ownerStudio: {
      title: 'Owner Studio — Edit Property & Sample Data',
      subtitle: 'Customize sample rooms, rates, facilities, packages, or attach real 360° panorama photos for live demonstrations. Changes save in your browser.',
      tabs: {
        business: 'Business Info',
        rooms: 'Rooms',
        packages: 'Packages',
        virtual360: '360° & Gallery',
      },
      saveNote: 'Changes apply immediately across the website.',
      resetDefaults: 'Reset Sample Data',
      close: 'Done',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      rooms: 'அறைகள்',
      amenities: 'வசதிகள்',
      gallery: 'படத்தொகுப்பு',
      experiences: 'அனுபவங்கள்',
      offers: 'சலுகைகள்',
      reviews: 'மதிப்புரைகள்',
      location: 'இருப்பிடம்',
      contact: 'தொடர்பு',
      bookNow: 'முன்பதிவு',
    },
    hero: {
      kicker: 'முத்தியால்பேட்டை · புதுச்சேரி · 5.0/5 கூகுள் மதிப்பீடு (17 மதிப்புரைகள்)',
      heading: 'புதுச்சேரியின் இதயத்தில் அமைதியான தங்குமிடம்',
      subtitle: 'PVR ஹோம் ஸ்டே-வில் வசதி, அன்பான விருந்தோம்பல் மற்றும் இனிமையான தருணங்களை அனுபவியுங்கள்.',
      primaryCta: 'தங்க முன்பதிவு செய்க',
      secondaryCta: 'அறைகளைப் பார்க்க',
      ratingLabel: '5.0 / 5 கூகுள் மதிப்பீடு',
      scrollLabel: 'கீழே பார்க்கவும்',
    },
    booking: {
      eyebrow: 'நேரடி முன்பதிவு விசாரணை',
      title: 'WhatsApp மூலம் நேரடியாக விசாரிக்கவும்',
      subtitle: 'உங்கள் பயண தேதிகள் மற்றும் விருந்தினர் விவரங்களைத் தேர்ந்தெடுத்து இடைத்தரகர்கள் இன்றி நேரடியாக எங்களுக்கு அனுப்புங்கள்.',
      checkIn: 'வருகை தேதி',
      checkOut: 'புறப்படும் தேதி',
      adults: 'பெரியவர்கள்',
      children: 'குழந்தைகள்',
      roomsCount: 'அறைகள்',
      selectedRoom: 'விரும்பிய அறை (மாதிரி)',
      anyRoom: 'கிடைக்கும் எந்த அறையும்',
      enquirySummary: 'முன்பதிவு சுருக்கம்',
      nightsLabel: 'இரவு(கள்)',
      guestsLabel: 'விருந்தினர்கள்',
      whatsappCta: 'WhatsApp-ல் விசாரிக்கவும்',
      validationPastCheckIn: 'வருகை தேதி கடந்த தேதியாக இருக்கக் கூடாது.',
      validationCheckOutOrder: 'புறப்படும் தேதி வருகை தேதிக்குப் பிறகு இருக்க வேண்டும்.',
      validationMissingDates: 'சரியான வருகை மற்றும் புறப்படும் தேதிகளைத் தேர்ந்தெடுக்கவும்.',
      availabilityDisclaimer: 'நேரடி விசாரணை மட்டுமே: அறை இருப்பு மற்றும் கட்டணம் PVR ஹோம் ஸ்டே மூலம் உறுதிப்படுத்தப்படும்.',
      messagePreviewLabel: 'தானாக உருவான WhatsApp செய்தி',
    },
    rooms: {
      eyebrow: 'தங்குமிட அறைகள்',
      title: 'சுத்தமான மற்றும் அமைதியான அறைகள்',
      subtitle: 'PVR ஹோம் ஸ்டே-வின் அன்பான விருந்தோம்பலை காட்டும் திருத்தக்கூடிய மாதிரி அறை விவரங்கள்.',
      sampleNotice: 'திருத்தக்கூடிய மாதிரி தரவு — உரிமையாளர் ஸ்டுடியோவில் அறை விவரங்கள் மற்றும் கட்டணத்தை மாற்றலாம்.',
      editInStudio: 'அறைகளை திருத்த',
      guestsUpTo: 'அதிகபட்சம்',
      adultsShort: 'பெரியவர்கள்',
      childrenShort: 'குழந்தைகள்',
      sizeUnit: 'ச.அடி',
      viewDetails: 'விவரம் பார்க்க',
      bookNow: 'முன்பதிவு',
      compareAdd: 'ஒப்பிடு',
      compareAdded: 'ஒப்பீட்டில் சேர்க்கப்பட்டது',
      highlightsLabel: 'சிறப்பம்சங்கள்',
      facilitiesLabel: 'உள்ளடக்கிய வசதிகள்',
    },
    comparison: {
      eyebrow: 'அறை ஒப்பீடு',
      title: 'அறைகளை அருகருகே ஒப்பிட்டுப் பாருங்கள்',
      subtitle: 'இரண்டு அல்லது அதற்கு மேற்பட்ட அறைகளைத் தேர்ந்தெடுத்து வசதிகள் மற்றும் அளவுகளை ஒப்பிடுங்கள்.',
      selectPrompt: 'ஒப்பிட அறைகளைத் தேர்ந்தெடுக்கவும்:',
      highlightDiffs: 'வேறுபாடுகளைக் காட்டு',
      clearAll: 'மீட்டமை',
      attributeCol: 'அம்சம்',
      capacityRow: 'விருந்தினர் கொள்ளளவு',
      sizeRow: 'அறை அளவு (மாதிரி)',
      rateRow: 'ஒரு இரவு கட்டணம் (மாதிரி)',
      highlightsRow: 'சிறப்பம்சங்கள்',
      facilitiesRow: 'வசதிகள்',
      actionRow: 'நேரடி விசாரணை',
      enquireWhatsapp: 'WhatsApp விசாரணை',
      differentTag: 'வேறுபாடு',
    },
    amenities: {
      eyebrow: 'உறுதிசெய்யப்பட்ட வசதிகள்',
      title: 'உங்கள் வசதியான தங்கலுக்கான அத்தியாவசியங்கள்',
      subtitle: 'புதுச்சேரியில் அமைதியாகத் தங்குவதற்கு PVR ஹோம் ஸ்டே வழங்கும் உறுதிசெய்யப்பட்ட வசதிகள்.',
      confirmedNote: 'உறுதிசெய்யப்பட்ட வசதிகள் · உரிமையாளரால் திருத்தக்கூடியது',
      pillarsTitle: 'விருந்தினர்கள் விரும்பும் முக்கிய அம்சங்கள்',
      pillars: [
        { title: 'தூய்மை', desc: 'ஒவ்வொரு வருகைக்கு முன்பும் மிகச் சுத்தமாக பராமரிக்கப்படும் அறைகள்.' },
        { title: 'வசதி', desc: 'ஏசி, மின்விசிறி மற்றும் நிம்மதியான உறக்கத்திற்கான வசதியான படுக்கைகள்.' },
        { title: 'அமைதியான சூழல்', desc: 'முத்தியால்பேட்டையின் அமைதியான குடியிருப்பு வீதியில் அமைந்துள்ளது.' },
        { title: 'அன்பான விருந்தோம்பல்', desc: 'எப்போதும் உதவத் தயாராக இருக்கும் நட்பான உரிமையாளர் சேவை.' },
        { title: 'பணத்திற்கு சிறந்த மதிப்பு', desc: 'மூன்றாம் தரப்பு கட்டணங்கள் இல்லாத நேரடி முன்பதிவு வெளிப்படைத்தன்மை.' },
      ],
    },
    gallery: {
      eyebrow: 'புகைப்பட தொகுப்பு',
      title: 'PVR ஹோம் ஸ்டே தோற்றம்',
      subtitle: 'அறைகள், உள் மற்றும் வெளிப்புற தோற்றம் மற்றும் வசதிகளை முழுத் திரையில் காண்க.',
      categories: {
        all: 'அனைத்து படங்கள்',
        rooms: 'அறைகள்',
        interior: 'உள்புறம்',
        exterior: 'வெளிப்புறம்',
        facilities: 'வசதிகள்',
      },
      openLightbox: 'முழுத்திரையில் காண்க',
      closeLightbox: 'மூடு',
    },
    virtualExp: {
      eyebrow: 'மெய்நிகர் இல்ல அனுபவம்',
      title: 'வருவதற்கு முன்பே இடங்களைப் பாருங்கள்',
      subtitle: 'வெளிப்புறம், உள்புறம் மற்றும் அறைகளைப் பார்வையிடுங்கள் — 360° புகைப்பட ஆதரவுடன்.',
      tabs: {
        exterior: 'வெளிப்புறம்',
        interior: 'உள்புறம்',
        rooms: 'அறைகள்',
      },
      fullScreen: 'முழுத்திரை காட்சி',
      exitFullScreen: 'முழுத்திரையை விட்டு வெளியேறு',
      staticNotice: 'நிலையான மாதிரி புகைப்படம் காட்டப்படுகிறது. உரிமையாளர் 360° புகைப்படம் பதிவேற்றும்போது உண்மையான 360° பார்வை செயல்படும்.',
      active360Notice: '360° காட்சி செயலில் உள்ளது — சுற்றிப் பார்க்க இழுக்கவும்.',
      upload360Btn: '360° புகைப்படம் சேர்க்க',
      panHint: '360° சுற்றிப் பார்க்க இடது அல்லது வலதுபுறம் இழுக்கவும்',
    },
    about: {
      eyebrow: 'PVR ஹோம் ஸ்டே பற்றி',
      heading: 'வீட்டை விட்டு வெளியே இருந்தாலும், வீட்டில் இருப்பது போல உணருங்கள்.',
      p1: 'முத்தியால்பேட்டை சுவாமி முதலியார் தெருவில் அமைந்துள்ள PVR ஹோம் ஸ்டே, குடும்பங்கள் மற்றும் பயணிகளை அமைதியான சூழலுடன் வரவேற்கிறது.',
      p2: 'தூய்மையான அறைகள், அன்பான உள்ளூர் விருந்தோம்பல் மற்றும் அமைதியான சூழலுடன் புதுச்சேரியில் உங்கள் பயணத்தை மறக்க முடியாததாக மாற்றுகிறோம்.',
      highlights: [
        'வசதியான மற்றும் காற்றோட்டமான அறைகள்',
        'அமைதியான குடியிருப்பு சூழல்',
        'நட்பான மற்றும் உதவிகரமான பணியாளர்கள்',
        'சுத்தமாக பராமரிக்கப்படும் அறைகள்',
        'முத்தியால்பேட்டையில் சிறந்த இருப்பிடம்',
      ],
      cta: 'WhatsApp-ல் தொடர்பு கொள்ள',
    },
    reviews: {
      eyebrow: 'விருந்தினர் கருத்துக்கள்',
      title: '17 கூகுள் மதிப்புரைகளில் 5.0/5 மதிப்பீடு',
      ratingScore: '5.0 / 5',
      reviewCountSuffix: 'கூகுள் மதிப்புரைகள்',
      verifiedNote: 'சரிபார்க்கப்பட்ட கூகுள் மதிப்புரைகளின் முக்கிய கருத்துகள் — போலியான பெயர்கள் சேர்க்கப்படவில்லை.',
      themesTitle: 'விருந்தினர்கள் பாராட்டிய முக்கிய அம்சங்கள்',
      themes: [
        { title: 'சுத்தமான & வசதியான அறைகள்', detail: 'தூய்மையான அறைகள் மற்றும் வசதியான படுக்கைகள் தொடர்ந்து பாராட்டப்படுகின்றன.' },
        { title: 'நட்பான & உதவும் ஊழியர்கள்', detail: 'இனிமையான வரவேற்பு மற்றும் பயனுள்ள உள்ளூர் வழிகாட்டுதல்.' },
        { title: 'சிறந்த விருந்தோம்பல்', detail: 'தங்கும் காலம் முழுவதும் தனிப்பட்ட அன்பான கவனிப்பு.' },
        { title: 'அமைதியான இல்ல சூழல்', detail: 'குடும்பத்துடன் நிம்மதியாகத் தங்க ஏற்ற அமைதியான பகுதி.' },
        { title: 'பணத்திற்கு ஏற்ற மதிப்பு', detail: 'சிறந்த வசதி மற்றும் நியாயமான நேரடி முன்பதிவு.' },
      ],
      viewGoogleReviews: 'கூகுள் மதிப்புரைகளைப் பார்க்க',
    },
    guide: {
      eyebrow: 'புதுச்சேரி சுற்றுலா வழிகாட்டி',
      title: 'அருகிலுள்ள புகழ்பெற்ற இடங்கள்',
      subtitle: 'முத்தியால்பேட்டையிலிருந்து புதுச்சேரியின் கடற்கரைகள், பாரம்பரிய வீதிகள் மற்றும் ஆன்மீக இடங்களைக் காணுங்கள்.',
      noDistanceNote: 'நேரடி வழி மற்றும் பயண நேரத்திற்கு கீழே உள்ள கூகுள் வரைபடத்தைப் பயன்படுத்தவும்.',
      exploreBtn: 'வரைபடத்தில் காண்க',
      askConciergeBtn: 'வழிகாட்டியிடம் கேளுங்கள்',
    },
    offers: {
      eyebrow: 'சிறப்பு தொகுப்புகள்',
      title: 'உங்களுக்கான தங்கும் தொகுப்புகள்',
      subtitle: 'வார இறுதி பயணிகள், தம்பதியர், குடும்பங்கள் மற்றும் நீண்ட நாட்களுக்கான நெகிழ்வான தொகுப்புகள்.',
      editableNote: 'திருத்தக்கூடிய மாதிரி தொகுப்புகள் — உரிமையாளர் விலைகள் மற்றும் விவரங்களை மாற்றலாம்.',
      includedLabel: 'தொகுப்பு வசதிகள்',
      bookPackageBtn: 'இந்த தொகுப்பை முன்பதிவு செய்க',
    },
    dashboard: {
      eyebrow: 'டிஜிட்டல் விருந்தினர் அனுபவம்',
      title: 'விருந்தினர் டாஷ்போர்டு முன்னோட்டம்',
      subtitle: 'PVR ஹோம் ஸ்டே விருந்தினர்களுக்கான டிஜிட்டல் உதவிப் பக்கத்தின் மாதிரி காட்சி.',
      demoNotice: 'மாதிரி முன்னோட்டம்: இது விளக்கத்திற்கான மாதிரி தகவல் மட்டுமே.',
      statusCardTitle: 'விசாரணை நிலை (மாதிரி)',
      statusValue: 'WhatsApp மூலம் நேரடி உறுதிப்படுத்தலுக்கு தயார்',
      checkInInfo: 'வருகை ஒருங்கிணைப்பு · 42, மித்யா, சுவாமி முதலியார் தெரு',
      checkOutInfo: 'எளிய புறப்பாடு மற்றும் உள்ளூர் பயண உதவி',
      contactCardTitle: 'விரைவு தொடர்பு',
      attractionsCardTitle: 'செல்ல வேண்டிய இடங்கள்',
      assistanceTitle: 'விருந்தினர் உதவி கோரிக்கை (மாதிரி)',
      assistanceOptions: [
        'முன்கூட்டிய / தாமத வருகை அனுமதி',
        'உள்ளூர் வாகன வாடகை தகவல்',
        'கூடுதல் அறை பராமரிப்பு',
        'புதுச்சேரி உணவக பரிந்துரைகள்',
      ],
      sendAssistanceBtn: 'WhatsApp வழியாக அனுப்பு',
      assistanceSentMsg: 'மாதிரி கோரிக்கை தயார்! இதை WhatsApp மூலம் நேரடியாக அனுப்பலாம்.',
    },
    contact: {
      eyebrow: 'இருப்பிடம் & தொடர்பு',
      title: 'முத்தியால்பேட்டை, புதுச்சேரியில் எங்களை அணுகுங்கள்',
      subtitle: 'அறை முன்பதிவு மற்றும் வழிகாட்டுதலுக்கு தொலைபேசி அல்லது WhatsApp மூலம் நேரடியாக தொடர்பு கொள்ளுங்கள்.',
      addressLabel: 'முகவரி',
      phoneLabel: 'தொலைபேசி & WhatsApp',
      plusCodeLabel: 'கூகுள் மேப்ஸ் பிளஸ் குறியீடு',
      callNow: 'அழைக்க +91 99943 14014',
      whatsappChat: 'WhatsApp உரையாடல்',
      getDirections: 'வழிகாட்டுதல் பெறுக',
      formTitle: 'நேரடி செய்தி அனுப்புக',
      nameLabel: 'உங்கள் பெயர்',
      phoneOrEmailLabel: 'தொலைபேசி எண் அல்லது மின்னஞ்சல்',
      messageLabel: 'செய்தி அல்லது பயண தேதிகள்',
      submitBtn: 'விசாரணையை அனுப்பு',
      sendViaWhatsapp: 'WhatsApp-ல் திறக்க',
      validationError: 'தயவுசெய்து உங்கள் பெயர், தொடர்பு எண்/மின்னஞ்சல் மற்றும் செய்தியை உள்ளிடவும்.',
      successMessage: 'நன்றி! உங்கள் தகவல் சேமிக்கப்பட்டது; WhatsApp மூலமாகவும் அனுப்பலாம்.',
      mapFallbackNote: 'கூகுள் மேப்ஸ் மூலம் புதுச்சேரி நேரடி வரைபடம்.',
    },
    concierge: {
      title: 'புதுச்சேரி வழிகாட்டி',
      subtitle: 'உள்ளூர் பயண உதவியாளர்',
      demoTag: 'உள்ளூர் வழிகாட்டி மாதிரி',
      placeholder: 'கடற்கரைகள், வைட் டவுன், உணவகங்கள் பற்றி கேளுங்கள்...',
      send: 'கேள்',
      greeting: 'வணக்கம்! PVR ஹோம் ஸ்டே உள்ளூர் வழிகாட்டிக்கு வரவேற்கிறோம். புதுச்சேரி கடற்கரைகள், சுற்றுலா இடங்கள் அல்லது உணவகங்களைப் பற்றி கேளுங்கள்.',
      suggestedLabel: 'பரிந்துரைக்கப்பட்ட தலைப்புகள்',
    },
    footer: {
      tagline: 'முத்தியால்பேட்டை, புதுச்சேரியில் அமைதியான, சுத்தமான மற்றும் அன்பான விருந்தோம்பல் தங்குமிடம்.',
      quickLinks: 'விரைவு இணைப்புகள்',
      contactTitle: 'நேரடி தொடர்பு',
      ownerStudioBtn: 'உரிமையாளர் ஸ்டுடியோ (தரவு திருத்தம்)',
      rightsReserved: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      backToTop: 'மேலே செல்',
    },
    ownerStudio: {
      title: 'உரிமையாளர் ஸ்டுடியோ — தரவு திருத்தம்',
      subtitle: 'அறைகள், கட்டணங்கள், வசதிகள் மற்றும் 360° படங்களை நேரடியாக மாற்றவும்.',
      tabs: {
        business: 'வணிக விவரம்',
        rooms: 'அறைகள்',
        packages: 'தொகுப்புகள்',
        virtual360: '360° & படங்கள்',
      },
      saveNote: 'மாற்றங்கள் உடனடியாக இணையதளத்தில் சேமிக்கப்படும்.',
      resetDefaults: 'மாதிரி தரவை மீட்டமை',
      close: 'முடிந்தது',
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      rooms: 'Chambres',
      amenities: 'Services',
      gallery: 'Galerie',
      experiences: 'Expériences',
      offers: 'Offres',
      reviews: 'Avis',
      location: 'Localisation',
      contact: 'Contact',
      bookNow: 'Réserver',
    },
    hero: {
      kicker: 'Muthialpet · Pondichéry · Note 5.0/5 (17 Avis Google)',
      heading: 'Votre Séjour Paisible au Cœur de Pondichéry',
      subtitle: 'Découvrez le confort, la chaleur humaine et des moments mémorables chez PVR Home Stay.',
      primaryCta: 'Réserver Votre Séjour',
      secondaryCta: 'Découvrir les Chambres',
      ratingLabel: 'Note Google 5.0 / 5',
      scrollLabel: 'Faites défiler pour découvrir',
    },
    booking: {
      eyebrow: 'Demande de Réservation Directe',
      title: 'Planifiez Votre Séjour Directement via WhatsApp',
      subtitle: 'Choisissez vos dates et le nombre de voyageurs pour envoyer une demande claire directement à votre hôte, sans commission.',
      checkIn: 'Date d’arrivée',
      checkOut: 'Date de départ',
      adults: 'Adultes',
      children: 'Enfants',
      roomsCount: 'Chambres',
      selectedRoom: 'Chambre souhaitée (Exemple)',
      anyRoom: 'Toute chambre disponible',
      enquirySummary: 'Résumé de la demande',
      nightsLabel: 'Nuit(s)',
      guestsLabel: 'Voyageurs',
      whatsappCta: 'Envoyer sur WhatsApp',
      validationPastCheckIn: 'La date d’arrivée ne peut pas être dans le passé.',
      validationCheckOutOrder: 'La date de départ doit être postérieure à l’arrivée.',
      validationMissingDates: 'Veuillez sélectionner des dates d’arrivée et de départ valides.',
      availabilityDisclaimer: 'Demande directe uniquement : la disponibilité et le tarif final sont confirmés personnellement par PVR Home Stay.',
      messagePreviewLabel: 'Aperçu du message WhatsApp généré',
    },
    rooms: {
      eyebrow: 'Nos Chambres',
      title: 'Chambres Calmes, Propres & Accueillantes',
      subtitle: 'Explorez nos configurations d’exemple modifiables illustrant l’hospitalité chaleureuse de PVR Home Stay.',
      sampleNotice: 'Données d’exemple modifiables — modifiez noms, capacités ou tarifs depuis le Studio Propriétaire.',
      editInStudio: 'Modifier les Chambres',
      guestsUpTo: 'Jusqu’à',
      adultsShort: 'Adultes',
      childrenShort: 'Enfants',
      sizeUnit: 'pi²',
      viewDetails: 'Voir Détails',
      bookNow: 'Réserver',
      compareAdd: 'Comparer',
      compareAdded: 'Ajouté au comparatif',
      highlightsLabel: 'Points forts',
      facilitiesLabel: 'Équipements inclus',
    },
    comparison: {
      eyebrow: 'Comparateur de Chambres',
      title: 'Comparer les Chambres Côte à Côte',
      subtitle: 'Sélectionnez plusieurs chambres pour comparer capacités, surfaces et équipements.',
      selectPrompt: 'Sélectionnez les chambres à comparer :',
      highlightDiffs: 'Mettre en évidence les différences',
      clearAll: 'Réinitialiser',
      attributeCol: 'Critère',
      capacityRow: 'Capacité',
      sizeRow: 'Surface (Exemple)',
      rateRow: 'Tarif / nuit (Exemple)',
      highlightsRow: 'Points forts',
      facilitiesRow: 'Équipements',
      actionRow: 'Demande Directe',
      enquireWhatsapp: 'Demander sur WhatsApp',
      differentTag: 'Diffère',
    },
    amenities: {
      eyebrow: 'Équipements Confirmés',
      title: 'L’Essentiel Pensé pour Votre Confort',
      subtitle: 'Chaque équipement ci-dessous correspond aux prestations confirmées par PVR Home Stay.',
      confirmedNote: 'Prestations confirmées · Modifiables par le propriétaire',
      pillarsTitle: 'Ce Que Nos Hôtes Apprécient',
      pillars: [
        { title: 'Propreté', desc: 'Chambres impeccablement entretenues et linge frais avant chaque arrivée.' },
        { title: 'Confort', desc: 'Climatisation, ventilateurs et literie reposante pour des nuits paisibles.' },
        { title: 'Atmosphère Paisible', desc: 'Situé dans une rue résidentielle calme de Muthialpet.' },
        { title: 'Accueil Chaleureux', desc: 'Des hôtes attentifs disponibles à tout moment.' },
        { title: 'Excellent Rapport Qualité-Prix', desc: 'Réservation directe transparente sans frais d’intermédiaires.' },
      ],
    },
    gallery: {
      eyebrow: 'Galerie Photo',
      title: 'À l’Intérieur de PVR Home Stay',
      subtitle: 'Parcourez nos chambres, intérieurs, extérieurs et équipements en plein écran.',
      categories: {
        all: 'Toutes les Photos',
        rooms: 'Chambres',
        interior: 'Intérieur',
        exterior: 'Extérieur',
        facilities: 'Services',
      },
      openLightbox: 'Voir en Plein Écran',
      closeLightbox: 'Fermer',
    },
    virtualExp: {
      eyebrow: 'Expérience Virtuelle',
      title: 'Explorez les Espaces Avant Votre Arrivée',
      subtitle: 'Passez de l’extérieur aux chambres en plein écran — avec prise en charge de véritables panoramas 360° fournis par le propriétaire.',
      tabs: {
        exterior: 'Extérieur',
        interior: 'Intérieur',
        rooms: 'Chambres',
      },
      fullScreen: 'Plein Écran',
      exitFullScreen: 'Quitter le Plein Écran',
      staticNotice: 'Aperçu photo statique affiché. La vue panoramique 360° s’active automatiquement dès que le propriétaire charge une image 360° réelle.',
      active360Notice: 'Vue 360° Active — Glissez horizontalement pour explorer la pièce.',
      upload360Btn: 'Charger une photo 360° dans le Studio',
      panHint: 'Glissez à gauche ou à droite pour explorer à 360°',
    },
    about: {
      eyebrow: 'À Propos de PVR Home Stay',
      heading: 'Sentez-vous Comme Chez Vous, Même Loin de Chez Vous.',
      p1: 'Niché dans la rue Swamy Mudaliar à Muthialpet, PVR Home Stay accueille familles, couples et voyageurs solitaires au calme à Pondichéry.',
      p2: 'Nous privilégions la propreté soignée, l’attention humaine et une atmosphère sereine après vos promenades côtières et culturelles.',
      highlights: [
        'Hébergement confortable et aéré',
        'Quartier résidentiel paisible',
        'Équipe accueillante et serviable',
        'Chambres propres et bien tenues',
        'Emplacement pratique à Muthialpet',
      ],
      cta: 'Contacter l’Hôte sur WhatsApp',
    },
    reviews: {
      eyebrow: 'Avis des Voyageurs',
      title: 'Note de 5.0/5 sur 17 Avis Google',
      ratingScore: '5.0 / 5',
      reviewCountSuffix: 'Avis Google',
      verifiedNote: 'Synthèse des thèmes récurrents issus de nos avis Google — aucun faux nom ni témoignage inventé.',
      themesTitle: 'Points Régulièrement Salués par Nos Hôtes',
      themes: [
        { title: 'Chambres Propres & Confortables', detail: 'Chambres soignées, literie agréable et entretien irréprochable.' },
        { title: 'Accueil Chaleureux & Serviable', detail: 'Communication fluide et assistance attentive tout au long du séjour.' },
        { title: 'Excellente Hospitalité', detail: 'Sens sincère de l’accueil permettant à chacun de se sentir bienvenu.' },
        { title: 'Atmosphère Paisible & Familiale', detail: 'Cadre calme propice au repos après les visites à Pondichéry.' },
        { title: 'Bon Rapport Qualité-Prix', detail: 'Confort fiable et transparence de la réservation directe.' },
      ],
      viewGoogleReviews: 'Voir les Avis Google',
    },
    guide: {
      eyebrow: 'Guide Touristique de Pondichéry',
      title: 'Sites Côtiers & Patrimoniaux à Découvrir',
      subtitle: 'Depuis Muthialpet, explorez les plages, les ruelles coloniales et les lieux spirituels emblématiques.',
      noDistanceNote: 'Consultez la carte Google Maps ci-dessous pour les itinéraires en temps réel.',
      exploreBtn: 'Voir sur la Carte',
      askConciergeBtn: 'Conseil Concierge',
    },
    offers: {
      eyebrow: 'Offres & Séjours',
      title: 'Forfaits de Séjour Sur Mesure',
      subtitle: 'Formules modulables pour week-ends, couples, familles et séjours prolongés à Pondichéry.',
      editableNote: 'Forfaits d’exemple modifiables — tarifs et inclusions ajustables par le propriétaire.',
      includedLabel: 'Inclus dans le forfait',
      bookPackageBtn: 'Réserver ce Forfait',
    },
    dashboard: {
      eyebrow: 'Portail Voyageur Numérique',
      title: 'Aperçu de l’Espace Hôte',
      subtitle: 'Démonstration de l’interface digitale mise à disposition des voyageurs de PVR Home Stay.',
      demoNotice: 'Aperçu de démonstration : données d’exemple affichées à titre illustratif uniquement.',
      statusCardTitle: 'Statut de Demande (Exemple)',
      statusValue: 'Prêt pour confirmation directe sur WhatsApp',
      checkInInfo: 'Coordination d’arrivée · 42, Mithiya, Swamy Mudaliar Street',
      checkOutInfo: 'Départ serein & aide aux déplacements locaux',
      contactCardTitle: 'Contact Direct Maison',
      attractionsCardTitle: 'Lieux à Découvrir',
      assistanceTitle: 'Demande d’Assistance (Démo)',
      assistanceOptions: [
        'Arrivée anticipée / Départ tardif',
        'Conseils location scooter / auto',
        'Renouvellement linge / Ménage',
        'Adresses gastronomiques locales',
      ],
      sendAssistanceBtn: 'Envoyer via WhatsApp',
      assistanceSentMsg: 'Demande de démonstration préparée pour WhatsApp.',
    },
    contact: {
      eyebrow: 'Localisation & Contact',
      title: 'Nous Trouver à Muthialpet, Pondichéry',
      subtitle: 'Contactez-nous par téléphone ou WhatsApp pour toute demande de séjour ou d’itinéraire.',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone & WhatsApp',
      plusCodeLabel: 'Code Plus Google Maps',
      callNow: 'Appeler +91 99943 14014',
      whatsappChat: 'Discuter sur WhatsApp',
      getDirections: 'Itinéraire',
      formTitle: 'Envoyer un Message Direct',
      nameLabel: 'Votre Nom',
      phoneOrEmailLabel: 'Téléphone ou E-mail',
      messageLabel: 'Votre Message ou Dates',
      submitBtn: 'Envoyer la Demande',
      sendViaWhatsapp: 'Ouvrir dans WhatsApp',
      validationError: 'Veuillez renseigner votre nom, téléphone/e-mail et message.',
      successMessage: 'Merci ! Votre message est prêt et peut être envoyé directement sur WhatsApp.',
      mapFallbackNote: 'Carte interactive propulsée par Google Maps Platform.',
    },
    concierge: {
      title: 'Concierge Pondichéry',
      subtitle: 'Guide Local & Séjour',
      demoTag: 'Démo Guide Local Prédéfini',
      placeholder: 'Plages, White Town, restaurants, shopping...',
      send: 'Demander',
      greeting: 'Vanakkam & Bonjour ! Je suis le guide local de PVR Home Stay. Sélectionnez un thème ou posez une question sur Pondichéry.',
      suggestedLabel: 'Thèmes Suggérés',
    },
    footer: {
      tagline: 'Une maison d’hôtes calme, propre et chaleureuse à Muthialpet, Pondichéry.',
      quickLinks: 'Navigation',
      contactTitle: 'Contact Direct',
      ownerStudioBtn: 'Studio Propriétaire (Modifier)',
      rightsReserved: 'Tous droits réservés.',
      backToTop: 'Haut de page',
    },
    ownerStudio: {
      title: 'Studio Propriétaire — Modifier les Données',
      subtitle: 'Personnalisez chambres, tarifs, équipements, forfaits ou photos 360° pour vos présentations.',
      tabs: {
        business: 'Établissement',
        rooms: 'Chambres',
        packages: 'Forfaits',
        virtual360: '360° & Galerie',
      },
      saveNote: 'Les modifications sont appliquées instantanément.',
      resetDefaults: 'Réinitialiser',
      close: 'Terminer',
    },
  },
};
