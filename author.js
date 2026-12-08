
// =====================================
// MYVERSE AUTHOR MODE
// =====================================

// MAIN ELEMENTS

const createStorySection = document.getElementById("createStorySection");
const openCreateForm = document.getElementById("openCreateForm");
const emptyCreateBtn = document.getElementById("emptyCreateBtn");
const closeCreateForm = document.getElementById("closeCreateForm");

const formatPicker = document.getElementById("formatPicker");
const storyEditor = document.getElementById("storyEditor");
const backToFormats = document.getElementById("backToFormats");

const storyList = document.getElementById("storyList");
const totalStories = document.getElementById("totalStories");

const socialPhotosInput = document.getElementById("socialPhotos");
const socialPhotoPreview = document.getElementById("socialPhotoPreview");

const mixedPhotoInput = document.getElementById("mixedPhotoInput");
const mixedSlideList = document.getElementById("mixedSlideList");

let stories = [];

try {
    stories = JSON.parse(localStorage.getItem("myverseStories")) || [];
} catch (error) {
    stories = [];
}

let currentFilter = "all";
let currentFormat = "";
let socialPhotos = [];
let mixedSlides = [];

// =====================================
// OPEN / CLOSE CREATE STORY
// =====================================

function showCreateForm() {
    createStorySection.classList.add("show");
    formatPicker.hidden = false;
    storyEditor.hidden = true;

    createStorySection.scrollIntoView({ behavior: "smooth" });
}

function hideCreateForm() {
    createStorySection.classList.remove("show");
}

openCreateForm.addEventListener("click", showCreateForm);
emptyCreateBtn.addEventListener("click", showCreateForm);
closeCreateForm.addEventListener("click", hideCreateForm);

// =====================================
// SELECT STORY FORMAT
// =====================================

const formatDetails = {
    social: {
        label: "SOCIAL MEDIA STORY",
        title: "Create a Social Media Post"
    },
    narrative: {
        label: "NARRATIVE STORY",
        title: "Write Your Narrative"
    },
    mixed: {
        label: "MIXED STORY",
        title: "Create a Mixed Story"
    }
};

document.querySelectorAll(".format-card").forEach(card => {
    card.addEventListener("click", function() {
        currentFormat = this.dataset.format;

        formatPicker.hidden = true;
        storyEditor.hidden = false;

        document.getElementById("selectedFormatLabel").textContent =
            formatDetails[currentFormat].label;

        document.getElementById("selectedFormatTitle").textContent =
            formatDetails[currentFormat].title;

        document.querySelectorAll(".format-editor").forEach(editor => {
            editor.hidden = true;
        });

        document.getElementById(currentFormat + "Editor").hidden = false;
    });
});

backToFormats.addEventListener("click", function() {
    storyEditor.hidden = true;
    formatPicker.hidden = false;
});

// =====================================
// NARRATIVE PAPER STYLE
// =====================================

const narrativeBackground = document.getElementById("narrativeBackground");
const narrativeContent = document.getElementById("narrativeContent");

narrativeBackground.addEventListener("change", function() {
    narrativeContent.className =
        "narrative-writing-area " + this.value;
});

// =====================================
// SOCIAL MEDIA PHOTO UPLOAD
// =====================================

function readImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Image could not be read"));

        reader.readAsDataURL(file);
    });
}

socialPhotosInput.addEventListener("change", async function() {
    const files = Array.from(this.files);

    for (const file of files) {
        if (!file.type.startsWith("image/")) continue;

        try {
            const imageData = await readImage(file);
            socialPhotos.push(imageData);
        } catch (error) {
            alert("One of the images could not be uploaded.");
        }
    }

    renderSocialPhotos();
    this.value = "";
});

function renderSocialPhotos() {
    socialPhotoPreview.innerHTML = socialPhotos.map((photo, index) => `
        <div class="photo-preview-item">
            <img src="${photo}" alt="Uploaded photo">
            <button type="button" data-remove-social="${index}">×</button>
        </div>
    `).join("");
}

socialPhotoPreview.addEventListener("click", function(event) {
    const button = event.target.closest("[data-remove-social]");
    if (!button) return;

    const index = Number(button.dataset.removeSocial);
    socialPhotos.splice(index, 1);

    renderSocialPhotos();
});

// =====================================
// MIXED STORY - ADD SLIDES
// =====================================

document.getElementById("addMixedPhoto").addEventListener("click", function() {
    mixedPhotoInput.click();
});

document.getElementById("addMixedText").addEventListener("click", function() {
    mixedSlides.push({
        type: "text",
        content: ""
    });

    renderMixedSlides();
});

