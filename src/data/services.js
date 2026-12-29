export const PLATFORMS = [
  { key: 'instagram', label: 'Instagram' },
  { key: 'facebookProfile', label: 'Facebook Profile' },
  { key: 'facebookPage', label: 'Facebook Page' },
  { key: 'youtube', label: 'YouTube' },
];

export const PACKAGES = [
  {
    id: 'instagram-reel',
    name: 'Instagram Reel Promotion',
    shortName: 'Instagram Reel',
    price: '₹3,000',
    unit: 'per reel',
    selectLabel: 'Instagram Reel Promotion — ₹3,000 per reel',
    summary: '1 promotional reel on Instagram.',
    bestFor:
      'For quick business promotion, first-time collaboration, or a particular product or service.',
    popular: false,
    note: '',
    platforms: {
      instagram: true,
      facebookProfile: false,
      facebookPage: false,
      youtube: false,
    },
    highlights: [
      '1 promotional reel',
      'Posted on Instagram (@the_viral_fever999)',
      'Ideal for quick promotion or first-time collaboration',
    ],
  },
  {
    id: 'short-video',
    name: 'Short Video Promotion',
    shortName: 'Short Video',
    price: '₹5,000',
    unit: 'per video',
    selectLabel: 'Short Video Promotion — ₹5,000 per video',
    summary: '1 short video on Instagram, Facebook Profile, Facebook Page and YouTube.',
    bestFor: 'For business offers, new product or shop launches, and wider promotion.',
    popular: true,
    note: '',
    platforms: {
      instagram: true,
      facebookProfile: true,
      facebookPage: true,
      youtube: true,
    },
    highlights: [
      '1 short promotional video',
      'Posted on all 4 promotion platforms',
      'Ideal for offers, launches, and wider promotion',
    ],
  },
  {
    id: 'long-video',
    name: 'Long Video Promotion',
    shortName: 'Long Video',
    price: '₹7,000–₹8,000',
    unit: 'per video',
    selectLabel: 'Long Video Promotion — ₹7,000–₹8,000 per video',
    summary:
      '1 long video/reel on Instagram, Facebook Profile, Facebook Page and YouTube.',
    bestFor: 'For detailed shop, service or event promotion.',
    popular: false,
    note: 'Final price depends on video length and promotional requirements.',
    platforms: {
      instagram: true,
      facebookProfile: true,
      facebookPage: true,
      youtube: true,
    },
    highlights: [
      '1 long promotional video/reel',
      'Posted on all 4 promotion platforms',
      'Ideal for detailed shop, service or event promotion',
    ],
  },
];
