import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_PROPERTY_DATA } from '../data/defaultPropertyData';
import { TRANSLATIONS } from '../data/translations';
import { BookingDraft, Language, PropertyData, RoomItem } from '../types/property';

const STORAGE_KEY = 'pvr_homestay_editable_data_v1';
const LANG_STORAGE_KEY = 'pvr_homestay_language_v1';

interface PropertyContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (typeof TRANSLATIONS)['en'];
  propertyData: PropertyData;
  updatePropertyData: (updater: (prev: PropertyData) => PropertyData) => void;
  resetPropertyData: () => void;
  bookingDraft: BookingDraft;
  setBookingDraft: React.Dispatch<React.SetStateAction<BookingDraft>>;
  selectedRoomForModal: RoomItem | null;
  setSelectedRoomForModal: (room: RoomItem | null) => void;
  compareIds: string[];
  toggleCompareId: (id: string) => void;
  clearCompareIds: () => void;
  ownerStudioOpen: boolean;
  setOwnerStudioOpen: (open: boolean) => void;
  conciergeOpen: boolean;
  setConciergeOpen: (open: boolean) => void;
  conciergePrompt: string | null;
  askConciergeTopic: (topic: string) => void;
  clearConciergePrompt: () => void;
  focusedMapQuery: string | null;
  setFocusedMapQuery: (query: string | null) => void;
  quotaExceeded: boolean;
}

const PropertyContext = createContext<PropertyContextValue | null>(null);

function getDefaultDates() {
  const today = new Date();
  const checkIn = new Date(today);
  checkIn.setDate(today.getDate() + 3);
  const checkOut = new Date(today);
  checkOut.setDate(today.getDate() + 5);

  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { checkIn: fmt(checkIn), checkOut: fmt(checkOut) };
}

export function PropertyProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ta' || saved === 'fr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [propertyData, setPropertyData] = useState<PropertyData>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PropertyData;
        if (parsed && parsed.info && Array.isArray(parsed.rooms)) {
          return parsed;
        }
      }
    } catch {
      // ignore parse errors
    }
    return DEFAULT_PROPERTY_DATA;
  });

  const defaultDates = getDefaultDates();
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    checkIn: defaultDates.checkIn,
    checkOut: defaultDates.checkOut,
    adults: 2,
    children: 0,
    roomsCount: 1,
    selectedRoomName: 'Any Available Room',
  });

  const [selectedRoomForModal, setSelectedRoomForModal] = useState<RoomItem | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    DEFAULT_PROPERTY_DATA.rooms.slice(0, 2).map((r) => r.id)
  );
  const [ownerStudioOpen, setOwnerStudioOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [conciergePrompt, setConciergePrompt] = useState<string | null>(null);
  const [focusedMapQuery, setFocusedMapQuery] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const updatePropertyData = (updater: (prev: PropertyData) => PropertyData) => {
    setPropertyData((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota limits
      }
      return next;
    });
  };

  const resetPropertyData = () => {
    setPropertyData(DEFAULT_PROPERTY_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const toggleCompareId = (id: string) => {
    setCompareIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const clearCompareIds = () => setCompareIds([]);

  const askConciergeTopic = (topic: string) => {
    setConciergePrompt(topic);
    setConciergeOpen(true);
  };

  const clearConciergePrompt = () => setConciergePrompt(null);

  return (
    <PropertyContext.Provider
      value={{
        language,
        setLanguage,
        t: TRANSLATIONS[language],
        propertyData,
        updatePropertyData,
        resetPropertyData,
        bookingDraft,
        setBookingDraft,
        selectedRoomForModal,
        setSelectedRoomForModal,
        compareIds,
        toggleCompareId,
        clearCompareIds,
        ownerStudioOpen,
        setOwnerStudioOpen,
        conciergeOpen,
        setConciergeOpen,
        conciergePrompt,
        askConciergeTopic,
        clearConciergePrompt,
        focusedMapQuery,
        setFocusedMapQuery,
        quotaExceeded,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperty() {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error('useProperty must be used within PropertyProvider');
  }
  return ctx;
}
