// Public proof shown on the site: Google rating and Instagram. Update the numbers here when they change.

export const GOOGLE_RATING = '4.9';
export const GOOGLE_REVIEWS = 80;
// Opens the Smart Voyage listing on Google Maps (reviews, photos, directions)
export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps/search/?api=1&query=SMART%20VOYAGE%20Oshiwara%20Garden%20Road%20Mumbai';

export const INSTAGRAM_HANDLE = 'smart.voyage_official';
export const INSTAGRAM_URL = `https://www.instagram.com/${INSTAGRAM_HANDLE}/`;
export const INSTAGRAM_FOLLOWERS = '830+';

// Instagram videos shown under the hero. The video files and Instagram cover images are copies of the posts,
// stored in public/videos/<code>.mp4 and .jpg (played through /reels/<code>.mp4 so iPhones can stream them).
// "likes" is the count when the videos were added; update it here if you like.
export type Reel = { code: string; caption: string; likes: number };

export const REELS: { business: Reel[]; economy: Reel[] } = {
  business: [
    { code: 'DcvBDqiIFFR', likes: 16, caption: 'Incredible offers on 5-star hotel stays. All your problems can wait till checkout.' },
    { code: 'DfX0GkmIjPm', likes: 11, caption: 'The animal kingdom has better attendance than us. Almaty Central Park, Kazakhstan.' },
    { code: 'DgUUskPoK2Z', likes: 7, caption: 'Some views are worth flying for.' },
    { code: 'DdCjJ2yIA_A', likes: 6, caption: 'Kazakhstan is calling. Book before it sells out.' },
  ],
  economy: [
    { code: 'Dcc1bLLIu2s', likes: 10, caption: 'Visiting Kashmir for the first time? Avoid these 5 mistakes before your trip.' },
    { code: 'DYhh0AqJ1tq', likes: 18, caption: 'Explore more, worry less with Smart Voyage.' },
    { code: 'Df6zmcdIgTb', likes: 8, caption: 'City life could never do this. Abu Dhabi desert safari.' },
    { code: 'Df4AKlUIutI', likes: 10, caption: 'All fun and games until winter actually winters.' },
  ],
};

export const reelVideo = (code: string) => `/reels/${code}.mp4`;
export const reelPoster = (code: string) => `/videos/${code}.jpg`;
export const reelPostUrl = (code: string) => `https://www.instagram.com/p/${code}/`;
