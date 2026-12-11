
import { getMovies } from "./data-store.js";

// สร้าง Movie Card
function createMovieCard(title, movie) {

    const card = document.createElement("div");
    card.className = "movie-card";

    // กล่องโปสเตอร์
    const poster = document.createElement("div");
    poster.className = "poster";

    const image = document.createElement("img");
    image.src = movie.thumbnail;
    image.alt = title;

    poster.appendChild(image);

    // ชื่อหนัง
    const heading = document.createElement("h3");
    heading.textContent = title;

    // รวมองค์ประกอบ
    card.appendChild(poster);
    card.appendChild(heading);

    return card;
}


// แสดงรายการหนังตามหมวดหมู่
export function renderMovieSections() {

    const movies = getMovies();

    // พื้นที่แสดงหนังแต่ละหมวด
    const favoriteList = document.getElementById("favorite-movies");
    const animeList = document.getElementById("anime-movies");

    // ล้างรายการเดิม
    favoriteList.innerHTML = "";
    animeList.innerHTML = "";

    // วนดูข้อมูลหนังทั้งหมด
    Object.entries(movies).forEach(([title, movie]) => {

        const card = createMovieCard(title, movie);

        // แยกตามหมวดหมู่
        if (movie.category === "ถูกใจคุณแน่") {
            favoriteList.appendChild(card);
        }

        if (movie.category === "อนิเมะ") {
            animeList.appendChild(card);
        }

    });

}
