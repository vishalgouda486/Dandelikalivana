/**
 * Centralized Media & Asset Configuration for Dandeli Kalivana Resort.
 *
 * All placeholder images have been replaced with real Dandeli Kalivana Resort
 * photography stored under `public/images/`.
 */

export const MEDIA_ASSETS = {
  intro: {
    /**
     * Local fallback path: `/videos/intro-rafting.mp4`
     * Drop your custom live-action white-water rafting MP4 at `public/videos/intro-rafting.mp4`
     * to override the stock rafting video.
     */
    primaryVideo:
      "https://assets.mixkit.co/videos/preview/mixkit-people-rafting-on-a-wild-river-42874-large.mp4",
    localFallbackVideo: "/videos/intro-rafting.mp4",
    posterImage: "/images/activities/white-water-rafting.jpg",
  },

  hero: {
    background: "/images/gallery/cottages-pool-dusk.jpg",
    accentLayer: "/images/gallery/twilight-pool.jpg",
  },

  rooms: {
    luxuryCottage: "/images/rooms/luxury-cottage.jpg",
    commandoTent: "/images/rooms/commando-tent.jpg",
    campingTent: "/images/rooms/camping-tent.jpg",
    deluxeRoom: "/images/rooms/deluxe-room.jpg",
    groupDormitory: "/images/rooms/group-dormitory.jpg",
  },

  activities: {
    rafting: "/images/activities/white-water-rafting.jpg",
    kayaking: "/images/activities/rafting-group-rapids.jpg",
    naturalJacuzzi: "/images/activities/rafting-group-rapids.jpg",
    waterZorbing: "/images/activities/water-zorbing-boating.jpg",
    zipLining: "/images/gallery/western-ghats-sunrise.jpg",
    jungleSafari: "/images/activities/jungle-safari.jpg",
    birdWatching: "/images/activities/bird-watching-hornbill.jpg",
  },

  amenities: {
    swimmingPool: "/images/amenities/swimming-pool.jpg",
    rainDance: "/images/gallery/poolside-lantern-night.jpg",
    campfire: "/images/amenities/evening-campfire.jpg",
    games: "/images/gallery/resort-green-grounds.jpg",
    malnadBuffet: "/images/amenities/malnad-buffet.jpg",
  },

  gallery: {
    moment1: "/images/activities/rafting-group-rapids.jpg",
    moment2: "/images/rooms/camping-tent.jpg",
    moment3: "/images/amenities/evening-campfire.jpg",
    moment4: "/images/activities/bird-watching-kingfisher.jpg",
    moment5: "/images/rooms/cottage-balcony.jpg",
    moment6: "/images/gallery/dining-pavilion-night.jpg",
  },

  attractions: {
    syntheriRocks: "/images/gallery/scenic-valley-river.jpg",
    supaDam: "/images/gallery/pool-reflection.jpg",
    sykesPoint: "/images/gallery/western-ghats-sunrise.jpg",
    moulangiEcoPark: "/images/gallery/resort-green-grounds.jpg",
  },
} as const;
