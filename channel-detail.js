/* =================================
   CHANNEL DETAIL — FOLLOW SYSTEM
================================= */

document.addEventListener("DOMContentLoaded", function () {

    if (!document.body.classList.contains("channel-detail-body")) return;

    const followBtn = document.getElementById("channelFollowBtn");

    if (!followBtn) {
        console.warn("Follow button not found.");
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const channelName = params.get("channel") || "The Last September";

    let followedChannels = JSON.parse(
        localStorage.getItem("myverseFollowedChannels") || "[]"
    );

    let followerCounts = JSON.parse(
        localStorage.getItem("myverseFollowerCounts") || "{}"
    );

    let leftChannels = JSON.parse(
        localStorage.getItem("myverseLeftChannels") || "[]"
    );

    // Update button
    function updateFollowButton() {

        const isFollowing = followedChannels.includes(channelName);

        followBtn.textContent = isFollowing
            ? "✓ Following"
            : "+ Follow Channel";

        followBtn.classList.toggle("is-following", isFollowing);
        followBtn.setAttribute("aria-pressed", isFollowing);
    }

    // Initial state
    updateFollowButton();

    // Follow / Unfollow
    followBtn.addEventListener("click", function () {

        const isFollowing = followedChannels.includes(channelName);

        if (isFollowing) {

            // UNFOLLOW
            followedChannels = followedChannels.filter(
                name => name !== channelName
            );

            // Update count only if it has already been initialized
            if (Object.prototype.hasOwnProperty.call(followerCounts, channelName)) {
                followerCounts[channelName] = Math.max(
                    0,
                    Number(followerCounts[channelName]) - 1
                );
            }

            if (!leftChannels.includes(channelName)) {
                leftChannels.push(channelName);
            }

        } else {

            // FOLLOW
            followedChannels.push(channelName);

            // Update count only if it has already been initialized
            if (Object.prototype.hasOwnProperty.call(followerCounts, channelName)) {
                followerCounts[channelName] =
                    Number(followerCounts[channelName]) + 1;
            }

            leftChannels = leftChannels.filter(
                name => name !== channelName
            );
        }

        // Save all data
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

        updateFollowButton();

    });

});