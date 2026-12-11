
import { loadAppData, saveAppData } from "./data-store.js";

// ELEMENTS
const menuItems = document.querySelectorAll(".menu-item");
const adminPages = document.querySelectorAll(".admin-page");
const pageTitle = document.getElementById("page-title");

// DASHBOARD ELEMENTS
const totalMovies = document.getElementById("total-movies");
const totalEpisodes = document.getElementById("total-episodes");
const currentHero = document.getElementById("current-hero");

// โหลดข้อมูล
function loadDashboard() {

    const data = loadAppData();

    const movies = Object.values(data.movies);

    totalMovies.textContent = movies.length;

    const episodeCount = movies.reduce((total, movie) => {
        return total + (movie.episodes?.length || 0);
    }, 0);

    totalEpisodes.textContent = episodeCount;

    currentHero.textContent = data.heroTitle || "-";

}

// สลับหน้า
menuItems.forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.page;

        // เปลี่ยนเมนูที่เลือก
        menuItems.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        // เปลี่ยนหน้า
        adminPages.forEach(section => {
            section.classList.remove("active");
        });

        document.getElementById(`${page}-page`).classList.add("active");

        // เปลี่ยนหัวข้อ
        pageTitle.textContent = button.textContent.trim();

    });

});

// เริ่มต้น Dashboard
loadDashboard();




// MOVIE MODAL ELEMENTS
const movieModal = document.getElementById("movie-modal");

const addMovieButton = document.getElementById("add-movie-btn");
const closeMovieButton = document.getElementById("close-movie-modal");
const cancelMovieButton = document.getElementById("cancel-movie-modal");

const movieForm = document.getElementById("movie-form");


// เปิด Modal

function openMovieModal(title = null) {

    movieForm.reset();

    currentEditingTitle = title;

    const modalTitle = document.getElementById("movie-modal-title");

    const saveButton = movieForm.querySelector(
        'button[type="submit"]'
    );

    // ถ้าเป็นการแก้ไข
    if (title !== null) {

        const movie = loadAppData().movies[title];

        if (!movie) return;

        modalTitle.textContent = "แก้ไขภาพยนตร์";

        movieTitleInput.value = title;
        movieCategoryInput.value = movie.category || "";
        movieThumbnailInput.value = movie.thumbnail || "";
        moviePreviewInput.value = movie.preview || "";
        movieDescriptionInput.value = movie.description || "";

        saveButton.textContent = "บันทึกการแก้ไข";

    } else {

        // ถ้าเป็นการเพิ่มใหม่
        modalTitle.textContent = "เพิ่มภาพยนตร์";

        saveButton.textContent = "บันทึกข้อมูล";

    }

    movieModal.classList.add("active");

}



// ปิด Modal
function closeMovieModal() {

    movieModal.classList.remove("active");

}


// Event Listeners
addMovieButton.addEventListener("click", () => {
    openMovieModal();
});

closeMovieButton.addEventListener("click", closeMovieModal);

cancelMovieButton.addEventListener("click", closeMovieModal);


// คลิกพื้นที่ด้านนอกเพื่อปิด Modal
movieModal.addEventListener("click", event => {

    if (event.target === movieModal) {
        closeMovieModal();
    }

});


// กด Escape เพื่อปิด Modal
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMovieModal();
    }

});



// MOVIE MANAGEMENT
let currentEditingTitle = null;

const movieList = document.getElementById("admin-movie-list");

const movieTitleInput = document.getElementById("movie-title");
const movieCategoryInput = document.getElementById("movie-category");
const movieThumbnailInput = document.getElementById("movie-thumbnail");
const moviePreviewInput = document.getElementById("movie-preview");

const movieDescriptionInput = document.getElementById("movie-description");


// แสดงรายการภาพยนตร์

