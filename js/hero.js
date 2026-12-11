import { getHero } from "./data-store.js";
export function initHero() {

    // ELEMENTS

    // ELEMENTS
    const hero = document.querySelector(".hero");
    const heroVideo = document.getElementById("hero-video");
    const soundButton = document.getElementById("sound-btn");

    const profileScreen = document.getElementById("profile-screen");
    const profileSelect = document.getElementById("profile-select");

    const heroPoster = document.querySelector(".hero-poster");

    const heroTitle = hero.querySelector(".hero-content h1");
    const heroSubtitle = hero.querySelector(".hero-content h2");
    const heroDescription = hero.querySelector(".hero-content p");

    const heroVideoSource = heroVideo.querySelector("source");


    // LOAD HERO DATA
    const heroData = getHero();

    // เปลี่ยนข้อมูลข้อความ
    heroTitle.textContent = heroData.title;
    heroSubtitle.textContent = heroData.subtitle;
    heroDescription.textContent = heroData.description;

    // เปลี่ยนภาพ Banner
    if (heroData.banner) {
        heroPoster.src = heroData.banner;
    }

    // เปลี่ยนวิดีโอ
    if (heroData.video) {
        heroVideoSource.src = heroData.video;
        heroVideo.load();
    }

    // SETTINGS
    heroVideo.volume = 0.3;

    // SOUND ICON
    function updateSoundIcon() {

        if (heroVideo.muted) {
            soundButton.innerHTML =
                '<img src="assets/img/mute.png" alt="ปิดเสียง">';
        } else {
            soundButton.innerHTML =
                '<img src="assets/img/open.png" alt="เปิดเสียง">';
        }

    }

    // PROFILE SELECTION
    let profileChosen = false;

    profileSelect.addEventListener("click", () => {

        profileScreen.classList.add("is-hidden");

        profileChosen = true;

        heroVideo.muted = false;

        hero.classList.add("video-active");

        heroVideo.play().catch(error => {
            console.log("ไม่สามารถเล่นวิดีโอได้:", error);
        });

        updateSoundIcon();

    });

    // SOUND BUTTON
    soundButton.addEventListener("click", () => {

        heroVideo.muted = !heroVideo.muted;

        updateSoundIcon();

    });

    // HERO SCROLL DETECTION
    const heroObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                // Hero กลับเข้ามาในหน้าจอ
                if (profileChosen) {

                    hero.classList.add("video-active");

                    heroVideo.play().catch(error => {
                        console.log("ไม่สามารถเล่นวิดีโอได้:", error);
                    });

                }

            } else {

                // Hero ออกจากหน้าจอ
                hero.classList.remove("video-active");

                heroVideo.pause();

            }

        });

    }, {
        threshold: 0.2
    });

    heroObserver.observe(hero);

}
