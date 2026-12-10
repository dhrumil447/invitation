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
  // Example: '2027-02-09T19:00:00+05:30' (IST)
  weddingDate: '2027-02-09T19:00:00+05:30',
  eventTime: '7:00 PM Onwards',

  // Main Venue Details
  venueName: '<VENUE NAME, edit me>',
  venueAddress: 'Davad, Gujarat 383225',
  mapsLink: 'https://maps.app.goo.gl/ZoikjPFbSh2fCZJr5',
  latitude: 23.725,
  longitude: 72.8541,

  // Host Family Names
  familyNamesGroom: 'Smt. Sunita Devi & Shri Rajeshbhai Patel',
  familyNamesBride: 'Smt. Meena Devi & Shri Sureshbhai Patel',

  // WhatsApp RSVP Number (country code + number, NO "+" or spaces)
  // Example: '919876543210' for +91 98765 43210
  whatsappNumber: '919876543210',

  // Couple Photo & Tagline (shown in "The Couple" section)
  couplePhoto: '/images/couple-photo.jpg',
  coupleTagline:
    'Two souls, one sacred journey — bound by love, laughter, and blessings.',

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
      useSplitModels: false, // Set true to render groom.glb & bride.glb side-by-side
      poster: '/images/couple.png',
      fallback: '/images/couple.png',
      alt: '3D Indian wedding couple Meet and Happy in traditional attire',
    },
  },

  // Wedding Events Timeline
  events: [
    {
      name: 'Mehendi & Welcome Hi-Tea',
      date: '08 February 2027',
      time: '11:00 AM – 3:00 PM',
      venue: 'Champa Bagh Lawns, The Royal Rajwada Palace',
    },
    {
      name: 'Sangeet & Royal Gala',
      date: '08 February 2027',
      time: '7:30 PM Onwards',
      venue: 'Darbar Courtyard, The Royal Rajwada Palace',
    },
    {
      name: 'Haldi Ceremony',
      date: '09 February 2027',
      time: '9:30 AM – 12:00 PM',
      venue: 'Poolside Pavilion, The Royal Rajwada Palace',
    },
    {
      name: 'Baraat & Shubh Vivah',
      date: '09 February 2027',
      time: '7:00 PM Onwards',
      venue: 'Grand Mandap, The Royal Rajwada Palace',
    },
  ],
};
