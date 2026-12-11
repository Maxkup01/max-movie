
import { getMovie } from "./data-store.js";

export function initEpisodeModal() {
    const episodeList = document.getElementById("episode-list");
    


    // ELEMENTS
    const overlay = document.getElementById("episode-overlay");
    const closeButton = document.getElementById("episode-close");

    const heroPlayButton = document.querySelector(".play-btn");
    

    const previewTitle = document.getElementById("episode-preview-title");
    const previewDescription = document.getElementById("episode-preview-description");
    const previewVideo = document.getElementById("episode-preview-video");
    const soundButton = document.getElementById("episode-sound-btn");


    // VIDEO PLAYER ELEMENTS
    let controlsTimeout;

    const playerPlayButton = document.getElementById("player-play-btn");

    const playerOverlay = document.getElementById("player-overlay");
    const playerVideo = document.getElementById("player-video");
    const playerTitle = document.getElementById("player-title");
    const playerEpisodeTitle = document.getElementById("player-episode-title");
    const playerBackButton = document.getElementById("player-back-btn");


    const playerProgress = document.getElementById("player-progress");
    const playerCurrentTime = document.getElementById("player-current-time");
    const playerDuration = document.getElementById("player-duration");

    const heroVideo = document.getElementById("hero-video");
    const hero = document.querySelector(".hero");

    const playerPrevButton = document.getElementById("player-prev-btn");
    const playerNextButton = document.getElementById("player-next-btn");

    const playerFullscreenButton = document.getElementById("player-fullscreen-btn");

    // PLAYER EPISODE SELECTOR
    const playerEpisodesButton = document.getElementById("player-episodes-btn");
    const playerEpisodePanel = document.getElementById("player-episode-panel");
    const playerEpisodeClose = document.getElementById("player-episode-close");
    const playerEpisodeList = document.getElementById("player-episode-list");


    // จดจำหนังและตอนที่กำลังรับชม
    let currentMovie = null;
    let currentMovieTitle = "";
    let currentEpisodeIndex = 0;

    // ปรับความดัง Preview (0.0 - 1.0)
    previewVideo.volume = 0.3;


    // แปลงวินาทีเป็น นาที:วินาที
    function formatTime(seconds) {

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return (
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0")
        );

    }


    // อัปเดตเวลาของวิดีโอ
    playerVideo.addEventListener("timeupdate", () => {

        const currentTime = playerVideo.currentTime;
        const duration = playerVideo.duration;

        if (!Number.isFinite(duration) || duration <= 0) return;

        // อัปเดตแถบความคืบหน้า
        playerProgress.value = (currentTime / duration) * 100;

        // อัปเดตเวลาปัจจุบัน
        playerCurrentTime.textContent = formatTime(currentTime);

    });

    // เมื่อวิดีโอโหลดข้อมูลความยาวเสร็จ
    playerVideo.addEventListener("loadedmetadata", () => {

        playerProgress.value = 0;

        playerCurrentTime.textContent = "00:00";

        playerDuration.textContent = formatTime(playerVideo.duration);

    });


    // เลื่อนเวลาเมื่อผู้ใช้ลาก Progress Bar
    playerProgress.addEventListener("input", () => {

        const duration = playerVideo.duration;

        if (!Number.isFinite(duration) || duration <= 0) return;

        const seekTime = (playerProgress.value / 100) * duration;

        playerVideo.currentTime = seekTime;

        playerCurrentTime.textContent = formatTime(seekTime);

    });


    // OPEN VIDEO PLAYER

    // เล่นตอนที่เลือก
    function playEpisode(index) {

        // ตรวจสอบว่ามีหนังที่กำลังรับชมอยู่หรือไม่
        if (!currentMovie) return;

        // ตรวจสอบว่าหมายเลขตอนอยู่ในขอบเขตหรือไม่
        if (
            index < 0 ||
            index >= currentMovie.episodes.length
        ) {
            return;
        }

        // บันทึกหมายเลขตอนปัจจุบัน
        currentEpisodeIndex = index;

        // ดึงข้อมูลตอนที่ต้องการเล่น
        const episode = currentMovie.episodes[index];

        // เปลี่ยนชื่อตอน
        playerEpisodeTitle.textContent = episode.title;

        // เปลี่ยนวิดีโอ
        playerVideo.src = episode.video;

        // โหลดและเล่นวิดีโอ
        playerVideo.load();

        playerVideo.play().catch(error => {
            console.log("Player Error:", error);
        });

        // อัปเดตสถานะปุ่ม Previous / Next
        updateEpisodeButtons();

        // อัปเดตตอนที่กำลังรับชม
        updateCurrentEpisode();

    }


    // ตรวจสอบสถานะปุ่ม Previous / Next
    function updateEpisodeButtons() {

        // ปิดปุ่ม Previous เมื่ออยู่ตอนแรก
        playerPrevButton.disabled = currentEpisodeIndex === 0;

        // ปิดปุ่ม Next เมื่ออยู่ตอนสุดท้าย
        playerNextButton.disabled =
            currentEpisodeIndex === currentMovie.episodes.length - 1;

    }


    // สร้างรายการตอนภายใน Video Player
    function renderPlayerEpisodes(movie) {

        // ล้างรายการตอนเก่า
        playerEpisodeList.innerHTML = "";

        movie.episodes.forEach((episode, index) => {

            // กล่องรายการตอน
            const item = document.createElement("div");
            item.className = "player-episode-item";
            item.dataset.index = index;

            // หมายเลขตอน
            const number = document.createElement("span");
            number.className = "player-episode-number";
            number.textContent = index + 1;

            // Thumbnail
            const thumbnail = document.createElement("div");
            thumbnail.className = "player-episode-thumbnail";

            const image = document.createElement("img");
            image.src = movie.thumbnail;
            image.alt = episode.title;

            thumbnail.appendChild(image);

            // ข้อมูลตอน
            const info = document.createElement("div");
            info.className = "player-episode-info";

            const title = document.createElement("h4");
            title.textContent = episode.title;

            const description = document.createElement("p");
            description.textContent = episode.description;

            info.appendChild(title);
            info.appendChild(description);

            // รวมองค์ประกอบ
            item.appendChild(number);
            item.appendChild(thumbnail);
            item.appendChild(info);

            playerEpisodeList.appendChild(item);

            // เมื่อคลิกเลือกตอน
            item.addEventListener("click", () => {

                playEpisode(index);

                // ปิดแผงรายการตอน
                playerEpisodePanel.classList.remove("active");

                // แสดง Controls กลับมา
                showControls();

            });

        });

        // อัปเดตตอนที่กำลังรับชม
        updateCurrentEpisode();

    }


    // ไฮไลต์ตอนที่กำลังรับชม
    function updateCurrentEpisode() {

        const items = playerEpisodeList.querySelectorAll(
            ".player-episode-item"
        );

        items.forEach((item, index) => {

            item.classList.toggle(
                "current",
                index === currentEpisodeIndex
            );

        });

    }


    // OPEN VIDEO PLAYER
    function openVideoPlayer(movie, episode, index) {

        // หยุด Preview
        previewVideo.pause();

        // จดจำหนังเรื่องปัจจุบัน
        currentMovie = movie;

        // ตั้งชื่อหนัง
        playerTitle.textContent = currentMovieTitle;

        // สร้างรายการตอนภายใน Player
        renderPlayerEpisodes(movie);

        // ปิดแผงรายการตอนก่อนเริ่มรับชม
        playerEpisodePanel.classList.remove("active");

        // เปิด Player
        playerOverlay.classList.add("active");

        // ป้องกันการเลื่อนหน้าเว็บ
        document.body.style.overflow = "hidden";

        // เล่นตอนที่เลือก
        playEpisode(index);

    }




    function renderEpisodes(movie) {

        // ล้างรายการตอนเก่า
        episodeList.innerHTML = "";

        // สร้างรายการตอนใหม่
        movie.episodes.forEach((episode, index) => {

            const episodeItem = document.createElement("div");
            episodeItem.className = "episode-item";

            // หมายเลขตอน
            const number = document.createElement("span");
            number.className = "episode-number";
            number.textContent = index + 1;

            // ภาพ Thumbnail
            const thumbnail = document.createElement("div");
            thumbnail.className = "episode-thumbnail";

            const image = document.createElement("img");
            image.src = movie.thumbnail;
            image.alt = movie.description;

            thumbnail.appendChild(image);

            // ข้อมูลตอน
            const info = document.createElement("div");
            info.className = "episode-info";

            const infoTop = document.createElement("div");
            infoTop.className = "episode-info-top";

            const title = document.createElement("h4");
            title.textContent = episode.title;

            const duration = document.createElement("span");
            duration.textContent = episode.duration;

            const description = document.createElement("p");
            description.textContent = episode.description;

            infoTop.appendChild(title);
            infoTop.appendChild(duration);

            info.appendChild(infoTop);
            info.appendChild(description);

            // รวมองค์ประกอบ
            episodeItem.appendChild(number);
            episodeItem.appendChild(thumbnail);
            episodeItem.appendChild(info);

            episodeList.appendChild(episodeItem);

            // CLICK EPISODE
            episodeItem.addEventListener("click", () => {
                openVideoPlayer(movie, episode, index);
            });

        });

    }



    // OPEN MODAL
    function openEpisodeModal(title, image) {

        const movie = getMovie(title);

        if (!movie) {
            console.error("ไม่พบข้อมูลหนัง:", title);
            return;
        }

        currentMovieTitle = title;

        // หยุด Hero Video
        heroVideo.pause();

        // เปลี่ยนข้อมูลหนัง
        previewTitle.textContent = title;
        previewDescription.textContent = movie.description;

        renderEpisodes(movie);

        // เปลี่ยนภาพปก
        previewVideo.poster = image;

        // เปลี่ยนวิดีโอ Preview
        previewVideo.src = movie.preview;

        // ตั้งค่าเสียง
        previewVideo.muted = true;

        soundButton.innerHTML =
            '<img src="assets/img/mute.png" alt="ปิดเสียง">';

        // โหลดวิดีโอ
        previewVideo.load();

        // แสดง Modal
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";

        // เล่น Preview
        previewVideo.play().catch(error => {
            console.log("Video Error:", error);
        });

    }


    // CLOSE MODAL
    function closeEpisodeModal() {

        overlay.classList.remove("active");

        // หยุด Preview
        previewVideo.pause();

        document.body.style.overflow = "";

        // เล่น Hero อีกครั้งเมื่อยังอยู่ในหน้าจอ
        const heroPosition = hero.getBoundingClientRect();

        if (
            heroPosition.bottom > 0 &&
            heroPosition.top < window.innerHeight
        ) {

            heroVideo.play().catch(error => {
                console.log("ไม่สามารถเล่นวิดีโอได้:", error);
            });

        }

    }


    // HERO PLAY BUTTON
    heroPlayButton.addEventListener("click", () => {

        const title = document.querySelector(".hero-content h1").textContent.trim();
        const image = document.querySelector(".hero-poster").src;

        openEpisodeModal(title, image);

    });


    // MOVIE POSTERS
    // MOVIE POSTERS - EVENT DELEGATION
    document.addEventListener("click", event => {

        const card = event.target.closest(".movie-card");

        if (!card) return;

        const title = card.querySelector("h3").textContent.trim();
        const image = card.querySelector(".poster img").src;

        openEpisodeModal(title, image);

    });


    // CLOSE BUTTON
    closeButton.addEventListener("click", closeEpisodeModal);

    // BACK TO EPISODE SELECTION
    playerBackButton.addEventListener("click", () => {

        // ปิด Player
        playerOverlay.classList.remove("active");

        // หยุดวิดีโอ Player
        playerVideo.pause();

        // กลับมาเล่น Preview
        previewVideo.play().catch(error => {
            console.log("Preview Error:", error);
        });

    });


    // CLICK OUTSIDE MODAL
    overlay.addEventListener("click", event => {

        if (event.target === overlay) {
            closeEpisodeModal();
        }

    });


    // ESC KEY
    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            overlay.classList.contains("active")
        ) {
            closeEpisodeModal();
        }

    });


    // PREVIEW SOUND
    soundButton.addEventListener("click", () => {

        previewVideo.muted = !previewVideo.muted;

        if (previewVideo.muted) {

            soundButton.innerHTML =
                '<img src="assets/img/mute.png" alt="ปิดเสียง">';

        } else {

            soundButton.innerHTML =
                '<img src="assets/img/open.png" alt="เปิดเสียง">';

        }

    });



    // PLAYER PLAY / PAUSE
    // PLAYER PLAY / PAUSE

    // ตรวจสอบสถานะวิดีโอ
    function updatePlayButton() {
        if (playerVideo.paused || playerVideo.ended) {
            playerPlayButton.textContent = "▶";
        } else {
            playerPlayButton.textContent = "⏸";
        }
    }

    // เมื่อกดปุ่ม Play / Pause
    playerPlayButton.addEventListener("click", () => {

        if (playerVideo.paused) {

            playerVideo.play().catch(error => {
                console.log("Play Error:", error);
            });

        } else {

            playerVideo.pause();

        }

    });

    // เมื่อวิดีโอเริ่มเล่น
    playerVideo.addEventListener("play", updatePlayButton);

    // เมื่อวิดีโอหยุด
    playerVideo.addEventListener("pause", updatePlayButton);

    // เมื่อวิดีโอเล่นจบ
    playerVideo.addEventListener("ended", updatePlayButton);


    // PREVIOUS EPISODE
    playerPrevButton.addEventListener("click", () => {

        playEpisode(currentEpisodeIndex - 1);

    });


    // NEXT EPISODE
    playerNextButton.addEventListener("click", () => {

        playEpisode(currentEpisodeIndex + 1);

    });


    // FULLSCREEN CONTROLS AUTO HIDE

    // แสดง Controls และเริ่มนับเวลาซ่อน
    function showControls() {

        // ยกเลิก Timer เดิม
        clearTimeout(controlsTimeout);

        // แสดง Controls
        playerOverlay.classList.remove("controls-hidden");

        // ทำงานเฉพาะตอน Fullscreen
        if (document.fullscreenElement !== playerOverlay) return;

        // ซ่อน Controls หลังไม่มีการใช้งาน 3 วินาที
        controlsTimeout = setTimeout(() => {

            playerOverlay.classList.add("controls-hidden");

        }, 3000);

    }

    // เมื่อขยับเมาส์
    playerOverlay.addEventListener("pointermove", () => {

        showControls();

    });

    // เมื่อคลิกหรือแตะหน้าจอ
    playerOverlay.addEventListener("pointerdown", () => {

        showControls();

    });

    // เมื่อกดคีย์บอร์ด
    document.addEventListener("keydown", () => {

        if (document.fullscreenElement === playerOverlay) {

            showControls();

        }

    });

    // PLAYER EPISODE SELECTOR

    // เปิด / ปิดรายการตอน
    playerEpisodesButton.addEventListener("click", () => {

        playerEpisodePanel.classList.toggle("active");

        showControls();

    });

    // ปิดรายการตอน
    playerEpisodeClose.addEventListener("click", () => {

        playerEpisodePanel.classList.remove("active");

        showControls();

    });



    // FULLSCREEN

    // กดปุ่ม Fullscreen
    playerFullscreenButton.addEventListener("click", async () => {

        try {

            if (!document.fullscreenElement) {

                // ขยาย Player เต็มหน้าจอ
                await playerOverlay.requestFullscreen();

            } else {

                // ออกจาก Fullscreen
                await document.exitFullscreen();

            }

        } catch (error) {

            console.log("Fullscreen Error:", error);

        }

    });


    // ตรวจสอบสถานะ Fullscreen
    // ตรวจสอบสถานะ Fullscreen
    document.addEventListener("fullscreenchange", () => {

        if (document.fullscreenElement === playerOverlay) {

            // เข้า Fullscreen
            playerFullscreenButton.textContent = "⛶";

            // แสดง Controls และเริ่มนับเวลา
            showControls();

        } else {

            // ออกจาก Fullscreen
            playerFullscreenButton.textContent = "⛶";

            // ยกเลิก Timer
            clearTimeout(controlsTimeout);

            // แสดง Controls กลับมาตามปกติ
            playerOverlay.classList.remove("controls-hidden");

        }

    });


}
