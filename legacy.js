// Keep bookmarks for the previous single-page site working.
if (location.hash === '#research' || location.hash === '#publications') {
  location.replace('./' + location.hash.slice(1) + '/' + location.search);
}