function renderAdminMovies() {

    const data = loadAppData();

    movieList.innerHTML = "";

    Object.entries(data.movies).forEach(([title, movie]) => {

        const row = document.createElement("tr");

        // ชื่อหนัง
        const titleCell = document.createElement("td");
        titleCell.textContent = title;

        // หมวดหมู่
        const categoryCell = document.createElement("td");
        categoryCell.textContent = movie.category || "ไม่ระบุ";

        // จำนวนตอน
        const episodeCell = document.createElement("td");
        episodeCell.textContent = movie.episodes?.length || 0;

        // ปุ่มจัดการ
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "แก้ไข";
        editButton.className = "edit-movie-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.title = title;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "ลบ";
        deleteButton.className = "delete-movie-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.title = title;

        actionCell.append(editButton, deleteButton);

        row.append(
            titleCell,
            categoryCell,
            episodeCell,
            actionCell
        );

        movieList.appendChild(row);

    });

}



// บันทึกภาพยนตร์ใหม่

movieForm.addEventListener("submit", event => {

    event.preventDefault();

    const title = movieTitleInput.value.trim();
    const category = movieCategoryInput.value;
    const thumbnail = movieThumbnailInput.value.trim();
    const preview = moviePreviewInput.value.trim();
    const description = movieDescriptionInput.value.trim();

    const data = loadAppData();

    // ตรวจสอบชื่อซ้ำ
    if (
        data.movies[title] &&
        title !== currentEditingTitle
    ) {

        alert("มีภาพยนตร์ชื่อนี้อยู่แล้ว");

        return;
    }

    // EDIT MOVIE
    if (currentEditingTitle !== null) {

        const oldMovie = data.movies[currentEditingTitle];

        if (!oldMovie) return;

        // รักษาข้อมูลเดิม เช่น episodes และ preview
        const updatedMovie = {
            ...oldMovie,
            category: category,
            thumbnail: thumbnail,
            preview: preview,
            description: description
        };

        // ถ้าเปลี่ยนชื่อหนัง ให้เปลี่ยน Key ด้วย
        if (title !== currentEditingTitle) {

            delete data.movies[currentEditingTitle];

            if (data.heroTitle === currentEditingTitle) {
                data.heroTitle = title;
            }

        }

        data.movies[title] = updatedMovie;

    } else {

        // CREATE MOVIE
        data.movies[title] = {

            category: category,
            thumbnail: thumbnail,
            preview: preview,
            description: description,
            episodes: []

        };

    }

    // บันทึกข้อมูล
    const saved = saveAppData(data);

    if (!saved) {

        alert("ไม่สามารถบันทึกข้อมูลได้");

        return;
    }

    renderAdminMovies();

    renderEpisodeMovieOptions(title);

    renderEpisodeMovieOptions();

    loadDashboard();

    closeMovieModal();

    alert(
        currentEditingTitle !== null
            ? "แก้ไขภาพยนตร์เรียบร้อยแล้ว"
            : "เพิ่มภาพยนตร์เรียบร้อยแล้ว"
    );

    currentEditingTitle = null;

});



// โหลดรายการหนังเมื่อเปิดหน้า Admin
renderAdminMovies();


// จัดการปุ่มในตาราง
movieList.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const title = button.dataset.title;

    // EDIT
    if (action === "edit") {

        openMovieModal(title);

    }

    // DELETE
    if (action === "delete") {

        const confirmed = confirm(
            `คุณต้องการลบ "${title}" ใช่หรือไม่?`
        );

        if (!confirmed) return;

        const data = loadAppData();

        delete data.movies[title];

        // ถ้าหนังที่ลบเป็น Hero ให้เลือกเรื่องแรกที่เหลือ
        if (data.heroTitle === title) {

            data.heroTitle = Object.keys(data.movies)[0] || "";

        }

        const saved = saveAppData(data);

        if (!saved) {

            alert("ไม่สามารถลบข้อมูลได้");

            return;
        }

        renderAdminMovies();

        loadDashboard();

        alert("ลบภาพยนตร์เรียบร้อยแล้ว");

    }

});





// ==========================================
// EPISODE MANAGEMENT
// ==========================================

// ELEMENTS
const episodeMovieSelect = document.getElementById("episode-movie-select");
const episodeList = document.getElementById("admin-episode-list");

const addEpisodeButton = document.getElementById("add-episode-btn");

