
document.addEventListener("DOMContentLoaded", function () {

    const todayContainer = document.getElementById("todayNotifications");
    const earlierContainer = document.getElementById("earlierNotifications");
    const emptyMessage = document.getElementById("emptyNotification");
    const markAllReadBtn = document.getElementById("markAllRead");
    const unreadCount = document.getElementById("unreadCount");
    const filterButtons = document.querySelectorAll(".filter-btn");

    const STORAGE_KEY = "myverseNotifications";

    // Contoh notifikasi awal
    const sampleNotifications = [
        {
            id: 1,
            type: "like",
            icon: "♡",
            name: "@celine",
            message: "liked your story",
            target: "The Last Summer",
            time: "10 minutes ago",
            group: "today",
            read: false,
            link: "profile.html"
        },
        {
            id: 2,
            type: "comment",
            icon: "💬",
            name: "@bian",
            message: "commented on your story",
            target: "The Last Summer",
            time: "25 minutes ago",
            group: "today",
            read: false,
            link: "profile.html"
        },
        {
            id: 3,
            type: "reply",
            icon: "↩",
            name: "@ayumi",
            message: "replied to your comment",
            target: "Moonlight",
            time: "1 hour ago",
            group: "today",
            read: false,
            link: "profile.html"
        },
        {
            id: 4,
            type: "author",
            icon: "📖",
            name: "@authorname",
            message: "updated a new chapter of",
            target: "Moonlight",
            time: "3 hours ago",
            group: "today",
            read: true,
            link: "discover.html"
        },
        {
            id: 5,
            type: "community",
            icon: "👥",
            name: "Fantasy Lovers",
            message: "has a new community discussion",
            target: "Let's talk about fantasy stories!",
            time: "Yesterday",
            group: "earlier",
            read: true,
            link: "community.html"
        },
        {
            id: 6,
            type: "follow",
            icon: "✦",
            name: "@diana",
            message: "started following you",
            target: "",
            time: "Yesterday",
            group: "earlier",
            read: true,
            link: "profile.html"
        },
        {
            id: 7,
            type: "update",
            icon: "✧",
            name: "MYVERSE",
            message: "has a new announcement",
            target: "Discover new stories and authors!",
            time: "2 days ago",
            group: "earlier",
            read: true,
            link: "discover.html"
        }
    ];

    let notifications;

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        notifications = saved ? JSON.parse(saved) : null;

        if (!Array.isArray(notifications)) {
            notifications = null;
        }
    } catch (error) {
        notifications = null;
    }

    if (!notifications) {
        notifications = sampleNotifications;
        saveNotifications();
    }

    let currentFilter = "all";

    function saveNotifications() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notifications)
        );
    }

    function updateUnreadCount() {
        const total = notifications.filter(item => !item.read).length;
        unreadCount.textContent = total;
    }

    function createNotification(item) {
        const notification = document.createElement("div");

        notification.className =
            "notification-item" + (item.read ? "" : " unread");

        const icon = document.createElement("div");
        icon.className = "notification-icon";
        icon.textContent = item.icon || "✧";

        const content = document.createElement("div");
        content.className = "notification-content";

        const message = document.createElement("p");

        const name = document.createElement("strong");
        name.textContent = item.name + " ";

        message.appendChild(name);
        message.appendChild(
            document.createTextNode(item.message + " ")
        );

        if (item.target) {
            const target = document.createElement("strong");
            target.textContent = item.target;
            message.appendChild(target);
        }

        const time = document.createElement("span");
        time.className = "notification-time";
        time.textContent = item.time || "Just now";

        content.append(message, time);
        notification.append(icon, content);

        if (!item.read) {
            const dot = document.createElement("div");
            dot.className = "notification-dot";
            notification.appendChild(dot);
        }

        notification.addEventListener("click", function () {
            item.read = true;
            saveNotifications();
            renderNotifications();

            if (item.link && item.link !== "#") {
                window.location.href = item.link;
            }
        });

        return notification;
    }

    function renderNotifications() {
        todayContainer.innerHTML = "";
        earlierContainer.innerHTML = "";

        let visibleCount = 0;

        notifications.forEach(item => {
            if (currentFilter === "unread" && item.read) {
                return;
            }

            visibleCount++;

            const element = createNotification(item);

            if (item.group === "today") {
                todayContainer.appendChild(element);
            } else {
                earlierContainer.appendChild(element);
            }
        });

        const todayGroup = todayContainer.parentElement;
        const earlierGroup = earlierContainer.parentElement;

        todayGroup.hidden = todayContainer.children.length === 0;
        earlierGroup.hidden = earlierContainer.children.length === 0;

        emptyMessage.hidden = visibleCount !== 0;

        updateUnreadCount();
    }

    // Filter All dan Unread
    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");
            currentFilter = button.dataset.filter;

            renderNotifications();
        });
    });

    // Tandai semua sudah dibaca
    markAllReadBtn.addEventListener("click", function () {

        notifications.forEach(item => {
            item.read = true;
        });

        saveNotifications();
        renderNotifications();
    });

    // Fungsi untuk menambahkan notifikasi dari halaman lain
    window.addMyverseNotification = function (data) {

        const newNotification = {
            id: Date.now(),
            type: data.type || "update",
            icon: data.icon || "✧",
            name: data.name || "MYVERSE",
            message: data.message || "sent you a notification",
            target: data.target || "",
            time: "Just now",
            group: "today",
            read: false,
            link: data.link || "#"
        };

        notifications.unshift(newNotification);

        saveNotifications();
        renderNotifications();
    };

    renderNotifications();

});
