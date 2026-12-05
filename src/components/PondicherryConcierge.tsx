import { Compass, Send, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useProperty } from '../context/PropertyContext';
import { Language } from '../types/property';

interface ChatMessage {
  id: string;
  sender: 'guide' | 'guest';
  text: string;
}

interface ConciergeTopic {
  key: string;
  label: Record<Language, string>;
  keywords: string[];
  reply: Record<Language, string>;
}

const CONCIERGE_TOPICS: ConciergeTopic[] = [
  {
    key: 'beaches',
    label: {
      en: 'Nearby Beaches',
      ta: 'அருகிலுள்ள கடற்கரைகள்',
      fr: 'Plages à proximité',
    },
    keywords: ['beach', 'promenade', 'rock', 'serenity', 'paradise', 'sea', 'coast', 'கடற்கரை', 'plage'],
    reply: {
      en: 'Pondicherry offers distinct coastal moods: Promenade Beach & Rock Beach for lively sunrise/evening walks along Goubert Avenue, Serenity Beach north of Muthialpet for quiet golden sands, and Paradise Beach at Chunnambar reached via backwater boat.',
      ta: 'புதுச்சேரியில் புரோமனேட் மற்றும் ராக் கடற்கரை காலை/மாலை நடைப்பயணத்திற்கு சிறந்தது. முத்தியால்பேட்டைக்கு வடக்கே அமைதியான செரினிட்டி கடற்கரையும், படகு சவாரியில் செல்லும் பாரடைஸ் கடற்கரையும் உள்ளன.',
      fr: 'Pondichéry offre plusieurs ambiances côtières : Promenade Beach et Rock Beach pour les promenades au lever du soleil, Serenity Beach au nord de Muthialpet pour le calme, et Paradise Beach accessible en bateau depuis Chunnambar.',
    },
  },
  {
    key: 'attractions',
    label: {
      en: 'Tourist Attractions',
      ta: 'சுற்றுலா இடங்கள்',
      fr: 'Sites touristiques',
    },
    keywords: ['white town', 'ashram', 'aurobindo', 'french', 'quarter', 'sightseeing', 'attraction', 'ஆசிரமம்', 'வைட் டவுன்'],
    reply: {
      en: 'Key cultural sights include White Town and the French Quarter with colonial yellow architecture, Sri Aurobindo Ashram for quiet meditation, Pondicherry Museum, and Botanical Gardens.',
      ta: 'வைட் டவுன் மற்றும் பிரெஞ்சு காலனி வீதிகள், ஸ்ரீ அரவிந்தர் ஆசிரமம், புதுச்சேரி அருங்காட்சியகம் மற்றும் தாவரவியல் பூங்கா ஆகியவை முக்கிய சுற்றுலா இடங்கள் ஆகும்.',
      fr: 'À ne pas manquer : White Town et le Quartier Français avec leurs façades coloniales, l’Ashram de Sri Aurobindo pour la méditation, le musée de Pondichéry et le Jardin Botanique.',
    },
  },
  {
    key: 'restaurants',
    label: {
      en: 'Restaurants & Cafés',
      ta: 'உணவகங்கள் & கஃபேக்கள்',
      fr: 'Restaurants & Cafés',
    },
    keywords: ['food', 'eat', 'restaurant', 'cafe', 'coffee', 'dining', 'breakfast', 'dinner', 'உணவகம்', 'café'],
    reply: {
      en: 'You can enjoy South Indian tiffin and filter coffee around Muthialpet and Mission Street, or visit White Town’s Franco-Tamil bistros, rooftop cafés, and artisanal bakeries for wood-fired breads and coastal seafood.',
      ta: 'முத்தியால்பேட்டை மற்றும் மிஷன் தெருவில் சுவையான தென்னிந்திய உணவுகளும், வைட் டவுனில் பிரெஞ்சு-தமிழ் உணவகங்கள் மற்றும் பேக்கரிகளும் கிடைக்கின்றன.',
      fr: 'Savourez des spécialités sud-indiennes et du café filtre autour de Muthialpet et Mission Street, ou profitez des bistrots franco-tamouls et boulangeries artisanales de White Town.',
    },
  },
  {
    key: 'shopping',
    label: {
      en: 'Shopping Locations',
      ta: 'ஷாப்பிங் இடங்கள்',
      fr: 'Shopping local',
    },
    keywords: ['shop', 'shopping', 'market', 'buy', 'craft', 'souvenir', 'பொருட்கள்', 'boutique'],
    reply: {
      en: 'Explore Mission Street and Nehru Street for clothing and local goods, Goubert Market for fresh produce and spices, and White Town boutiques for handmade paper, incense, pottery, and cotton textiles.',
      ta: 'ஆடைகள் மற்றும் உள்ளூர் பொருட்களுக்கு மிஷன் தெரு மற்றும் நேரு தெருவும், கைவினைப் பொருட்கள், வாசனைத் திரவியங்கள் மற்றும் மட்பாண்டங்களுக்கு வைட் டவுன் கடைகளும் சிறந்தவை.',
      fr: 'Parcourez Mission Street et Nehru Street pour le shopping quotidien, Goubert Market pour les épices, et les boutiques de White Town pour le papier artisanal, l’encens et les textiles.',
    },
  },
  {
    key: 'experiences',
    label: {
      en: 'Local Experiences & Travel',
      ta: 'உள்ளூர் அனுபவங்கள் & பயணம்',
      fr: 'Expériences & Conseils',
    },
    keywords: ['experience', 'travel', 'auto', 'bike', 'rent', 'morning', 'plan', 'itinerary', 'பயணம்'],
    reply: {
      en: 'For a relaxed itinerary: start with sunrise at Promenade Beach, visit Sri Aurobindo Ashram in the calm morning hours, explore White Town cafés at midday, and catch sunset along Serenity Beach. Our host at PVR Home Stay (+91 99943 14014) can help guide local transport.',
      ta: 'காலை சூரிய உதயத்தை கடற்கரையில் கண்டு, ஆசிரமத்திற்கு சென்று, மதியம் வைட் டவுன் தெருக்களை சுற்றிப்பார்த்து, மாலையில் செரினிட்டி கடற்கரையில் ஓய்வெடுக்கலாம். பயண உதவிக்கு எங்கள் ஹோஸ்டை (+91 99943 14014) அணுகலாம்.',
      fr: 'Itinéraire conseillé : lever du soleil sur Promenade Beach, visite calme de l’Ashram le matin, ruelles et cafés de White Town, puis fin d’après-midi à Serenity Beach. Notre hôte (+91 99943 14014) vous conseillera volontiers sur place.',
    },
  },
];

