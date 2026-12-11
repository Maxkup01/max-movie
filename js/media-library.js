
export function initMediaLibrary() {

    const mediaContainer = document.getElementById("media-library-content");

    // โหลดข้อมูลจาก JSON
    async function loadMedia() {

        try {

            const response = await fetch("./media-list.json");

            if (!response.ok) {
                throw new Error("ไม่สามารถโหลด media-list.json ได้");
            }

            const mediaData = await response.json();

            // แสดงภาพ
            renderMedia(mediaData.images, "image");

            // แสดงวิดีโอ
            renderMedia(mediaData.videos, "video");

        } catch (error) {

            console.error("Media Library Error:", error);

            mediaContainer.innerHTML = `
                <p>ไม่สามารถโหลดรายการไฟล์ได้</p>
            `;

        }

    }

    // สร้างรายการไฟล์
    function renderMedia(files, type) {

        const section = document.createElement("div");

        section.className = "media-section";

        const title = document.createElement("h3");

        title.textContent = type === "image"
            ? "Images"
            : "Videos";

        section.appendChild(title);

        const grid = document.createElement("div");

        grid.className = "media-grid";

        files.forEach(path => {

            const fileName = path.split("/").pop();

            const extension = fileName.split(".").pop().toUpperCase();

            const card = document.createElement("div");

            card.className = "media-card";

            // Preview
            if (type === "image") {

                const img = document.createElement("img");

                img.src = path;
                img.alt = fileName;

                card.appendChild(img);

            } else {

                const video = document.createElement("video");

                video.src = path;
                video.controls = true;
                video.preload = "metadata";

                card.appendChild(video);

            }

            // ชื่อไฟล์
            const name = document.createElement("h4");

            name.textContent = fileName;

            // นามสกุล
            const ext = document.createElement("p");

            ext.textContent = `Type: ${extension}`;

            // Path
            const filePath = document.createElement("p");

            filePath.textContent = path;

            // ปุ่ม Copy Path
            const copyButton = document.createElement("button");

            copyButton.textContent = "คัดลอก Path";

            copyButton.addEventListener("click", async () => {

                try {

                    await navigator.clipboard.writeText(path);

                    copyButton.textContent = "คัดลอกแล้ว!";

                } catch (error) {

                    console.error("Copy Error:", error);

                    copyButton.textContent = "คัดลอกไม่สำเร็จ";

                }

            });

            card.appendChild(name);
            card.appendChild(ext);
            card.appendChild(filePath);
            card.appendChild(copyButton);

            grid.appendChild(card);

        });

        section.appendChild(grid);

        mediaContainer.appendChild(section);

    }

    // เริ่มโหลดข้อมูล
    loadMedia();

}
