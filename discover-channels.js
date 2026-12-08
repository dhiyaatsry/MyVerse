
document.addEventListener("DOMContentLoaded", function () {

    const grid = document.getElementById("discoverAllGrid");
    const searchInput = document.getElementById("discoverSearch");
    const sortSelect = document.getElementById("discoverSort");
    const countElement = document.getElementById("discoverChannelCount");
    const emptyState = document.getElementById("discoverAllEmpty");

    if (!grid) return;

    const cards = Array.from(
        grid.querySelectorAll(".discover-all-card")
    );

    // =====================================
    // LOCAL STORAGE
    // =====================================

    function getFollowedChannels() {
        try {
            const data = JSON.parse(
                localStorage.getItem("myverseFollowedChannels") || "[]"
            );

            return Array.isArray(data) ? data : [];
        } catch (error) {
            return [];
        }
    }

    function saveFollowedChannels(channels) {
        localStorage.setItem(
            "myverseFollowedChannels",
            JSON.stringify([...new Set(channels)])
        );
    }

    function getFollowerCounts() {
        try {
            const data = JSON.parse(
                localStorage.getItem("myverseFollowerCounts") || "{}"
            );

            return data && typeof data === "object" &&
                !Array.isArray(data) ? data : {};
        } catch (error) {
            return {};
        }
    }

    function saveFollowerCounts(counts) {
        localStorage.setItem(
            "myverseFollowerCounts",
            JSON.stringify(counts)
        );
    }


    // =====================================
    // FORMAT FOLLOWERS
    // =====================================

    function formatFollowers(number) {
        if (number >= 1000000) {
            return (number / 1000000).toFixed(1)
                .replace(".0", "") + "M";
        }

        if (number >= 1000) {
            return (number / 1000).toFixed(1)
                .replace(".0", "") + "K";
        }

        return String(number);
    }


    // =====================================
    // INITIALIZE FOLLOWER COUNTS
    // =====================================

    let followerCounts = getFollowerCounts();

    cards.forEach(function (card) {

        const channelName = card.dataset.channelName;
        const baseCount = Number(card.dataset.followers) || 0;

        if (typeof followerCounts[channelName] !== "number") {
            followerCounts[channelName] = baseCount;
        }

    });

    saveFollowerCounts(followerCounts);


    // =====================================
    // UPDATE FOLLOWER DISPLAY
    // =====================================

    function updateFollowerDisplay(card) {

        const channelName = card.dataset.channelName;
        const followerText = card.querySelector(
            ".discover-all-followers"
        );

        const counts = getFollowerCounts();

        if (followerText) {
            followerText.textContent =
                formatFollowers(Number(counts[channelName] || 0)) +
                " followers";
        }

    }


    // =====================================
    // FILTER + SORT + FOLLOW STATUS
    // =====================================

    function renderDiscoverChannels() {

        const followedChannels = getFollowedChannels();

        const keyword = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const sortValue = sortSelect
            ? sortSelect.value
            : "default";


        // FILTER CHANNELS
        const availableCards = cards.filter(function (card) {

            const channelName = card.dataset.channelName || "";
            const authorName = card.dataset.author || "";

            const isFollowing =
                followedChannels.includes(channelName);

            const matchesSearch =
                channelName.toLowerCase().includes(keyword) ||
                authorName.toLowerCase().includes(keyword);

            // Hanya channel yang BELUM di-follow
            return !isFollowing && matchesSearch;

        });


        // SORT CHANNELS
        availableCards.sort(function (a, b) {

            const nameA = a.dataset.channelName.toLowerCase();
            const nameB = b.dataset.channelName.toLowerCase();

            const counts = getFollowerCounts();

            const followersA =
                Number(counts[a.dataset.channelName] || 0);

            const followersB =
                Number(counts[b.dataset.channelName] || 0);

            if (sortValue === "az") {
                return nameA.localeCompare(nameB);
            }

            if (sortValue === "za") {
                return nameB.localeCompare(nameA);
            }

            if (sortValue === "popular") {
                return followersB - followersA;
            }

            return Number(a.dataset.order) -
                   Number(b.dataset.order);

        });


        // DISPLAY ONLY AVAILABLE CHANNELS
        cards.forEach(function (card) {

            const isAvailable =
                availableCards.includes(card);

            card.hidden = !isAvailable;

            updateFollowerDisplay(card);

        });


        // REORDER WITHOUT DELETING CARDS
        availableCards.forEach(function (card) {
            grid.appendChild(card);
        });


        // UPDATE COUNT
        if (countElement) {
            countElement.textContent = availableCards.length;
        }


        // EMPTY STATE
        if (emptyState) {
            emptyState.hidden = availableCards.length !== 0;
        }

    }


    // =====================================
    // FOLLOW BUTTON
    // =====================================

    cards.forEach(function (card) {

        const button = card.querySelector(
            ".discover-all-follow-btn"
        );

        if (!button) return;

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const channelName = card.dataset.channelName;

            let followedChannels = getFollowedChannels();
            let counts = getFollowerCounts();

            // Prevent duplicate follow
            if (followedChannels.includes(channelName)) {
                renderDiscoverChannels();
                return;
            }

            // FOLLOW
            followedChannels.push(channelName);

            counts[channelName] =
                Number(counts[channelName] || 0) + 1;

            saveFollowedChannels(followedChannels);
            saveFollowerCounts(counts);

            // Refresh list: followed channel disappears
            renderDiscoverChannels();

        });

    });


    // =====================================
    // SEARCH + SORT
    // =====================================

    if (searchInput) {
        searchInput.addEventListener(
            "input",
            renderDiscoverChannels
        );
    }

    if (sortSelect) {
        sortSelect.addEventListener(
            "change",
            renderDiscoverChannels
        );
    }


    // =====================================
    // SYNC IF STORAGE CHANGES
    // =====================================

    window.addEventListener("storage", function (event) {

        if (
            event.key === "myverseFollowedChannels" ||
            event.key === "myverseFollowerCounts"
        ) {
            renderDiscoverChannels();
        }

    });


    // =====================================
    // FIRST LOAD
    // =====================================

    renderDiscoverChannels();

});
