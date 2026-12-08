
document.addEventListener("DOMContentLoaded", function () {

    const $ = (id) => document.getElementById(id);

    const DEFAULT_AVATAR =
        "https://placehold.co/150x150?text=You";

    let profile = JSON.parse(
        localStorage.getItem("myverseProfile")
    ) || {
        name: "Your Full Name",
        username: "yourusername",
        bio: "Welcome to my universe!",
        avatar: DEFAULT_AVATAR
    };

    let posts = JSON.parse(
        localStorage.getItem("myversePosts")
    ) || [];

    let stories = JSON.parse(
        localStorage.getItem("myverseStories")
    ) || [];

    function saveData() {
        try {
            localStorage.setItem(
                "myverseProfile",
                JSON.stringify(profile)
            );

            localStorage.setItem(
                "myversePosts",
                JSON.stringify(posts)
            );

            localStorage.setItem(
                "myverseStories",
                JSON.stringify(stories)
            );

            return true;
        } catch (error) {
            alert("Penyimpanan penuh. Coba gunakan gambar yang lebih kecil.");
            return false;
        }
    }

    function readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;

            reader.readAsDataURL(file);
        });
    }

    // PROFILE DISPLAY

    function renderProfile() {
        $("fullName").textContent = profile.name;
        $("username").textContent = "@" + profile.username;
        $("bio").textContent = profile.bio;
        $("profileAvatar").src = profile.avatar;

        $("postCount").textContent = posts.length;
    }

    // EDIT PROFILE

    $("editProfileBtn").addEventListener("click", function () {
        $("editName").value = profile.name;
        $("editUsername").value = profile.username;
        $("editBio").value = profile.bio;

        $("editModal").classList.add("active");
    });

    $("closeModal").addEventListener("click", function () {
        $("editModal").classList.remove("active");
    });

    $("editModal").addEventListener("click", function (event) {
        if (event.target === $("editModal")) {
            $("editModal").classList.remove("active");
        }
    });

    $("saveProfileBtn").addEventListener("click", async function () {
        const name = $("editName").value.trim();
        const username = $("editUsername").value
            .trim()
            .replace(/^@/, "")
            .replace(/\s/g, "");

        if (!name || !username) {
            alert("Nama lengkap dan username wajib diisi.");
            return;
        }

        profile.name = name;
        profile.username = username;
        profile.bio = $("editBio").value.trim();

        const avatarFile = $("editAvatar").files[0];

        if (avatarFile) {
            if (!avatarFile.type.startsWith("image/")) {
                alert("Pilih file gambar untuk foto profil.");
                return;
            }

            profile.avatar = await readFile(avatarFile);
        }

        if (saveData()) {
            renderProfile();
            $("editAvatar").value = "";
            $("editModal").classList.remove("active");
        }
    });

    //
document.addEventListener("DOMContentLoaded", function () {
    const commentHistory = document.getElementById("commentHistory");

    const comments = JSON.parse(
        localStorage.getItem("commentHistory") || "[]"
    );

    if (!commentHistory) return;

    if (comments.length === 0) {
        commentHistory.innerHTML = `
            <p class="empty-comment">
                You haven't commented on any stories yet.
            </p>
        `;
        return;
    }

    commentHistory.innerHTML = comments.map(comment => `
        <div class="comment-item">
            <div class="comment-info">
                <h3>${comment.storyTitle}</h3>
                <span>${comment.date}</span>
            </div>

            <p class="comment-text">${comment.text}</p>

            <a href="${comment.storyLink || '#'}" class="view-story">
                View Story
            </a>
        </div>
    `).join("");
});


    // DISPLAY POSTS

    function renderPosts() {
        const grid = $("postGrid");
        grid.innerHTML = "";

        if (posts.length === 0) {
            grid.innerHTML =
                '<p class="empty-post">You haven\'t posted anything yet.</p>';
            return;
        }

        posts.forEach(function (post) {
            const card = document.createElement("article");
            card.className = "post-card";

            if (post.image) {
                const img = document.createElement("img");
                img.src = post.image;
                img.alt = "Post image";
                card.appendChild(img);
            }

            const caption = document.createElement("div");
            caption.className = "post-caption";

            const text = document.createElement("p");
            text.textContent = post.caption;
            caption.appendChild(text);

            const date = document.createElement("div");
            date.className = "post-date";
            date.textContent = post.date;
            caption.appendChild(date);

            card.appendChild(caption);
            grid.appendChild(card);
        });
    }

    // ADD STORY

    $("storyInput").addEventListener("change", async function () {
        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/") &&
            !file.type.startsWith("video/")) {
            alert("Pilih gambar atau video untuk story.");
            return;
        }

        const story = {
            id: Date.now(),
            media: await readFile(file),
            type: file.type.startsWith("video/") ? "video" : "image",
            date: Date.now()
        };

        stories.unshift(story);

        if (saveData()) {
            renderStories();
        } else {
            stories.shift();
        }

        this.value = "";
    });

    // DISPLAY STORIES

    function renderStories() {
        const list = $("storyList");

        list.innerHTML = `
            <label class="story-add">
                <input type="file" id="storyInput"
                    accept="image/*,video/*" hidden>
                <span class="add-icon">+</span>
                <small>Add Story</small>
            </label>
        `;

        stories.forEach(function (story) {
            const item = document.createElement("div");
            item.className = "story-item";

            let thumbnail;

            if (story.type === "video") {
                thumbnail = document.createElement("div");
                thumbnail.className = "story-thumbnail";
                thumbnail.style.display = "flex";
                thumbnail.style.alignItems = "center";
                thumbnail.style.justifyContent = "center";
                thumbnail.textContent = "▶";
            } else {
                thumbnail = document.createElement("img");
                thumbnail.src = story.media;
                thumbnail.className = "story-thumbnail";
                thumbnail.alt = "Story";
            }

            const label = document.createElement("small");
            label.textContent = "Your Story";

            item.appendChild(thumbnail);
            item.appendChild(label);

            item.addEventListener("click", function () {
                openStory(story);
            });

            list.appendChild(item);
        });

        // Reconnect input setelah daftar story dirender
        $("storyInput").addEventListener("change", addStory);
    }

    async function addStory() {
        const file = this.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/") &&
            !file.type.startsWith("video/")) {
            alert("Pilih gambar atau video untuk story.");
            return;
        }

        const story = {
            id: Date.now(),
            media: await readFile(file),
            type: file.type.startsWith("video/") ? "video" : "image",
            date: Date.now()
        };

        stories.unshift(story);

        if (saveData()) {
            renderStories();
        } else {
            stories.shift();
        }
    }

    function openStory(story) {
        const viewer = $("storyViewer");
        const content = $("storyContent");

        content.innerHTML = "";

        let media;

        if (story.type === "video") {
            media = document.createElement("video");
            media.src = story.media;
            media.controls = true;
            media.autoplay = true;
        } else {
            media = document.createElement("img");
            media.src = story.media;
            media.alt = "Your story";
        }

        content.appendChild(media);
        viewer.classList.add("active");
    }

    $("closeStory").addEventListener("click", function () {
        $("storyViewer").classList.remove("active");
        $("storyContent").innerHTML = "";
    });

    // INITIAL DISPLAY

    renderProfile();
    renderPosts();
    renderStories();

});
