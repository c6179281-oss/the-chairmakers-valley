// Chairmaker's Valley entrypoint: hands the browser game folder to the
// platform host. The valley itself lives in game/index.html; this file only
// declares where it sits and which screenshots introduce it.
export const gameDirectory = 'game';
export const entryPage = 'index.html';
export const title = "THE CHAIRMAKER'S VALLEY";
export const tagline =
  'Ride a rolling armchair, bring seven lost chairs home, light the lamp at dusk.';
export const screenshots = [
  'screenshots/1-cover.jpg',
  'screenshots/2-map.jpg',
  'screenshots/3-maze.jpg',
  'screenshots/4-finish.jpg',
] as const;
export default { gameDirectory, entryPage, title, tagline, screenshots };
