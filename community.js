/* =========================================
   COMMUNITY — FOLLOW / UNFOLLOW SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const discoverCards = document.querySelectorAll(
        ".discover-channel-item"
    );

    if (!discoverCards.length) return;

    const channelList = document.querySelector(".channel-list");

    let followedChannels = JSON.parse(
        localStorage.getItem("myverseFollowedChannels") || "[]"
    );

    let followerCounts = JSON.parse(
        localStorage.getItem("myverseFollowerCounts") || "{}"
    );

    let leftChannels = JSON.parse(
        localStorage.getItem("myverseLeftChannels") || "[]"
    );

    // Convert 1.2K / 1.5M into numbers
    function parseFollowerCount(text) {

        const value = text.trim().toUpperCase();

        if (value.includes("K")) {
            return Math.round(parseFloat(value) * 1000);
        }

        if (value.includes("M")) {
            return Math.round(parseFloat(value) * 1000000);
        }

        return parseInt(value.replace(/[^0-9]/g, "")) || 0;
    }

    // Format follower numbers
    function formatFollowerCount(number) {

        if (number >= 1000000) {
            return (number / 1000000)
                .toFixed(1)
                .replace(/\.0$/, "") + "M";
        }

        if (number >= 1000) {
            return (number / 1000)
                .toFixed(1)
                .replace(/\.0$/, "") + "K";
        }

        return number.toString();
    }

    // Save data
    function saveFollowData() {

        localStorage.setItem(
            "myverseFollowedChannels",
            JSON.stringify(followedChannels)
        );

        localStorage.setItem(
            "myverseFollowerCounts",
            JSON.stringify(followerCounts)
        );

        localStorage.setItem(
            "myverseLeftChannels",
            JSON.stringify(leftChannels)
        );
    }

    // Update button and follower count
    function updateCard(card) {

        const button = card.querySelector(".channel-follow-btn");
        const followerElement = card.querySelector(".channel-followers");
        const channelName = card.querySelector("h3")?.textContent.trim();

        if (!button || !channelName) return;

        const isFollowing = followedChannels.includes(channelName);

        button.textContent = isFollowing
            ? "Following ✓"
            : "+ Follow";

        button.classList.toggle("is-following", isFollowing);
        button.setAttribute("aria-pressed", isFollowing);

        if (followerElement) {
            followerElement.textContent =
                formatFollowerCount(followerCounts[channelName]) +
                " followers";
        }

        // Hide followed channels from Discover
        card.style.display = isFollowing ? "none" : "";
    }

    // Create item inside My Channels
    function createMyChannel(card) {

        if (!channelList) return;

        const channelName = card.querySelector("h3")?.textContent.trim();
        const image = card.querySelector(".channel-avatar img");
        const author = card.querySelector(".channel-author");

        if (!channelName) return;

        // Prevent duplicate items
        const existingChannel = [...channelList.querySelectorAll(".channel-item")]
            .find(item => item.dataset.channelName === channelName);

        if (existingChannel) {
            existingChannel.remove();
        }

        const channelItem = document.createElement("a");

        channelItem.href =
            "channel.html?channel=" + encodeURIComponent(channelName);

        channelItem.className = "channel-item";
        channelItem.dataset.channelName = channelName;

        channelItem.innerHTML = `
            <div class="channel-avatar">
                <img src="${image ? image.src : ""}" alt="${channelName}">
            </div>

            <div class="channel-info">
                <div class="channel-title">
                    <h3>${channelName}</h3>
                    <span class="channel-time">Just now</span>
                </div>

                <p class="channel-author">
                    ${author ? author.textContent : ""}
                </p>

                <p class="channel-preview">
                    You're now following this channel. Stay tuned for new updates!
                </p>
            </div>
        `;

        channelList.prepend(channelItem);
    }

    // Remove item from My Channels
    function removeMyChannel(channelName) {

        if (!channelList) return;

        const items = channelList.querySelectorAll(".channel-item");

        items.forEach(function(item) {
            if (item.dataset.channelName === channelName) {
                item.remove();
            }
        });
    }

    // INITIALIZE ALL DISCOVER CARDS
    discoverCards.forEach(function(card) {

        const button = card.querySelector(".channel-follow-btn");
        const channelName = card.querySelector("h3")?.textContent.trim();
        const followerElement = card.querySelector(".channel-followers");

        if (!button || !channelName) return;

        // Initialize follower count from HTML
        if (followerCounts[channelName] === undefined) {

            const baseCount = followerElement
                ? parseFollowerCount(followerElement.textContent)
                : 0;

            followerCounts[channelName] =
                baseCount + (followedChannels.includes(channelName) ? 1 : 0);
        }

        // Restore My Channels list
        if (followedChannels.includes(channelName)) {
            createMyChannel(card);
        }

        updateCard(card);

        // FOLLOW / UNFOLLOW BUTTON
        button.addEventListener("click", function(event) {

            event.preventDefault();
            event.stopPropagation();

            const isFollowing = followedChannels.includes(channelName);

            if (isFollowing) {

                // UNFOLLOW
                followedChannels = followedChannels.filter(
                    name => name !== channelName
                );

                followerCounts[channelName] = Math.max(
                    0,
                    Number(followerCounts[channelName]) - 1
                );

                removeMyChannel(channelName);

                if (!leftChannels.includes(channelName)) {
                    leftChannels.push(channelName);
                }

            } else {

                // FOLLOW
                followedChannels.push(channelName);

                followerCounts[channelName] =
                    Number(followerCounts[channelName]) + 1;

                createMyChannel(card);

                leftChannels = leftChannels.filter(
                    name => name !== channelName
                );
            }

            saveFollowData();

            updateCard(card);

        });

    });

    // Save initialized follower counts
    saveFollowData();

    // DISCOVER CARD NAVIGATION
    discoverCards.forEach(function(card) {

        card.addEventListener("click", function(event) {

            if (event.target.closest(".channel-follow-btn")) return;

            const channelName = card.querySelector("h3")?.textContent.trim();

            if (!channelName) return;

            window.location.href =
                "channel.html?channel=" +
                encodeURIComponent(channelName);

        });

    });

});