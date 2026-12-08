
// AUTHOR COMMUNITY

const communityStories = JSON.parse(
    localStorage.getItem("myverseStories") || "[]"
).filter(story => story.status === "published");

let channels = JSON.parse(
    localStorage.getItem("myverseChannels") || "[]"
);

let activeChannelId = null;

const channelFormSection = document.getElementById("channelFormSection");
const channelForm = document.getElementById("channelForm");
const channelList = document.getElementById("channelList");
const channelStory = document.getElementById("channelStory");
const channelDetailSection = document.getElementById("channelDetailSection");
const channelPostForm = document.getElementById("channelPostForm");
const channelFeed = document.getElementById("channelFeed");

// OPEN / CLOSE CHANNEL FORM

document.getElementById("openChannelForm").addEventListener("click", () => {
    channelFormSection.classList.add("show");
    channelFormSection.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("closeChannelForm").addEventListener("click", () => {
    channelFormSection.classList.remove("show");
});

// LOAD PUBLISHED STORIES

function loadPublishedStories() {
    channelStory.innerHTML =
        '<option value="">Choose a published story</option>';

    communityStories.forEach(story => {
        const option = document.createElement("option");
        option.value = story.id;
        option.textContent = story.title;
        channelStory.appendChild(option);
    });

    if (communityStories.length === 0) {
        channelStory.innerHTML =
            '<option value="">Publish a story first</option>';
    }
}

// CREATE CHANNEL

channelForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const story = communityStories.find(
        item => String(item.id) === channelStory.value
    );

    if (!story) {
        alert("Please publish a story before creating a channel.");
        return;
    }

    const newChannel = {
        id: Date.now(),
        name: document.getElementById("channelName").value.trim(),
        description: document.getElementById("channelDescription").value.trim(),
        storyId: story.id,
        storyTitle: story.title,
        cover: document.getElementById("channelCover").value.trim() || story.cover,
        posts: []
    };

    channels.push(newChannel);

    saveChannels();
    channelForm.reset();
    channelFormSection.classList.remove("show");
    renderChannels();
});

// SAVE CHANNELS

function saveChannels() {
    localStorage.setItem("myverseChannels", JSON.stringify(channels));
}

// DISPLAY CHANNELS

function renderChannels() {
    if (channels.length === 0) {
        channelList.innerHTML = `
            <div class="analytics-empty">
                <span>✧</span>
                <h3>You don't have a channel yet</h3>
                <p>Create a channel for one of your published stories.</p>
            </div>
        `;
        return;
    }

    channelList.innerHTML = channels.map(channel => `
        <div class="channel-card">
            ${
                channel.cover
                ? `<img src="${escapeCommunity(channel.cover)}"
                    alt="Channel cover"
                    onerror="this.style.display='none'">`
                : ""
            }

            <div class="channel-card-content">
                <h3>${escapeCommunity(channel.name)}</h3>
                <p>${escapeCommunity(channel.description)}</p>
                <p>📖 ${escapeCommunity(channel.storyTitle)}</p>
                <button onclick="openChannel(${channel.id})">
                    Open Channel
                </button>
            </div>
        </div>
    `).join("");
}

// OPEN CHANNEL DETAIL

function openChannel(id) {
    const channel = channels.find(item => item.id === id);

    if (!channel) return;

    activeChannelId = id;

    document.getElementById("activeChannelName").textContent = channel.name;
    document.getElementById("activeChannelDescription").textContent =
        channel.description;
    document.getElementById("activeChannelStory").textContent =
        "Connected story: " + channel.storyTitle;

    channelDetailSection.classList.add("show");
    renderChannelPosts();

    channelDetailSection.scrollIntoView({ behavior: "smooth" });
}

// CLOSE CHANNEL DETAIL

document.getElementById("closeChannelDetail").addEventListener("click", () => {
    channelDetailSection.classList.remove("show");
    activeChannelId = null;
});

// CREATE CHANNEL POST

channelPostForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const channel = channels.find(
        item => item.id === activeChannelId
    );

    if (!channel) return;

    const content = document.getElementById("channelPostContent").value.trim();

    if (!content) return;

    channel.posts.unshift({
        id: Date.now(),
        content,
        date: new Date().toLocaleString("id-ID")
    });

    saveChannels();
    channelPostForm.reset();
    renderChannelPosts();
});

// DISPLAY POSTS

function renderChannelPosts() {
    const channel = channels.find(
        item => item.id === activeChannelId
    );

    if (!channel) return;

    if (channel.posts.length === 0) {
        channelFeed.innerHTML = `
            <div class="analytics-empty">
                <p>No posts yet. Start a conversation with your readers!</p>
            </div>
        `;
        return;
    }

    channelFeed.innerHTML = channel.posts.map(post => `
        <article class="channel-post-card">
            <div class="channel-post-meta">
                Author Update · ${escapeCommunity(post.date)}
            </div>

            <p>${escapeCommunity(post.content)}</p>

            <div class="channel-post-actions">
                <button onclick="deleteChannelPost(${post.id})">
                    Delete Post
                </button>
            </div>
        </article>
    `).join("");
}

// DELETE POST

function deleteChannelPost(postId) {
    const channel = channels.find(
        item => item.id === activeChannelId
    );

    if (!channel) return;

    if (!confirm("Delete this post?")) return;

    channel.posts = channel.posts.filter(
        post => post.id !== postId
    );

    saveChannels();
    renderChannelPosts();
}

// ESCAPE INPUT

function escapeCommunity(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// INITIALIZE

loadPublishedStories();
renderChannels();
