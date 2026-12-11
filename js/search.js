
import { getMovies } from "./data-store.js";

export function initSearch() {

    // SEARCH ELEMENTS
    const searchInput = document.getElementById("search-input");
    const searchButton = document.getElementById("search-btn");

    // SEARCH OVERLAY ELEMENTS
    const searchOverlay = document.getElementById("search-overlay");
    const searchClose = document.getElementById("search-close");
    const searchResults = document.getElementById("search-results");
    const searchResultCount = document.getElementById("search-result-count");
    const searchEmpty = document.getElementById("search-empty");

    // สร้างการ์ดหนัง
    function createMovieCard(title, movie) {

        const card = document.createElement("div");
        card.className = "movie-card";

        const poster = document.createElement("div");
        poster.className = "poster";

        const image = document.createElement("img");
        image.src = movie.thumbnail;
        image.alt = title;

        const movieTitle = document.createElement("h3");
        movieTitle.textContent = title;

        poster.appendChild(image);

        card.appendChild(poster);
        card.appendChild(movieTitle);

        return card;
    }

    // ค้นหาหนัง
    function searchMovies() {

        const keyword = searchInput.value.trim().toLowerCase();

        // ดึงข้อมูลหนังจาก LocalStorage
        const movies = getMovies();

        // ล้างผลลัพธ์เก่า
        searchResults.innerHTML = "";

        let foundMovies = 0;

        // วนอ่านหนังทั้งหมด
        Object.entries(movies).forEach(([title, movie]) => {

            const matched = title.toLowerCase().includes(keyword);

            if (!matched) return;

            // สร้างการ์ดหนัง
            const card = createMovieCard(title, movie);

            searchResults.appendChild(card);

            foundMovies++;

        });

        // แสดงจำนวนผลลัพธ์
        searchResultCount.textContent =
            `พบภาพยนตร์ ${foundMovies} เรื่อง`;

        // แสดงข้อความเมื่อไม่พบหนัง
        searchEmpty.style.display =
            foundMovies === 0 ? "block" : "none";

    }

    // เปิดหน้า Search
    function openSearch() {

        searchMovies();

        searchOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }

    // ปิดหน้า Search
    function closeSearch() {

        searchOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }

    // กดปุ่มค้นหา
    searchButton.addEventListener("click", openSearch);

    // กด Enter เพื่อค้นหา
    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            openSearch();

        }

    });

    // พิมพ์แล้วอัปเดตผลลัพธ์ทันทีเมื่อหน้า Search เปิดอยู่
    searchInput.addEventListener("input", () => {

        if (searchOverlay.classList.contains("active")) {

            searchMovies();

        }

    });

    // ปิดหน้า Search
    searchClose.addEventListener("click", closeSearch);

    // กด Escape เพื่อปิด
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            searchOverlay.classList.contains("active")
        ) {

            closeSearch();

        }

    });

}
