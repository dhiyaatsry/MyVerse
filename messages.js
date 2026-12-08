
document.addEventListener("DOMContentLoaded", function () {

    const chatList = document.getElementById("chatList");
    const chatSearch = document.getElementById("chatSearch");

    const chatEmpty = document.getElementById("chatEmpty");
    const activeChat = document.getElementById("activeChat");

    const messengerContainer = document.querySelector(".messenger-container");
    const backToChats = document.getElementById("backToChats");
    const closeChat = document.getElementById("closeChat");

    const chatAvatar = document.getElementById("chatAvatar");
    const chatUsername = document.getElementById("chatUsername");

    const messageArea = document.getElementById("messageArea");
    const messageForm = document.getElementById("messageForm");
    const messageInput = document.getElementById("messageInput");

    const openShare = document.getElementById("openShare");
    const closeShare = document.getElementById("closeShare");
    const sharePanel = document.getElementById("sharePanel");

    const storySelect = document.getElementById("storySelect");
    const sendStory = document.getElementById("sendStory");

    const STORAGE_KEY = "myverseChats";

    let currentChatId = null;


    // SAMPLE CONVERSATIONS

    const sampleChats = [
        {
            id: 1,
            name: "AyuWrites",
            avatar: "A",
            messages: [
                {
                    type: "text",
                    text: "Hii! Aku baru selesai baca AU kamu!",
                    sent: false,
                    time: "10:20"
                },
                {
                    type: "text",
                    text: "Really? Thank you! Senang banget kamu suka.",
                    sent: true,
                    time: "10:22"
                }
            ]
        },
        {
            id: 2,
            name: "Moonwriter",
            avatar: "M",
            messages: [
                {
                    type: "text",
                    text: "Kamu udah baca chapter terbaru belum?",
                    sent: false,
                    time: "Yesterday"
                }
            ]
        },
        {
            id: 3,
            name: "Celine",
            avatar: "C",
            messages: [
                {
                    type: "text",
                    text: "Aku mau share AU baru nih!",
                    sent: false,
                    time: "Yesterday"
                }
            ]
        },
        {
            id: 4,
            name: "MidnightAuthor",
            avatar: "M",
            messages: []
        }
    ];


    // LOAD DATA

    function loadChats() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved !== null) {
                const parsed = JSON.parse(saved);

                if (Array.isArray(parsed)) {
                    return parsed;
                }
            }
        } catch (error) {
            console.error("Could not load chats:", error);
        }

        return sampleChats;
    }

    let chats = loadChats();


    function saveChats() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    }


    // ESCAPE HTML

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[character];
        });
    }


    // GET LAST MESSAGE

    function getLastMessage(chat) {
        if (!chat.messages.length) {
            return "Start a conversation...";
        }

        const last = chat.messages[chat.messages.length - 1];

        if (last.type === "story") {
            return "Shared an AU: " + last.title;
        }

        return last.text;
    }


    // RENDER CHAT LIST

    function renderChatList(search = "") {

        chatList.innerHTML = "";

        const filteredChats = chats.filter(chat =>
            chat.name.toLowerCase().includes(search.toLowerCase())
        );

        if (filteredChats.length === 0) {
            chatList.innerHTML =
                '<p class="no-chat">No conversations found.</p>';
            return;
        }

        filteredChats.forEach(chat => {

            const contact = document.createElement("div");

            contact.className =
                "chat-contact" +
                (chat.id === currentChatId ? " active" : "");

            const lastMessage = getLastMessage(chat);

            contact.innerHTML = `
                <div class="chat-avatar">
                    ${escapeHTML(chat.avatar)}
                </div>

                <div class="contact-details">
                    <h3>${escapeHTML(chat.name)}</h3>
                    <p>${escapeHTML(lastMessage)}</p>
                </div>

                <span class="contact-time">✧</span>
            `;

            contact.addEventListener("click", function () {
                openChat(chat.id);
            });

            chatList.appendChild(contact);
        });
    }


    // OPEN CONVERSATION

    function openChat(id) {

        const chat = chats.find(item => item.id === id);

        if (!chat) return;

        currentChatId = id;

        // Aktifkan tampilan room chat
        messengerContainer.classList.add("chat-open");

        chatEmpty.hidden = true;
        activeChat.hidden = false;

        chatAvatar.textContent = chat.avatar;
        chatUsername.textContent = chat.name;

        sharePanel.hidden = true;

        renderMessages();
        renderChatList(chatSearch.value);
    }


    
