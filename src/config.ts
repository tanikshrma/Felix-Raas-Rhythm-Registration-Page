// Application Configuration and Constants
export const EVENT_DETAILS = {
  presenter: 'FELIX PLAZA',
  presenterLogoUrl: 'https://vibe.filesafe.space/1780064384932062472/attachments/afbbde8a-a7d5-4d7b-ae5f-d63032c5f5bd.png',
  eventLogoUrl: '/assets/ChatGPT Image Aug 25, 2026, 05_55_59 PM.png',
  title: 'RAAS RHYTHM',
  subtitle: 'Bhajan Jamming',
  tagline: 'Where every note feels divine.',
  band: 'Team Rahasya',
  dateDisplay: '05 September 2026',
  dateIso: '2026-09-05T18:30:00+05:30',
  locationDisplay: 'Sector 82A, Gurugram',
  venue: 'Felix Plaza, Sector 82A, Gurugram, Haryana',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Felix+Plaza+Sector+82A+Gurugram',
  embedMapUrl: 'https://maps.google.com/maps?q=Felix+Plaza+Sector+82A+Gurugram&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const ARTWORK_OPTIONS = [
  {
    id: 'rahasya-band',
    name: 'Raas Rhythm Team Rahasya Band',
    src: '/assets/raas-rhythm-team-2.png',
    alt: 'Team Rahasya - Featured Band for Raas Rhythm',
  }
];

export const EXPERIENCE_POINTS = [
  {
    number: '01',
    title: 'Bhajan Jamming',
    desc: 'Soulful chords, uplifting rhythm, and spontaneous musical energy.',
  },
  {
    number: '02',
    title: 'Live Music',
    desc: 'Featuring Team Rahasya bringing traditional melodies with live energy.',
  },
  {
    number: '03',
    title: 'Music & Bhakti',
    desc: 'An evening of collective singing, spiritual resonance, and calm.',
  },
  {
    number: '04',
    title: 'A Celebration Together',
    desc: 'Gather with fellow music lovers in the heart of Gurugram.',
  },
];

export const REGISTRATION_API_URL = '';

export function getGoogleCalendarUrl(): string {
  const title = encodeURIComponent('Raas Rhythm: Bhajan Jamming feat. Team Rahasya');
  const details = encodeURIComponent(
    'Raas Rhythm - An evening of Bhajan Jamming & Live Devotional Music featuring Team Rahasya at Felix Plaza, Sector 82A, Gurugram.'
  );
  const location = encodeURIComponent('Felix Plaza, Sector 82A, Gurugram');
  const dates = '20260905T130000Z/20260905T163000Z'; // 6:30 PM IST (UTC+5:30)

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}