const episodeModal = document.getElementById("episode-modal");
const episodeForm = document.getElementById("episode-form");

const closeEpisodeButton = document.getElementById("close-episode-modal");
const cancelEpisodeButton = document.getElementById("cancel-episode-modal");

const episodeTitleInput = document.getElementById("episode-title");
const episodeDurationInput = document.getElementById("episode-duration");
const episodeDescriptionInput = document.getElementById("episode-description");
const episodeVideoInput = document.getElementById("episode-video");

// เก็บสถานะตอนที่กำลังแก้ไข
let currentEditingEpisodeIndex = null;


// ==========================================
// โหลดรายชื่อภาพยนตร์ลง Select
// ==========================================

function renderEpisodeMovieOptions(preferredTitle = episodeMovieSelect.value) {

    const data = loadAppData();

    const movieTitles = Object.keys(data.movies);

    episodeMovieSelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "เลือกภาพยนตร์";

    episodeMovieSelect.appendChild(defaultOption);

    movieTitles.forEach(title => {

        const option = document.createElement("option");

        option.value = title;
        option.textContent = title;

        episodeMovieSelect.appendChild(option);

    });

    // เลือกเรื่องเดิม ถ้ายังมีอยู่
    if (movieTitles.includes(preferredTitle)) {

        episodeMovieSelect.value = preferredTitle;

    } else if (movieTitles.length > 0) {

        // ถ้าไม่มีเรื่องเดิม ให้เลือกเรื่องแรก
        episodeMovieSelect.value = movieTitles[0];

    }

    renderAdminEpisodes();

}


// ==========================================
// แสดงรายการตอน
// ==========================================

function renderAdminEpisodes() {

    const title = episodeMovieSelect.value;

    const data = loadAppData();

    episodeList.innerHTML = "";

    // ถ้ายังไม่ได้เลือกหนัง
    if (!title || !data.movies[title]) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "กรุณาเลือกภาพยนตร์";

        row.appendChild(cell);
        episodeList.appendChild(row);

        return;
    }

    const episodes = data.movies[title].episodes || [];

    // ถ้าไม่มีตอน
    if (episodes.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 4;
        cell.textContent = "ยังไม่มีรายการตอน";

        row.appendChild(cell);
        episodeList.appendChild(row);

        return;
    }

    // วนแสดงตอนทั้งหมด
    episodes.forEach((episode, index) => {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = episode.title || "-";

        const durationCell = document.createElement("td");
        durationCell.textContent = episode.duration || "-";

        const videoCell = document.createElement("td");
        videoCell.textContent = episode.video || "ยังไม่ได้กำหนด";

        const actionCell = document.createElement("td");

        // ปุ่มแก้ไข
        const editButton = document.createElement("button");

        editButton.textContent = "แก้ไข";
        editButton.className = "episode-edit-btn";
        editButton.dataset.action = "edit";
        editButton.dataset.index = index;

        // ปุ่มลบ
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "ลบ";
        deleteButton.className = "episode-delete-btn";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.index = index;

        actionCell.append(editButton, deleteButton);

        row.append(
            titleCell,
            durationCell,
            videoCell,
            actionCell
        );

        episodeList.appendChild(row);

    });

}


// ==========================================
// เปิด Modal เพิ่ม / แก้ไขตอน
// ==========================================

function openEpisodeModal(index = null) {

    const movieTitle = episodeMovieSelect.value;

    if (!movieTitle) {

        alert("กรุณาเลือกภาพยนตร์ก่อน");

        return;
    }

    episodeForm.reset();

    currentEditingEpisodeIndex = index;

    const modalTitle = document.getElementById("episode-modal-title");

    const saveButton = episodeForm.querySelector(
        'button[type="submit"]'
    );

    // EDIT EPISODE
    if (index !== null) {

        const data = loadAppData();

        const episode = data.movies[movieTitle].episodes[index];

        if (!episode) return;

        modalTitle.textContent = "แก้ไขตอน";

        episodeTitleInput.value = episode.title || "";
        episodeDurationInput.value = episode.duration || "";
        episodeDescriptionInput.value = episode.description || "";
        episodeVideoInput.value = episode.video || "";

        saveButton.textContent = "บันทึกการแก้ไข";

    } else {

        // ADD EPISODE
        modalTitle.textContent = "เพิ่มตอน";

        saveButton.textContent = "บันทึกตอน";

    }

    episodeModal.classList.add("active");

}


