function createEpisodes(movieName) {
    return [
        {
            title: "ตอนที่ 1 — จุดเริ่มต้น",
            duration: "24 นาที",
            description: `เริ่มต้นเรื่องราวของ ${movieName}`
        },
        {
            title: "ตอนที่ 2 — การเดินทาง",
            duration: "24 นาที",
            description: `การผจญภัยของ ${movieName} ดำเนินต่อไป`
        }
    ];
}

export const movieData = {


    "BLEACH": {
        description: "เทพมรณะ",
        preview: "assets/video/bleach-hero.mp4",
        thumbnail: "assets/img/banner/bleach02.png",

        episodes: [
            {
                title: "วันที่ผมกลายเป็นยมทูต",
                duration: "24 นาที",
                description: "คุโรซากิ อิจิโกะ เด็กหนุ่มผู้สามารถมองเห็นวิญญาณ ได้พบกับคุจิกิ ลูเคีย ยมทูตหญิงที่กำลังต่อสู้กับฮอลโลว์ เมื่อครอบครัวของเขาตกอยู่ในอันตราย อิจิโกะจึงตัดสินใจรับพลังยมทูตมาเพื่อปกป้องทุกคน",
                video: "assets/video/bleach-hero.mp4"
            },
            {
                title: "หน้าที่ของยมทูต",
                duration: "24 นาที",
                description: "หลังจากได้รับพลังยมทูต อิจิโกะพบว่าลูเคียสูญเสียพลังของตัวเองไป เขาจึงต้องรับหน้าที่จัดการฮอลโลว์ในเมืองคาราคุระแทนเธอ แม้ในตอนแรกจะไม่เต็มใจ แต่สุดท้ายเขาก็ยอมรับหน้าที่นี้",
                video: "assets/video/Demon-Slayer-hero.mp4"
            },
            {
                title: "ความปรารถนาของพี่ชายและน้องสาว",
                duration: "24 นาที",
                description: "อิจิโกะพบว่าวิญญาณของพี่ชายโอริฮิเมะ อิโนะอุเอะ กลายเป็นฮอลโลว์และกำลังตามรังควานน้องสาวของตน เหตุการณ์นี้ทำให้อิจิโกะต้องเผชิญกับความจริงเกี่ยวกับหน้าที่ของยมทูต",
                video: "assets/video/Demon-Slayer-hero.mp4"
            },
            {
                title: "นกแก้วต้องคำสาป",
                duration: "24 นาที",
                description: "ซาโดะ ยาสึโทระ หรือแชด ได้รับนกแก้วที่มีวิญญาณของเด็กชายชื่อชิบาตะ ยูอิจิอาศัยอยู่ภายใน แต่เบื้องหลังความโชคร้ายของผู้ครอบครองนกตัวนี้กลับมีฮอลโลว์ที่กำลังตามล่าวิญญาณเด็กชายอยู่",
                video: "assets/video/Frieren-hero.mp4"
            },
            {
                title: "จงต่อยศัตรูที่มองไม่เห็น!",
                duration: "24 นาที",
                description: "แชดต้องเผชิญหน้ากับฮอลโลว์ที่ตัวเองมองไม่เห็น โดยมีลูเคียคอยช่วยเหลือ ก่อนที่อิจิโกะจะเข้ามาร่วมต่อสู้และเปิดเผยความจริงเบื้องหลังคำสาปของนกแก้ว",
                video: "assets/video/Haikyuu-hero.mp4"
            },
            {
                title: "การต่อสู้จนถึงที่สุด! อิจิโกะปะทะอิจิโกะ",
                duration: "24 นาที",
                description: "ลูเคียซื้อยาเม็ดวิญญาณจากร้านอุราฮาระเพื่อให้อิจิโกะสามารถออกปฏิบัติหน้าที่ได้ แต่สิ่งที่อยู่ภายในกลับเป็นวิญญาณเทียมที่เข้ายึดครองร่างของเขาและสร้างความวุ่นวายไปทั่ว",
                video: "assets/video/iron-man-hero.mp4"
            },
            {
                title: "ทักทายจากสิงโตตุ๊กตา",
                duration: "24 นาที",
                description: "อิจิโกะต้องรับมือกับวิญญาณเทียมที่ยึดร่างของเขา ก่อนที่ทั้งสองจะต้องร่วมมือกันต่อสู้กับฮอลโลว์ หลังจากเหตุการณ์สงบลง วิญญาณตนนั้นก็ได้ร่างใหม่เป็นตุ๊กตาสิงโตที่มีชื่อว่าคอน",
                video: "assets/video/Jujutsu-Kaisen-hero.mp4"
            },
            {
                title: "วันที่ 17 มิถุนายน ความทรงจำในสายฝน",
                duration: "24 นาที",
                description: "ในวันครบรอบการเสียชีวิตของแม่ อิจิโกะและครอบครัวเดินทางไปเยี่ยมหลุมศพ แต่การมาเยือนครั้งนี้กลับต้องเผชิญหน้ากับยมทูตที่ถูกส่งมาตามตัวลูเคีย พร้อมกับฮอลโลว์ขนาดใหญ่ที่ปรากฏตัวขึ้น",
                video: "assets/video/Pursuit-of-Jade-hero.mp4"
            },
            {
                title: "ศัตรูที่ไม่อาจเอาชนะ",
                duration: "24 นาที",
                description: "อิจิโกะเผชิญหน้ากับฮอลโลว์ที่มีความเกี่ยวข้องกับการเสียชีวิตของแม่ในอดีต ความโกรธและความเจ็บปวดทำให้เขาต่อสู้อย่างสุดกำลัง แต่ศัตรูกลับสามารถหลบหนีไปได้",
                video: "assets/video/SAO-hero.mp4"
            },
            {
                title: "บุกตะลุยสถานที่ศักดิ์สิทธิ์!",
                duration: "24 นาที",
                description: "ดอน คานอนจิ พิธีกรรายการโทรทัศน์ชื่อดังที่อ้างว่าสามารถปราบวิญญาณได้ ได้ทำให้วิญญาณดวงหนึ่งกลายเป็นฮอลโลว์โดยไม่ตั้งใจ อิจิโกะจึงต้องเข้ามาจัดการสถานการณ์และช่วยให้คานอนจิเข้าใจความผิดพลาดของตัวเอง",
                video: "assets/video/Solo-Leveling-hero.mp4"
            }
        ]
    },


    "Spider-Man: Brand New Day": {
        description: "Spider-Man",
        preview: "assets/video/Spider-Man-hero.mp4",
        thumbnail: "assets/img/banner/Spider-Man.png",
        episodes: createEpisodes("Spider-Man")
    },

    "Iron Man": {
        description: "Iron Man",
        preview: "assets/video/iron-man-hero.mp4",
        thumbnail: "assets/img/banner/iron-man.png",
        episodes: createEpisodes("Iron Man")
    },

    "Demon Slayer": {
        description: "ดาบพิฆาตอสูร",
        preview: "assets/video/Demon-Slayer-hero.mp4",
        thumbnail: "assets/img/banner/Demon-Slayer.png",
        episodes: createEpisodes("ดาบพิฆาตอสูร")
    },

    "Dragonball Super": {
        description: "Dragonball Super",
        preview: "assets/video/Dragonball-hero.mp4",
        thumbnail: "assets/img/banner/dragonball.png",
        episodes: createEpisodes("Dragonball Super")
    },

    "Sword Art Online": {
        description: "SAO",
        preview: "assets/video/SAO-hero.mp4",
        thumbnail: "assets/img/banner/sao.png",
        episodes: createEpisodes("SAO")
    },

    "ล่าหยก": {
        description: "Pursuit of Jade",
        preview: "assets/video/Pursuit-of-Jade-hero.mp4",
        thumbnail: "assets/img/banner/Pursuit-of-Jade.png",
        episodes: createEpisodes("Pursuit of Jade")
    },

    "SPY x FAMILY": {
        description: "SPY x FAMILY",
        preview: "assets/video/SPY-hero.mp4",
        thumbnail: "assets/img/banner/spy.png",
        episodes: createEpisodes("SPY x FAMILY")
    },

    "Haikyuu!!": {
        description: "Haikyuu",
        preview: "assets/video/Haikyuu-hero.mp4",
        thumbnail: "assets/img/banner/Haikyuu.png",
        episodes: createEpisodes("Haikyuu")
    },

    "Jujutsu Kaisen (มหาเวทย์ผนึกมาร)": {
        description: "มหาเวทย์ผนึกมาร",
        preview: "assets/video/Jujutsu-Kaisen-hero.mp4",
        thumbnail: "assets/img/banner/Jujutsu.png",
        episodes: createEpisodes("มหาเวทย์ผนึกมาร")
    },

    "Frieren: Beyond Journey's End": {
        description: "คำอธิษฐานในวันที่จากลา",
        preview: "assets/video/Frieren-hero.mp4",
        thumbnail: "assets/img/banner/Frieren.png",
        episodes: createEpisodes("คำอธิษฐานในวันที่จากลา")
    },

    "Solo Leveling": {
        description: "Solo Leveling",
        preview: "assets/video/Solo-Leveling-hero.mp4",
        thumbnail: "assets/img/banner/Solo_Leveling.png",
        episodes: createEpisodes("Solo Leveling")
    }

};
