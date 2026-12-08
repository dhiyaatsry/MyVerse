
/* =========================================
   MYVERSE — MY CHANNELS PAGE
========================================= */

if (document.body.classList.contains("my-channels-body")) {

    // =====================================
    // A. CHANNEL INFORMATION
    // =====================================

    // Informasi channel yang sudah tersedia di Community.
    // Untuk channel lain yang belum ada di daftar ini,
    // halaman akan menggunakan informasi fallback.

    const myVerseChannelData = {

        "The Last September": {
            image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=300&h=300&fit=crop",
            author: "A story by: Olivia Bennett",
            preview: "New announcement: Chapter 12 is finally here!"
        },

        "Letters from Winter": {
            image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=300&h=300&fit=crop",
            author: "A story by: Eleanor Rose",
            preview: "Author note: A little update for everyone..."
        },

        "Midnight Library": {
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&h=300&fit=crop",
            author: "A story by: Adrian Blake",
            preview: "A world of secrets, forgotten stories, and midnight mysteries."
        },

        "Garden of Whispers": {
            image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop",
            author: "A story by: Amelia Rose",
            preview: "Step into an enchanted world beyond imagination."
        },

        "The Hidden Garden": {
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?w=300&h=300&fit=crop",
            author: "A story by: Clara Evelyn",
            preview: "Every secret has a place where it begins."
        }

    };


    // =====================================
    // B. GET HTML ELEMENTS
    // =====================================

    const myChannelsList = document.getElementById(
        "myChannelsList"
    );

    const myChannelsCount = document.getElementById(
        "myChannelsCount"
    );

    const myChannelsEmpty = document.getElementById(
        "myChannelsEmpty"
    );

    const myChannelsNoResults = document.getElementById(
        "myChannelsNoResults"
    );

    const myChannelsSearch = document.getElementById(
        "myChannelsSearch"
    );

    const myChannelsSort = document.getElementById(
        "myChannelsSort"
    );

    const unfollowModal = document.getElementById(
        "unfollowModal"
    );

    const unfollowModalMessage = document.getElementById(
        "unfollowModalMessage"
    );

    const unfollowModalClose = document.getElementById(
        "unfollowModalClose"
    );

    const unfollowCancel = document.getElementById(
        "unfollowCancel"
    );

    const unfollowConfirm = document.getElementById(
        "unfollowConfirm"
    );


    // =====================================
    // C. LOCAL STORAGE
    // =====================================

    function getStoredArray(key) {

        try {
            const data = JSON.parse(
                localStorage.getItem(key) || "[]"
            );

            return Array.isArray(data) ? data : [];

        } catch (error) {
            return [];
        }

    }


    function getStoredObject(key) {

        try {
            const data = JSON.parse(
                localStorage.getItem(key) || "{}"
            );

            return data && typeof data === "object" &&
                !Array.isArray(data) ? data : {};

        } catch (error) {
            return {};
        }

    }


    let followedChannels = getStoredArray(
        "myverseFollowedChannels"
    );

    let followerCounts = getStoredObject(
        "myverseFollowerCounts"
    );

    // Remove duplicate channel names if any.
    followedChannels = [...new Set(followedChannels)];


    // =====================================
    // D. MODAL FUNCTIONS
    // =====================================

    let selectedChannelToUnfollow = null;


    function openUnfollowModal(channelName) {

        selectedChannelToUnfollow = channelName;

        unfollowModalMessage.textContent =
            `Are you sure you want to unfollow "${channelName}"? You will no longer receive updates from this channel.`;

        unfollowModal.classList.add("active");

        document.body.classList.add("modal-open");

    }


    function closeUnfollowModal() {

        unfollowModal.classList.remove("active");

        document.body.classList.remove("modal-open");

        selectedChannelToUnfollow = null;

    }


    unfollowModalClose.addEventListener(
        "click",
        closeUnfollowModal
    );

    unfollowCancel.addEventListener(
        "click",
        closeUnfollowModal
    );


    unfollowModal.addEventListener("click", function(event) {

        if (event.target === unfollowModal) {
            closeUnfollowModal();
        }

    });


    // =====================================
    // E. CHANNEL CARD CREATION
    // =====================================

    function createMyChannelCard(channelName) {

        const channelData = myVerseChannelData[channelName] || {

            image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&h=300&fit=crop",

            author: "MYVERSE Community",

            preview: "You're following this channel. Stay tuned for new updates!"

        };


        // CARD

        const card = document.createElement("article");

        card.className = "my-channel-card";

        card.dataset.channelName = channelName;


        // COVER LINK

        const coverLink = document.createElement("a");

        coverLink.className = "my-channel-cover";

        coverLink.href =
            "channel.html?channel=" +
            encodeURIComponent(channelName);


        const image = document.createElement("img");

        image.src = channelData.image;

        image.alt = channelName;

        image.loading = "lazy";

        coverLink.appendChild(image);


        // DETAILS

        const details = document.createElement("div");

        details.className = "my-channel-details";


        const titleRow = document.createElement("div");

        titleRow.className = "my-channel-title-row";


        const title = document.createElement("h3");

        title.className = "my-channel-title";

        title.textContent = channelName;


        const followingLabel = document.createElement("span");

        followingLabel.className = "my-channel-time";

        followingLabel.textContent = "Following";


        titleRow.append(title, followingLabel);


        const author = document.createElement("p");

        author.className = "my-channel-author";

        author.textContent = channelData.author;


        const preview = document.createElement("p");

        preview.className = "my-channel-preview";

        preview.textContent = channelData.preview;


        details.append(
            titleRow,
            author,
            preview
        );


        // ACTIONS

        const actions = document.createElement("div");

        actions.className = "my-channel-actions";


        const openButton = document.createElement("a");

        openButton.className = "my-channel-open";

        openButton.href =
            "channel.html?channel=" +
            encodeURIComponent(channelName);

        openButton.textContent = "Visit Channel";


        const unfollowButton = document.createElement("button");

        unfollowButton.type = "button";

        unfollowButton.className = "my-channel-unfollow";

        unfollowButton.textContent = "Unfollow";

        unfollowButton.dataset.channelName = channelName;


        actions.append(
            openButton,
            unfollowButton
        );


        // COMPLETE CARD

        card.append(
            coverLink,
            details,
            actions
        );


        return card;

    }


    // =====================================
    // F. SORT CHANNELS
    // =====================================

    function getSortedChannels() {

        let channels = [...followedChannels];

        const sortType = myChannelsSort.value;


        if (sortType === "az") {

            channels.sort(function(a, b) {
                return a.localeCompare(b);
            });

        } else if (sortType === "za") {

            channels.sort(function(a, b) {
                return b.localeCompare(a);
            });

        }

        // Default: most recently followed first.
        // The newest channel is stored at the end.

        else {

            channels.reverse();

        }


        return channels;

    }


    // =====================================
    // G. RENDER MY CHANNELS
    // =====================================

    function renderMyChannels() {

        myChannelsList.innerHTML = "";


        const keyword = myChannelsSearch.value
            .trim()
            .toLowerCase();


        const allChannels = getSortedChannels();


        // Update total followed count.

        myChannelsCount.textContent =
            followedChannels.length;


        // EMPTY STATE

        if (followedChannels.length === 0) {

            myChannelsEmpty.hidden = false;

            myChannelsNoResults.hidden = true;

            myChannelsList.style.display = "none";

            return;

        }


        myChannelsEmpty.hidden = true;

        myChannelsList.style.display = "flex";


        // FILTER SEARCH

        const filteredChannels = allChannels.filter(
            function(channelName) {
                return channelName.toLowerCase().includes(keyword);
            }
        );


        // NO SEARCH RESULTS

        if (filteredChannels.length === 0) {

            myChannelsNoResults.hidden = false;

            return;

        }


        myChannelsNoResults.hidden = true;


        // CREATE CHANNEL CARDS

        filteredChannels.forEach(function(channelName) {

            const card = createMyChannelCard(channelName);

            myChannelsList.appendChild(card);

        });

    }


    // =====================================
    // H. SEARCH & SORT EVENTS
    // =====================================

    myChannelsSearch.addEventListener(
        "input",
        renderMyChannels
    );


    myChannelsSort.addEventListener(
        "change",
        renderMyChannels
    );


    // =====================================
    // I. UNFOLLOW CHANNEL
    // =====================================

    myChannelsList.addEventListener("click", function(event) {

        const unfollowButton = event.target.closest(
            ".my-channel-unfollow"
        );

        if (!unfollowButton) return;


        const channelName =
            unfollowButton.dataset.channelName;


        openUnfollowModal(channelName);

    });


    // CONFIRM UNFOLLOW

    unfollowConfirm.addEventListener("click", function() {

        if (!selectedChannelToUnfollow) return;


        const channelName = selectedChannelToUnfollow;


        // Remove channel from followed list.

        followedChannels = followedChannels.filter(
            function(name) {
                return name !== channelName;
            }
        );


        // Update follower count.

        if (
            Object.prototype.hasOwnProperty.call(
                followerCounts,
                channelName
            )
        ) {

            followerCounts[channelName] = Math.max(
                0,
                Number(followerCounts[channelName]) - 1
            );

        }


        // Save the updated data.

        localStorage.setItem(
            "myverseFollowedChannels",
            JSON.stringify(followedChannels)
        );


        localStorage.setItem(
            "myverseFollowerCounts",
            JSON.stringify(followerCounts)
        );


        // Save channel to left channels list.

        let leftChannels = getStoredArray(
            "myverseLeftChannels"
        );

        if (!leftChannels.includes(channelName)) {

            leftChannels.push(channelName);

        }

        localStorage.setItem(
            "myverseLeftChannels",
            JSON.stringify(leftChannels)
        );


        // Close modal and refresh the list.

        closeUnfollowModal();

        renderMyChannels();

    });


    // =====================================
    // J. ESCAPE KEY
    // =====================================

    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            unfollowModal.classList.contains("active")
        ) {

            closeUnfollowModal();

        }

    });


    // =====================================
    // K. INITIAL RENDER
    // =====================================

    renderMyChannels();

}
