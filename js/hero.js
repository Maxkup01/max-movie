
export function initHero() {

    // ELEMENTS
    const hero = document.querySelector(".hero");
    const heroVideo = document.getElementById("hero-video");
    const soundButton = document.getElementById("sound-btn");

    const profileScreen = document.getElementById("profile-screen");
    const profileSelect = document.getElementById("profile-select");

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
