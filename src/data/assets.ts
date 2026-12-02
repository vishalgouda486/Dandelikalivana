/**
 * Centralized Media & Asset Configuration for Dandeli Kalivana Resort.
 *
 * Uses the client's real resort photography + candid DSLR travel photography
 * stored under `public/images/`. Swap any path below to update across the site.
 */

export const MEDIA_ASSETS = {
  intro: {
    /**
     * Local fallback path: `/videos/intro-rafting.mp4`
     * Drop a custom live-action white-water rafting MP4 at `public/videos/intro-rafting.mp4`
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
    raftingGroup: "/images/activities/rafting-group-rapids.jpg",
    kayaking: "/images/activities/kayaking.jpg",
    naturalJacuzzi: "/images/activities/natural-jacuzzi.jpg",
    waterZorbing: "/images/activities/water-zorbing-boating.jpg",
    zipLining: "/images/activities/zip-line.jpg",
    jungleSafari: "/images/activities/jungle-safari.jpg",
    birdWatching: "/images/activities/bird-watching-hornbill.jpg",
    kingfisher: "/images/activities/bird-watching-kingfisher.jpg",
    crocodiles: "/images/activities/kali-crocodiles.jpg",
  },

  amenities: {
    swimmingPool: "/images/amenities/swimming-pool.jpg",
    rainDance: "/images/amenities/rain-dance.jpg",
    campfire: "/images/amenities/evening-campfire.jpg",
    games: "/images/amenities/indoor-games.jpg",
    malnadBuffet: "/images/amenities/malnad-buffet.jpg",
    diningPavilion: "/images/amenities/dining-pavilion-twilight.jpg",
  },

  gallery: {
    moment1: "/images/activities/rafting-group-rapids.jpg",
    moment2: "/images/rooms/camping-tent.jpg",
    moment3: "/images/gallery/group-bonfire-friends.jpg",
    moment4: "/images/activities/bird-watching-kingfisher.jpg",
    moment5: "/images/rooms/cottage-balcony.jpg",
    moment6: "/images/gallery/dining-pavilion-night.jpg",
    moment7: "/images/gallery/twilight-pool.jpg",
    moment8: "/images/gallery/poolside-lantern-night.jpg",
    moment9: "/images/activities/zip-line.jpg",
    moment10: "/images/rooms/luxury-cottage-sunset.jpg",
    moment11: "/images/activities/kayaking.jpg",
  },

  attractions: {
    syntheriRocks: "/images/gallery/syntheri-rocks.jpg",
    supaDam: "/images/gallery/scenic-valley-river.jpg",
    sykesPoint: "/images/gallery/western-ghats-sunrise.jpg",
    moulangiEcoPark: "/images/gallery/resort-green-grounds.jpg",
    kavalaCaves: "/images/gallery/kavala-caves.jpg",
    crocodilePark: "/images/activities/kali-crocodiles.jpg",
    ulaviCaves: "/images/gallery/ulavi-caves.jpg",
  },
} as const;
