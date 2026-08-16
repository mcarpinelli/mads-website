/**
 * Site config — the only file most updates should require.
 * Edit the values below; nothing else in /assets/js needs to change.
 */
window.SITE_CONFIG = {
  name: "Madeline Carpinelli",
  email: "hello@example.com", // TODO: replace with your real contact email
  location: "Los Angeles, CA", // TODO: replace or remove

  social: [
    { label: "IMDb", url: "https://www.imdb.com/name/nmXXXXXXX/" }, // TODO
    { label: "Vimeo", url: "https://vimeo.com/yourusername" },       // TODO
    { label: "Instagram", url: "https://instagram.com/yourusername" }, // TODO
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yourusername" } // TODO
  ],

  // Reel embeds: paste a YouTube or Vimeo URL (watch page or share link — either works).
  // Leave empty ("") to show a placeholder card instead of a broken embed.
  reels: {
    director: {
      title: "Director's Reel",
      duration: "2:45",
      logline: "A survey of narrative and commercial directing work — replace with your own logline.",
      url: "" // e.g. "https://vimeo.com/000000000" or "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    },
    editing: {
      title: "Editing Reel",
      duration: "3:10",
      logline: "Cut-driven highlights across narrative, doc, and branded projects.",
      url: ""
    }
  }
};
