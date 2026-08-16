/**
 * Site config — the only file most updates should require.
 * Edit the values below; nothing else in /assets/js needs to change.
 */
window.SITE_CONFIG = {
  name: "Madeline Carpinelli",
  email: "hello@example.com", // TODO: replace with your real contact email
  tagline: "Director · Producer · Writer",

  social: [
    { label: "IMDb", url: "https://www.imdb.com/name/nmXXXXXXX/" }, // TODO
    { label: "Vimeo", url: "https://vimeo.com/yourusername" },       // TODO
    { label: "Instagram", url: "https://instagram.com/yourusername" }, // TODO
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yourusername" } // TODO
  ],

  // Hero background sizzle reel. Point this at a short (30-90s), muted-friendly,
  // compressed video — an .mp4 works best for autoplay support everywhere.
  // 1) Drop your file at assets/video/sizzle.mp4 (keep it under ~15-20MB so it
  //    loads fast — compress with HandBrake or similar if it's bigger), OR
  // 2) set `src` below to a hosted .mp4 URL instead.
  // Leave `src` empty to show a subtle placeholder background instead.
  hero: {
    src: "", // e.g. "assets/video/sizzle.mp4"
    poster: "" // optional still image shown before the video loads, e.g. "assets/video/sizzle-poster.jpg"
  },

  // Full reels shown lower on the page as real players (separate from the
  // hero background loop). Paste a YouTube or Vimeo URL — watch page or
  // share link both work. Leave url empty to show a placeholder card.
  reels: {
    director: {
      title: "Director's Reel",
      runtime: "2:45",
      logline: "A survey of narrative and commercial directing work.",
      url: ""
    },
    editing: {
      title: "Editing Reel",
      runtime: "3:10",
      logline: "Cut-driven highlights across narrative, doc, and branded projects.",
      url: ""
    }
  }
};
