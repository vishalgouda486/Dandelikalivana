/**
 * Centralized Media & Asset Configuration for Dandeli Kalivana Resort.
 *
 * HOW TO SWAP WITH REAL PHOTOS & VIDEO:
 * 1. Drop your real files into `public/images/` and `public/videos/` using the
 *    exact filenames listed in `ASSETS_GUIDE.md`.
 * 2. Replace the Unsplash / stock URLs below with the commented local paths
 *    (e.g., `/images/rooms/luxury-cottage.jpg`).
 */

export const MEDIA_ASSETS = {
  intro: {
    /**
     * Local fallback path: `/videos/intro-rafting.mp4`
     * Drop your custom live-action white-water rafting MP4 at `public/videos/intro-rafting.mp4`
     * and swap `primaryVideo` below to `/videos/intro-rafting.mp4`.
     */
    primaryVideo:
      "https://assets.mixkit.co/videos/preview/mixkit-people-rafting-on-a-wild-river-42874-large.mp4",
    localFallbackVideo: "/videos/intro-rafting.mp4",
    posterImage:
      "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1920&q=85",
  },

  hero: {
    // Swap with: "/images/hero-jungle.jpg"
    background:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=85",
    // Swap with: "/images/hero-river.jpg"
    accentLayer:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=80",
  },

  rooms: {
    // Swap with: "/images/rooms/luxury-cottage.jpg"
    luxuryCottage:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/rooms/commando-tent.jpg"
    commandoTent:
      "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/rooms/camping-tent.jpg"
    campingTent:
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/rooms/deluxe-room.jpg"
    deluxeRoom:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/rooms/group-dormitory.jpg"
    groupDormitory:
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=1200&q=85",
  },

  activities: {
    // Swap with: "/images/activities/white-water-rafting.jpg"
    rafting:
      "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/kayaking-coracle.jpg"
    kayaking:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/natural-jacuzzi.jpg"
    naturalJacuzzi:
      "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/water-zorbing-boating.jpg"
    waterZorbing:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/zip-lining.jpg"
    zipLining:
      "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/jungle-safari.jpg"
    jungleSafari:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/activities/bird-watching-trek.jpg"
    birdWatching:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85",
  },

  amenities: {
    // Swap with: "/images/amenities/swimming-pool.jpg"
    swimmingPool:
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/amenities/rain-dance.jpg"
    rainDance:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/amenities/evening-campfire.jpg"
    campfire:
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/amenities/indoor-outdoor-games.jpg"
    games:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1200&q=85",
    // Swap with: "/images/amenities/malnad-buffet.jpg"
    malnadBuffet:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=85",
  },

  gallery: {
    // Swap with: "/images/gallery/moment-1.jpg" ... "moment-6.jpg"
    moment1:
      "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=85",
    moment2:
      "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=1000&q=85",
    moment3:
      "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=1000&q=85",
    moment4:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85",
    moment5:
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=85",
    moment6:
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1000&q=85",
  },

  attractions: {
    // Swap with: "/images/gallery/syntheri-rocks.jpg" etc. or add under attractions/
    syntheriRocks:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80",
    supaDam:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    sykesPoint:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80",
    moulangiEcoPark:
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=900&q=80",
  },
} as const;