// ==========================================
// ปิด Modal
// ==========================================

function closeEpisodeModal() {

    episodeModal.classList.remove("active");

    currentEditingEpisodeIndex = null;

}

addEpisodeButton.addEventListener("click", () => {

    openEpisodeModal();

});

closeEpisodeButton.addEventListener("click", closeEpisodeModal);

cancelEpisodeButton.addEventListener("click", closeEpisodeModal);

// คลิกพื้นที่ด้านนอกเพื่อปิด
episodeModal.addEventListener("click", event => {

    if (event.target === episodeModal) {
        closeEpisodeModal();
    }

});

// กด Escape เพื่อปิด
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeEpisodeModal();
    }

});


// ==========================================
// เปลี่ยนภาพยนตร์ที่เลือก
// ==========================================

episodeMovieSelect.addEventListener("change", () => {

    renderAdminEpisodes();

});


// ==========================================
// บันทึกตอน
// ==========================================

episodeForm.addEventListener("submit", event => {

    event.preventDefault();

    const isEditing = currentEditingEpisodeIndex !== null;

    const movieTitle = episodeMovieSelect.value;

    const title = episodeTitleInput.value.trim();
    const duration = episodeDurationInput.value.trim();
    const description = episodeDescriptionInput.value.trim();
    const video = episodeVideoInput.value.trim();

    const data = loadAppData();

    if (!movieTitle || !data.movies[movieTitle]) {

        alert("ไม่พบภาพยนตร์ที่เลือก");

        return;
    }

    const movie = data.movies[movieTitle];

    if (!Array.isArray(movie.episodes)) {
        movie.episodes = [];
    }

    // ข้อมูลตอนใหม่
    const episodeData = {
        title: title,
        duration: duration,
        description: description,
        video: video
    };

    // EDIT
    if (currentEditingEpisodeIndex !== null) {

        const oldEpisode = movie.episodes[currentEditingEpisodeIndex];

        if (!oldEpisode) return;

        movie.episodes[currentEditingEpisodeIndex] = {
            ...oldEpisode,
            ...episodeData
        };

    } else {

        // CREATE
        movie.episodes.push(episodeData);

    }

    // บันทึกลง LocalStorage
    const saved = saveAppData(data);

    if (!saved) {

        alert("ไม่สามารถบันทึกข้อมูลได้");

        return;
    }

    renderAdminEpisodes();
    renderAdminMovies();
    loadDashboard();

    closeEpisodeModal();

    alert(
        isEditing
            ? "แก้ไขตอนเรียบร้อยแล้ว"
            : "เพิ่มตอนเรียบร้อยแล้ว"
    );

});


// ==========================================
// จัดการปุ่มแก้ไข / ลบ ในตาราง
// ==========================================

episodeList.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const index = Number(button.dataset.index);

    const movieTitle = episodeMovieSelect.value;

    const data = loadAppData();

    const movie = data.movies[movieTitle];

    if (!movie || !movie.episodes[index]) return;

    // EDIT
    if (action === "edit") {

        openEpisodeModal(index);

    }

    // DELETE
    if (action === "delete") {

        const episode = movie.episodes[index];

        const confirmed = confirm(
            `คุณต้องการลบ "${episode.title}" ใช่หรือไม่?`
        );

        if (!confirmed) return;

        movie.episodes.splice(index, 1);

        const saved = saveAppData(data);

        if (!saved) {

            alert("ไม่สามารถลบตอนได้");

            return;
        }

        renderAdminEpisodes();
        renderAdminMovies();
        loadDashboard();

        alert("ลบตอนเรียบร้อยแล้ว");

    }

});


// ==========================================
// เริ่มต้นระบบจัดการตอน
// ==========================================

renderEpisodeMovieOptions();