mixedPhotoInput.addEventListener("change", async function() {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image file.");
        this.value = "";
        return;
    }

    try {
        const imageData = await readImage(file);

        mixedSlides.push({
            type: "photo",
            content: imageData
        });

        renderMixedSlides();
    } catch (error) {
        alert("The image could not be uploaded.");
    }

    this.value = "";
});

// =====================================
// DISPLAY MIXED SLIDES
// =====================================

function renderMixedSlides() {
    if (mixedSlides.length === 0) {
        mixedSlideList.innerHTML = `
            <div class="mixed-empty">
                Your slides will appear here.
            </div>
        `;
        return;
    }

    mixedSlideList.innerHTML = mixedSlides.map((slide, index) => `
        <div class="mixed-slide" data-slide-index="${index}">

            <div class="mixed-slide-top">
                <strong>
                    ${slide.type === "photo" ? "Photo Slide" : "Narrative Slide"}
                    ${index + 1}
                </strong>

                <div class="mixed-slide-controls">
                    <button type="button" data-move-up="${index}"
                        ${index === 0 ? "disabled" : ""}>↑</button>

                    <button type="button" data-move-down="${index}"
                        ${index === mixedSlides.length - 1 ? "disabled" : ""}>↓</button>

                    <button type="button" data-delete-slide="${index}">×</button>
                </div>
            </div>

            ${
                slide.type === "photo"
                ? `<img src="${slide.content}" alt="Mixed story photo">`
                : `<textarea data-text-slide="${index}"
                    placeholder="Write your narrative here...">${escapeHTML(slide.content)}</textarea>`
            }

        </div>
    `).join("");
}

// Update narrative slide text without refreshing the editor
mixedSlideList.addEventListener("input", function(event) {
    const textarea = event.target.closest("[data-text-slide]");
    if (!textarea) return;

    const index = Number(textarea.dataset.textSlide);
    mixedSlides[index].content = textarea.value;
});

// Mixed slide controls
mixedSlideList.addEventListener("click", function(event) {
    const upButton = event.target.closest("[data-move-up]");
    const downButton = event.target.closest("[data-move-down]");
    const deleteButton = event.target.closest("[data-delete-slide]");

    if (upButton) {
        const index = Number(upButton.dataset.moveUp);

        if (index > 0) {
            [mixedSlides[index - 1], mixedSlides[index]] =
                [mixedSlides[index], mixedSlides[index - 1]];

            renderMixedSlides();
        }
    }

    if (downButton) {
        const index = Number(downButton.dataset.moveDown);

        if (index < mixedSlides.length - 1) {
            [mixedSlides[index + 1], mixedSlides[index]] =
                [mixedSlides[index], mixedSlides[index + 1]];

            renderMixedSlides();
        }
    }

    if (deleteButton) {
        const index = Number(deleteButton.dataset.deleteSlide);
        mixedSlides.splice(index, 1);
        renderMixedSlides();
    }
});

// =====================================
// SAVE STORY
// =====================================

function saveStory(status) {
    const title = document.getElementById("storyTitle").value.trim();
    const description = document.getElementById("storyDescription").value.trim();
    const genre = document.getElementById("storyGenre").value;

    if (!currentFormat) {
        alert("Please choose a story format.");
        return;
    }

    if (!title || !description || !genre) {
        alert("Please complete the story title, description, and genre.");
        return;
    }

    let content = {};

    if (currentFormat === "social") {
        if (socialPhotos.length === 0) {
            alert("Please upload at least one photo.");
            return;
        }

        content = {
            photos: [...socialPhotos],
            caption: document.getElementById("socialCaption").value.trim()
        };
    }

    if (currentFormat === "narrative") {
        const text = narrativeContent.value.trim();

        if (!text) {
            alert("Please write your story first.");
            return;
        }

        content = {
            text: text,
            background: narrativeBackground.value
        };
    }

    if (currentFormat === "mixed") {
        if (mixedSlides.length === 0) {
            alert("Please add at least one photo or narrative slide.");
            return;
        }

        const hasEmptyText = mixedSlides.some(slide =>
            slide.type === "text" && !slide.content.trim()
        );

        if (hasEmptyText) {
            alert("Please complete or remove empty narrative slides.");
            return;
        }

        content = {
            slides: [...mixedSlides]
        };
    }

    const newStory = {
        id: Date.now(),
        title,
        description,
        genre,
        format: currentFormat,
        content,
        status,
        createdAt: new Date().toISOString()
    };

    stories.push(newStory);

    try {
        localStorage.setItem("myverseStories", JSON.stringify(stories));
    } catch (error) {
        stories.pop();
        alert("Your story could not be saved. The browser may be out of storage space. Try using smaller images.");
        return;
    }

    resetStoryEditor();
    renderStories();

    alert(status === "published"
        ? "Your story has been published!"
        : "Your story has been saved as a draft!");
}