// BACK TO CHAT LIST

function closeCurrentChat() {

    messengerContainer.classList.remove("chat-open");

    currentChatId = null;

    activeChat.hidden = true;
    chatEmpty.hidden = true;

    sharePanel.hidden = true;

    renderChatList(chatSearch.value);
}

// Tombol panah kembali
if (backToChats) {
    backToChats.addEventListener("click", closeCurrentChat);
}

// Tombol silang di kanan atas
if (closeChat) {
    closeChat.addEventListener("click", closeCurrentChat);
}



    // RENDER MESSAGES

    function renderMessages() {

        const chat = chats.find(item => item.id === currentChatId);

        if (!chat) return;

        messageArea.innerHTML = `
            <div class="message-date">YOUR CONVERSATION</div>
        `;

        chat.messages.forEach(message => {

            const row = document.createElement("div");

            row.className =
                "message-row" + (message.sent ? " sent" : "");

            if (message.type === "story") {

                row.innerHTML = `
                    <div class="shared-story">
                        <div class="story-cover">✧</div>

                        <div class="story-content">
                            <small>Shared AU Story</small>

                            <h4>${escapeHTML(message.title)}</h4>

                            <p>${escapeHTML(message.description)}</p>

                            <span class="story-author">
                                By ${escapeHTML(message.author)}
                            </span>
                        </div>
                    </div>

                    <span class="message-time">
                        ${escapeHTML(message.time)}
                    </span>
                `;

            } else {

                row.innerHTML = `
                    <div class="message-bubble">
                        ${escapeHTML(message.text)}
                    </div>

                    <span class="message-time">
                        ${escapeHTML(message.time)}
                    </span>
                `;
            }

            messageArea.appendChild(row);
        });

        messageArea.scrollTop = messageArea.scrollHeight;
    }


    // GET CURRENT TIME

    function getCurrentTime() {
        return new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });
    }


    // SEND TEXT MESSAGE

    messageForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const text = messageInput.value.trim();

        if (!text || currentChatId === null) return;

        const chat = chats.find(item => item.id === currentChatId);

        chat.messages.push({
            type: "text",
            text: text,
            sent: true,
            time: getCurrentTime()
        });

        saveChats();

        messageInput.value = "";

        renderMessages();
        renderChatList(chatSearch.value);
    });


    // OPEN SHARE PANEL

    openShare.addEventListener("click", function () {
        sharePanel.hidden = !sharePanel.hidden;
    });


    // CLOSE SHARE PANEL

    closeShare.addEventListener("click", function () {
        sharePanel.hidden = true;
    });


    // SHARE AU STORY

    sendStory.addEventListener("click", function () {

        const selectedStory = storySelect.value;

        if (!selectedStory || currentChatId === null) {
            alert("Please choose a story first.");
            return;
        }

        const [title, description, author] = selectedStory.split("|");

        const chat = chats.find(item => item.id === currentChatId);

        chat.messages.push({
            type: "story",
            title: title,
            description: description,
            author: author,
            sent: true,
            time: getCurrentTime()
        });

        saveChats();

        renderMessages();
        renderChatList(chatSearch.value);

        storySelect.value = "";
        sharePanel.hidden = true;
    });


    // SEARCH CONVERSATIONS

    chatSearch.addEventListener("input", function () {
        renderChatList(this.value);
    });


    // INITIAL RENDER

    renderChatList();

});