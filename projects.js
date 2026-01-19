/* projects.js (root) — data for projects grid
   Edit the 'links' URLs to point where your project files are located.
   Make sure folders exist: projects/draw, projects/game, projects/drink-water, projects/movi-app
*/

window.PROJECTS  = [
  {
    id: "draw",
    title: "Draw",
    short: "Lightweight drawing app with smooth brushes.",
    icon: "🖌️",
    details: "A small drawing tool for quick sketches. Supports brush sizing, color selection and clear canvas.",
    links: [
      { label: "Open", url: "projects/draw/index.html" },
      { label: "Source", url: "#" }
    ]
  },
  {
    id: "game",
    title: "Catch The Insect",
    short: "Arcade clicker game — catch insects to score.",
    icon: "🕹️",
    details: "Catch The Insect is a fun arcade-style clicker built with plain JavaScript. Choose insect, catch them and beat your high score.",
    links: [
      { label: "Open", url: "projects/game/index.html" },
      { label: "Source", url: "#" }
    ]
  },
  {
    id: "drink-water",
    title: "Drink Water",
    short: "Daily water tracker to reach your hydration goal.",
    icon: "💧",
    details: "Track glasses of water, see percentage filled and remaining liters. Simple and visual tracker.",
    links: [
      { label: "Open", url: "projects/drink-water/index.html" },
      { label: "Source", url: "#" }
    ]
  },
  {
    id: "movi-app",
    title: "movi app",
    short: "Movie discovery app with search and ratings.",
    icon: "🎬",
    details: "movi app fetches movies from TMDB, allows search and shows ratings and overviews.",
    links: [
      { label: "Open", url: "projects/movi-app/index.html" },
      { label: "Source", url: "#" }
    ]
  }
];