// =====================================
// SAVE AS DRAFT / PUBLISH
// =====================================

document.getElementById("saveDraftBtn").addEventListener("click", function() {
    saveStory("draft");
});

document.getElementById("publishStoryBtn").addEventListener("click", function() {
    saveStory("published");
});

// =====================================
// RESET EDITOR
// =====================================

function resetStoryEditor() {
    document.getElementById("storyTitle").value = "";
    document.getElementById("storyDescription").value = "";
    document.getElementById("storyGenre").value = "";

    document.getElementById("socialCaption").value = "";
    document.getElementById("narrativeContent").value = "";
    document.getElementById("narrativeBackground").value = "plain";

    narrativeContent.className = "narrative-writing-area plain";

    socialPhotos = [];
    mixedSlides = [];

    renderSocialPhotos();
    renderMixedSlides();

    currentFormat = "";
    storyEditor.hidden = true;
    formatPicker.hidden = false;
    hideCreateForm();
}

// =====================================
// DISPLAY STORIES
// =====================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

function renderStories() {
    const filteredStories = stories.filter(story => {
        return currentFilter === "all" || story.status === currentFilter;
    });

    totalStories.textContent = stories.length;

    if (filteredStories.length === 0) {
        storyList.innerHTML = `
            <div class="empty-stories">
                <span>✧</span>
                <h3>No stories found</h3>
                <p>Start creating your first MYVERSE story!</p>
                <button class="create-story-btn" id="emptyCreateBtn">
                    Create Your First Story
                </button>
            </div>
        `;

        document.getElementById("emptyCreateBtn")
            .addEventListener("click", showCreateForm);

        return;
    }

    storyList.innerHTML = filteredStories.map(story => {
        let cover = "";

        if (story.format === "social") {
            cover = story.content.photos?.[0] || "";
        }

        if (story.format === "mixed") {
            cover = story.content.slides?.find(slide =>
                slide.type === "photo"
            )?.content || "";
        }

        const formatName = {
            social: "Social Media",
            narrative: "Narrative",
            mixed: "Mixed Story"
        }[story.format] || "Story";

        return `
            <div class="story-card">
                ${
                    cover
                    ? `<img class="story-cover" src="${cover}" alt="Story cover">`
                    : `<div class="story-cover story-no-cover">✧</div>`
                }

                <div class="story-info">
                    <span class="story-status">
                        ${story.status === "published" ? "Published" : "Draft"}
                    </span>

                    <h3>${escapeHTML(story.title)}</h3>
                    <p>${escapeHTML(story.description)}</p>
                    <p>${formatName} · ${escapeHTML(story.genre)}</p>

                    <div class="story-actions">
                        ${
                            story.status === "draft"
                            ? `<button data-publish-story="${story.id}">Publish</button>`
                            : `<button data-unpublish-story="${story.id}">Unpublish</button>`
                        }

                        <button data-delete-story="${story.id}">Delete</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// =====================================
// STORY ACTIONS
// =====================================

storyList.addEventListener("click", function(event) {
    const publishButton = event.target.closest("[data-publish-story]");
    const unpublishButton = event.target.closest("[data-unpublish-story]");
    const deleteButton = event.target.closest("[data-delete-story]");

    if (publishButton) {
        updateStoryStatus(Number(publishButton.dataset.publishStory), "published");
    }

    if (unpublishButton) {
        updateStoryStatus(Number(unpublishButton.dataset.unpublishStory), "draft");
    }

    if (deleteButton) {
        const id = Number(deleteButton.dataset.deleteStory);

        if (confirm("Are you sure you want to delete this story?")) {
            stories = stories.filter(story => story.id !== id);
            saveStoriesToStorage();
            renderStories();
        }
    }
});

function updateStoryStatus(id, status) {
    stories = stories.map(story =>
        story.id === id ? { ...story, status } : story
    );

    saveStoriesToStorage();
    renderStories();
}

function saveStoriesToStorage() {
    try {
        localStorage.setItem("myverseStories", JSON.stringify(stories));
    } catch (error) {
        alert("Could not update your stories in browser storage.");
    }
}

// =====================================
// STORY FILTER
// =====================================

document.querySelectorAll(".story-tab").forEach(button => {
    button.addEventListener("click", function() {
        document.querySelectorAll(".story-tab").forEach(tab => {
            tab.classList.remove("active");
        });

        this.classList.add("active");
        currentFilter = this.dataset.filter;

        renderStories();
    });
});

// =====================================
// INITIAL DISPLAY
// =====================================

renderSocialPhotos();
renderMixedSlides();
renderStories();
