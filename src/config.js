/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION
 * ============================================================================
 * Edit ONLY this file to customize names, dates, venue, family details,
 * WhatsApp RSVP number, and wedding events. No component edits required.
 */

export const weddingConfig = {
  // Couple Names
  groomName: 'Meet',
  brideName: 'Happy',

  // Primary Wedding Date & Time (ISO 8601 format with timezone offset)
  // Example: '2027-02-09T11:00:00+05:30' (IST)
  weddingDate: '2027-02-09T11:00:00+05:30',
  eventTime: '11:00 AM Onwards',

  // Main Venue Details
  venueName: 'Davad, Gujarat 383225',
  venueAddress: 'Davad, Gujarat 383225',
  mapsLink: 'https://maps.app.goo.gl/ZoikjPFbSh2fCZJr5',
  latitude: 23.725,
  longitude: 72.8541,

  // Host Family Names
  familyNamesGroom: 'Rakshaben Hareshkumar Patel',
  familyNamesBride: 'Hinaben Chandrakant Patel',

  // WhatsApp RSVP Number (country code + number, NO "+" or spaces)
  // Example: '919876543210' for +91 98765 43210
  whatsappNumber: '919876543210',

  // Couple Photo & Tagline (shown in "The Couple" section)
  couplePhoto: '/images/couple-photo.jpg',
  coupleTagline:
    'Two souls, one sacred journey — bound by love, laughter, and blessings.',

  // Event Scene Images (swap with your own .jpg/.png photos in public/images/)
  eventImages: {
    ganesha: '/images/ganesha-art.jpg',
    mehendi: '/images/mehendi.svg',
    haldi: '/images/haldi-ceremony.png',
    sangeet: '/images/sangeet-ceremony.png',
    baraat: '/images/baraat.svg',
    vivah: '/images/vivah.svg',
  },

  // 3D Models & Fallback Images (swap paths here without editing components)
  models: {
    ganesha: {
      glb: '/models/ganesha.glb',
      poster: '/images/ganesha.png',
      fallback: '/images/ganesha.png',
      alt: '3D golden idol of Lord Ganesha',
    },
    couple: {
      glb: '/models/couple.glb',
      groomGlb: '/models/groom.glb',
      brideGlb: '/models/bride.glb',
      useSplitModels: true, // Uses groom.glb & bride.glb side-by-side, falls back to couple.glb
      poster: '/images/couple.png',
      fallback: '/images/couple.png',
      alt: '3D Indian wedding couple Meet and Happy in traditional attire',
    },
    horse: '/models/horse.glb',
    dholPlayer: '/models/dhol-player.glb',
    dancers: '/models/dancers.glb',
    priest: '/models/priest.glb',
    mehendiArtist: '/models/mehendi-artist.glb',
    baraati: '/models/baraati.glb',
  },

  // Marketing / Agency Branding (shown as a sleek top bar & footer CTA)
  marketing: {
    enabled: true,
    brandName: 'Dhrumil Patel',
    tagline: 'Want a luxury 3D wedding invitation like this?',
    whatsappNumber: '919512721508', // Your business WhatsApp (country code + number, no +)
    prefillMessage:
      'Hi Dhrumil Patel! I saw the Meet & Happy royal wedding invitation and want to get a custom digital invitation made.',
  },

  // Wedding Events Timeline
  events: [
    {
      name: 'Haldi',
      date: '08 February 2027, Monday',
      time: '2:00 PM Onwards',
      venue: 'Davad, Gujarat 383225',
    },
    {
      name: 'Sangeet',
      date: '08 February 2027, Monday',
      time: '7:00 PM Onwards',
      venue: 'Davad, Gujarat 383225',
    },
    {
      name: 'Baarat',
      date: '09 February 2027, Tuesday',
      time: '9:00 AM',
      venue: 'From Davad to Aroda',
    },
    {
      name: 'Shaadi',
      date: '09 February 2027, Tuesday',
      time: '11:00 AM Onwards',
      venue: 'Aroda, Gujarat 383110',
    },
    {
      name: 'Reception',
      date: '10 February 2027, Wednesday',
      time: '6:00 PM Onwards',
      venue: 'Davad, Gujarat 383225',
    },
  ],
};