export function PondicherryConcierge() {
  const {
    language,
    t,
    conciergeOpen,
    setConciergeOpen,
    conciergePrompt,
    clearConciergePrompt,
  } = useProperty();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { id: 'init', sender: 'guide', text: t.concierge.greeting },
  ]);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  // Sync greeting if messages only has init and language changes
  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'init'
        ? [{ id: 'init', sender: 'guide', text: t.concierge.greeting }]
        : prev
    );
  }, [t.concierge.greeting]);

  const matchTopicReply = (queryText: string): string => {
    const q = queryText.toLowerCase();
    const matched = CONCIERGE_TOPICS.find((topic) =>
      topic.keywords.some((kw) => q.includes(kw))
    );
    if (matched) return matched.reply[language];

    // Fallback curated guide overview
    if (language === 'ta') {
      return 'புதுச்சேரி கடற்கரைகள் (புரோமனேட், ராக், செரினிட்டி, பாரடைஸ்), வைட் டவுன், ஸ்ரீ அரவிந்தர் ஆசிரமம், உணவகங்கள் மற்றும் ஷாப்பிங் இடங்கள் குறித்து கீழே உள்ள தலைப்புகளைத் தேர்ந்தெடுத்து அறிந்து கொள்ளலாம்.';
    }
    if (language === 'fr') {
      return 'Vous pouvez explorer nos suggestions sur les plages (Promenade, Rock, Serenity, Paradise), White Town, l’Ashram de Sri Aurobindo, les cafés et le shopping en cliquant sur un thème ci-dessous.';
    }
    return 'I can share curated local tips on Pondicherry beaches (Promenade, Rock, Serenity, Paradise), White Town & French Quarter, Sri Aurobindo Ashram, local dining, shopping streets, and daily travel ideas. Select any topic below or contact our host at +91 99943 14014.';
  };

  const handleSend = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;
    const reply = matchTopicReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `g-${Date.now()}`, sender: 'guest', text: trimmed },
      { id: `r-${Date.now() + 1}`, sender: 'guide', text: reply },
    ]);
    setInput('');
  };

  useEffect(() => {
    if (conciergePrompt && conciergeOpen) {
      handleSend(conciergePrompt);
      clearConciergePrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conciergePrompt, conciergeOpen]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, conciergeOpen]);

  if (!conciergeOpen) return null;

  return (
    <aside
      aria-label={t.concierge.title}
      className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl shadow-2xl flex flex-col overflow-hidden max-h-[75vh]"
    >
      {/* Header */}
      <div className="bg-[#1E1D1B] text-[#FFFDF9] px-5 py-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#C4A265]/20 border border-[#C4A265]/40 flex items-center justify-center text-[#C4A265] shrink-0">
            <Compass className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-serif text-base font-medium leading-tight">
              {t.concierge.title}
            </h3>
            <p className="text-[11px] text-[#EDE6D8]/80 mt-0.5">
              {t.concierge.subtitle} · {t.concierge.demoTag}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Close concierge"
          onClick={() => setConciergeOpen(false)}
          className="p-1.5 text-[#EDE6D8] hover:text-[#FFFDF9] rounded-md cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF7F2] min-h-[220px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'guest' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                msg.sender === 'guest'
                  ? 'bg-[#1E1D1B] text-[#FFFDF9]'
                  : 'bg-[#FFFDF9] border border-[#DFD5C3] text-[#1E1D1B]'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={listEndRef} />
      </div>

      {/* Suggested Predefined Topics */}
      <div className="px-4 py-2.5 bg-[#FFFDF9] border-t border-[#EDE6D8]">
        <div className="text-[10px] font-medium uppercase tracking-wider text-[#57524A] mb-2">
          {t.concierge.suggestedLabel}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CONCIERGE_TOPICS.map((topic) => (
            <button
              key={topic.key}
              type="button"
              onClick={() => handleSend(topic.label[language])}
              className="px-2.5 py-1 text-[11px] font-medium bg-[#FAF7F2] hover:bg-[#EDE6D8] text-[#1E1D1B] border border-[#DFD5C3] rounded-md transition-colors cursor-pointer"
            >
              {topic.label[language]}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e: React.FormEvent) => {
          e.preventDefault();
          handleSend(input);
        }}
        className="p-3 bg-[#FFFDF9] border-t border-[#DFD5C3] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.concierge.placeholder}
          aria-label={t.concierge.placeholder}
          className="flex-1 h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-xs text-[#1E1D1B] focus:outline-none focus:border-[#C4A265]"
        />
        <button
          type="submit"
          aria-label={t.concierge.send}
          className="h-10 px-3.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] rounded-md inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <Send className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
