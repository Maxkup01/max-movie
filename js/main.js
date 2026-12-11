
import { renderMovieSections } from "./movie-renderer.js";

import { initMovieCarousel } from "./movie-carousel.js";
import { initSearch } from "./search.js";
import { initHero } from "./hero.js";
import { initEpisodeModal } from "./episode.js";

// สร้างรายการหนังจาก LocalStorage ก่อน
renderMovieSections();

// เริ่มต้นระบบต่าง ๆ
initMovieCarousel();
initSearch();
initHero();
initEpisodeModal();
