export function buildWhatsAppBookingUrl(params: {
  whatsappNumber: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  roomsCount?: number;
  selectedRoom?: string;
  packageName?: string;
  customNote?: string;
}): { url: string; message: string } {
  const {
    whatsappNumber,
    checkIn = 'To be confirmed',
    checkOut = 'To be confirmed',
    adults = 2,
    children = 0,
    roomsCount = 1,
    selectedRoom = 'Any Available Room',
    packageName,
    customNote,
  } = params;

  const lines = [
    'Hello PVR Home Stay!',
    '',
    packageName
      ? `I would like to enquire about the ${packageName}.`
      : 'I would like to enquire about booking.',
    '',
    `Check-in: ${checkIn}`,
    `Check-out: ${checkOut}`,
    `Adults: ${adults}`,
    `Children: ${children}`,
    `Number of Rooms: ${roomsCount}`,
    `Selected Room: ${selectedRoom}`,
  ];

  if (customNote) {
    lines.push('', `Note: ${customNote}`);
  }

  lines.push('', 'Please share the availability and pricing.', '', 'Thank you!');

  const message = lines.join('\n');
  const cleanNumber = whatsappNumber.replace(/\D/g, '') || '919994314014';
  const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  return { url, message };
}

export function buildWhatsAppDirectUrl(whatsappNumber: string, text: string): string {
  const cleanNumber = whatsappNumber.replace(/\D/g, '') || '919994314014';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}
