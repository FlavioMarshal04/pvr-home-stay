export type Language = 'en' | 'ta' | 'fr';

export interface LocalizedText {
  en: string;
  ta: string;
  fr: string;
}

export interface RoomItem {
  id: string;
  slug: string;
  name: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  capacityAdults: number;
  capacityChildren: number;
  roomSizeSqFt: number;
  samplePricePerNight: string;
  facilities: string[];
  highlights: LocalizedText[];
  image: string;
  panorama360Url?: string;
}

export interface FacilityItem {
  id: string;
  iconKey: 'ac' | 'bed' | 'fan' | 'clean' | 'hospitality' | 'wifi' | 'parking' | 'assistance';
  title: LocalizedText;
  description: LocalizedText;
}

export type GalleryCategory = 'all' | 'rooms' | 'interior' | 'exterior' | 'facilities';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
}

export interface VirtualSpaceItem {
  id: string;
  type: 'exterior' | 'interior' | 'rooms';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  previewImage: string;
  panorama360Url: string;
}

export interface PackageOffer {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  includedFacilities: LocalizedText[];
  samplePrice: string;
  image: string;
}

export interface AttractionItem {
  id: string;
  name: LocalizedText;
  area: LocalizedText;
  description: LocalizedText;
  image?: string;
  accentTone: string;
  mapQuery: string;
}

export interface PropertyInfo {
  businessName: string;
  businessType: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  googleRating: string;
  totalReviews: number;
  locationArea: string;
  plusCode: string;
  mapsSearchQuery: string;
}

export interface PropertyData {
  info: PropertyInfo;
  rooms: RoomItem[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  virtualSpaces: VirtualSpaceItem[];
  packages: PackageOffer[];
}

export interface BookingDraft {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  selectedRoomName: string;
}
