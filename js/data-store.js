
import { movieData } from "./movie-data.js";

// ชื่อพื้นที่จัดเก็บข้อมูล
const STORAGE_KEY = "maxMovieData";

// กำหนดหมวดหมู่ให้หนังเดิม
const movieCategories = {
    "Spider-Man: Brand New Day": "ถูกใจคุณแน่",
    "Iron Man": "ถูกใจคุณแน่",
    "Demon Slayer": "ถูกใจคุณแน่",
    "Dragonball Super": "ถูกใจคุณแน่",
    "Sword Art Online": "ถูกใจคุณแน่",
    "ล่าหยก": "ถูกใจคุณแน่",

    "SPY x FAMILY": "อนิเมะ",
    "Haikyuu!!": "อนิเมะ",
    "Jujutsu Kaisen (มหาเวทย์ผนึกมาร)": "อนิเมะ",
    "Frieren: Beyond Journey's End": "อนิเมะ",
    "Solo Leveling": "อนิเมะ"
};

// สร้างข้อมูลเริ่มต้น
function createDefaultData() {

    // คัดลอกข้อมูลหนังเดิม
    const movies = JSON.parse(JSON.stringify(movieData));

    // เพิ่มหมวดหมู่ให้หนังแต่ละเรื่อง
    Object.entries(movies).forEach(([title, movie]) => {
        movie.category = movieCategories[title] || "";
    });

    // เพิ่มข้อมูลสำหรับ Hero
    movies["BLEACH"].heroSubtitle = "เทพมรณะ";

    movies["BLEACH"].heroDescription =
        "การเดินทางของ คุโรซากิ อิจิโกะ เด็กหนุ่มผู้ได้รับพลังยมทูตโดยบังเอิญ ก่อนจะค้นพบความจริงว่าตัวเองคือศูนย์รวมสายเลือดของทุกเผ่าพันธุ์ และต้องก้าวขึ้นมาปกป้องสมดุลของทั้งสามโลก";

    return {
        movies: movies,

        heroTitle: "BLEACH",

        hero: {
            subtitle: movies["BLEACH"].heroSubtitle,
            description: movies["BLEACH"].heroDescription,
            banner: movies["BLEACH"].thumbnail,
            video: movies["BLEACH"].preview
        }
    };
}

// อ่านข้อมูล
export function loadAppData() {

    try {

        const savedData = localStorage.getItem(STORAGE_KEY);

        // ถ้ายังไม่มีข้อมูล ให้สร้างข้อมูลเริ่มต้น
        if (!savedData) {

            const defaultData = createDefaultData();

            saveAppData(defaultData);

            return defaultData;
        }

        const data = JSON.parse(savedData);

        // ตรวจสอบข้อมูลเบื้องต้น
        if (!data || !data.movies || typeof data.movies !== "object") {
            throw new Error("รูปแบบข้อมูลไม่ถูกต้อง");
        }

        // รองรับข้อมูล LocalStorage เวอร์ชันเก่า
        if (!data.hero) {

            const movie = data.movies[data.heroTitle] || {};

            data.hero = {
                subtitle: movie.heroSubtitle || movie.description || "",
                description: movie.heroDescription || movie.description || "",
                banner: movie.thumbnail || "",
                video: movie.preview || ""
            };

            saveAppData(data);
        }

        return data;

    } catch (error) {

        console.error("Data Store Error:", error);

        return createDefaultData();
    }
}

// บันทึกข้อมูล
export function saveAppData(data) {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

        return true;

    } catch (error) {

        console.error("Save Data Error:", error);

        return false;
    }
}

// ดึงข้อมูลหนังทั้งหมด
export function getMovies() {

    return loadAppData().movies;
}

// ดึงข้อมูลหนังเรื่องเดียว
export function getMovie(title) {

    const movies = getMovies();

    return movies[title] || null;
}

// ดึงชื่อหนังที่ใช้เป็น Hero
export function getHeroTitle() {

    return loadAppData().heroTitle;
}

// เปลี่ยนหนัง Hero
export function updateHeroTitle(title) {

    const data = loadAppData();

    if (!data.movies[title]) {
        return false;
    }

    data.heroTitle = title;

    return saveAppData(data);
}


// ดึงข้อมูล Hero ทั้งหมด
export function getHero() {

    const data = loadAppData();

    const movie = data.movies[data.heroTitle];

    return {
        title: data.heroTitle,
        subtitle: data.hero?.subtitle || "",
        description: data.hero?.description || "",
        banner: data.hero?.banner || movie?.thumbnail || "",
        video: data.hero?.video || movie?.preview || ""
    };
}


// บันทึกการตั้งค่า Hero
export function updateHero(heroData) {

    const data = loadAppData();

    if (!data.movies[heroData.title]) {
        return false;
    }

    data.heroTitle = heroData.title;

    data.hero = {
        subtitle: heroData.subtitle,
        description: heroData.description,
        banner: heroData.banner,
        video: heroData.video
    };

    return saveAppData(data);
}
