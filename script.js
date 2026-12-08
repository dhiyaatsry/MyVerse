// Ambil elemen dari HTML

// AMBIL ELEMEN SIDEBAR
const menuButton = document.querySelector(".menu-button");
const closeButton = document.querySelector(".close-sidebar");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

// FUNGSI SIDEBAR
function openSidebar() {
    if (sidebar) sidebar.classList.add("active");
    if (overlay) overlay.classList.add("active");
}

function closeSidebar() {
    if (sidebar) sidebar.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
}

// EVENT SIDEBAR
if (menuButton && sidebar && overlay) {
    menuButton.addEventListener("click", openSidebar);
}

if (closeButton) {
    closeButton.addEventListener("click", closeSidebar);
}

if (overlay) {
    overlay.addEventListener("click", closeSidebar);
}

// GENRE DROPDOWN

const genreButton = document.querySelector(".genre-toggle");
const genreDropdown = document.querySelector(".genre-dropdown");

if (genreButton && genreDropdown) {
    genreButton.addEventListener("click", function(event) {
        event.preventDefault();
        genreDropdown.classList.toggle("active");
    });
}

const genreGroups = document.querySelectorAll(".genre-group");

genreGroups.forEach(function(group) {
    const button = group.querySelector(".genre-item");

    if (button) {
        button.addEventListener("click", function() {
            genreGroups.forEach(function(otherGroup) {
                if (otherGroup !== group) {
                    otherGroup.classList.remove("active");
                }
            });

            group.classList.toggle("active");
        });
    }
});
// FEATURED BUTTON INTERACTION

const featuredButtons = document.querySelectorAll(
    ".read-button, .save-button"
);

featuredButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("selected");

        if (button.classList.contains("save-button")) {
            if (button.classList.contains("selected")) {
                button.textContent = "♥ Saved";
            } else {
                button.textContent = "♡ Save";
            }
        }
    });
});



// =====================================
// MYVERSE PAGE NAVIGATION
// =====================================

const sidebarLinks = document.querySelectorAll(".sidebar-link");

const myversePages = {
    bookmarks: document.querySelector("#page-bookmarks"),
    liked: document.querySelector("#page-liked"),
    recent: document.querySelector("#page-recent"),
    notifications: document.querySelector("#page-notifications"),
    messages: document.querySelector("#page-messages")
};

sidebarLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedPage = link.dataset.page;
const targetPage = myversePages[selectedPage];

console.log("Menu diklik:", selectedPage);
console.log("Halaman ditemukan:", targetPage);

        if (!targetPage) {
            console.log("Halaman belum tersedia:", selectedPage);
            return;
        }

        // Sembunyikan halaman MYVERSE
        Object.values(myversePages).forEach(function(page) {
            if (page) {
                page.style.display = "none";
            }
        });

        // Sembunyikan konten Home
        document.querySelectorAll(
            ".continue-reading, .because-you-read, .my-list"
        ).forEach(function(section) {
            section.style.display = "none";
        });

        // Tampilkan halaman pilihan
        targetPage.style.display = "block";

        // Tandai menu aktif
        sidebarLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        // Tutup sidebar
        closeSidebar();
    });
});
document.querySelector("#page-bookmarks")



// =====================================
// MYVERSE PAGE NAVIGATION
// =====================================

const sidebarLinks = document.querySelectorAll(".sidebar-link");

const myversePages = {
    bookmarks: document.querySelector("#page-bookmarks"),
    liked: document.querySelector("#page-liked"),
    recent: document.querySelector("#page-recent"),
    notifications: document.querySelector("#page-notifications"),
    messages: document.querySelector("#page-messages")
};

sidebarLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const selectedPage = link.dataset.page;
const targetPage = myversePages[selectedPage];

console.log("Menu diklik:", selectedPage);
console.log("Halaman ditemukan:", targetPage);

        if (!targetPage) {
            console.log("Halaman belum tersedia:", selectedPage);
            return;
        }

        // Sembunyikan halaman MYVERSE
        Object.values(myversePages).forEach(function(page) {
            if (page) {
                page.style.display = "none";
            }
        });

        // Sembunyikan konten Home
        document.querySelectorAll(
            ".continue-reading, .because-you-read, .my-list"
        ).forEach(function(section) {
            section.style.display = "none";
        });

        // Tampilkan halaman pilihan
        targetPage.style.display = "block";

        // Tandai menu aktif
        sidebarLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        // Tutup sidebar
        closeSidebar();
    });
});
document.querySelector("#page-bookmarks")



// =====================================
// MYVERSE PAGE NAVIGATION
// =====================================


document.querySelector("#page-bookmarks")

/* =================================
   CHANNEL DETAIL — TAB NAVIGATION
================================= */

const channelTabs = document.querySelectorAll(".channel-tab");
const channelPanels = document.querySelectorAll(".channel-tab-content");

channelTabs.forEach(function(tab) {
    tab.addEventListener("click", function() {

        const target = tab.dataset.tab;

        // Remove active from all tabs
        channelTabs.forEach(function(item) {
            item.classList.remove("active");
        });

        // Hide all tab contents
        channelPanels.forEach(function(panel) {
            panel.classList.remove("active");
        });

        // Activate clicked tab
        tab.classList.add("active");

        // Show selected content
        const selectedPanel = document.getElementById(target + "-panel");

        if (selectedPanel) {
            selectedPanel.classList.add("active");
        }

    });
});

// CHANNEL PROFILE — THREE DOT DROPDOWN

const channelMenuBtn = document.getElementById("channelMenuBtn");
const channelDropdown = document.getElementById("channelDropdown");

if (channelMenuBtn && channelDropdown) {

    channelMenuBtn.addEventListener("click", function(event) {
        event.stopPropagation();
        channelDropdown.classList.toggle("active");
    });

    document.addEventListener("click", function(event) {
        if (
            !channelDropdown.contains(event.target) &&
            !channelMenuBtn.contains(event.target)
        ) {
            channelDropdown.classList.remove("active");
        }
    });

    channelDropdown.querySelectorAll("button").forEach(function(item) {
        item.addEventListener("click", function() {
            channelDropdown.classList.remove("active");
        });
    });
}

/* =================================
   CHANNEL DETAIL — ALL ACTIONS
================================= */

if (document.body.classList.contains("channel-detail-body")) {
        // GET CHANNEL NAME FROM URL
    const urlParams = new URLSearchParams(window.location.search);
    const currentChannelName = urlParams.get("channel");
    const channelInfoLink = document.getElementById("channelInfoLink");

if (channelInfoLink) {
    channelInfoLink.href =
        "channel-info.html?channel=" +
        encodeURIComponent(currentChannelName || "The Last September");
}

    if (currentChannelName) {
        const channelTitle = document.querySelector(
    ".channel-profile-info h1"
);

        if (channelTitle) {
            channelTitle.textContent = currentChannelName;
        }
    }

    // ELEMENTS
    const channelDropdown = document.getElementById("channelDropdown");
    const channelSearchPanel = document.createElement("section");

    // =================================
    // A. CHANNEL SEARCH
    // =================================

    channelSearchPanel.className = "channel-search-panel";

    channelSearchPanel.innerHTML = `
        <div class="channel-search-inner">
            <input
                type="search"
                class="channel-search-input"
                placeholder="Search updates, discussions, and more..."
                aria-label="Search in channel"
            >

            <button
                type="button"
                class="channel-search-close"
                aria-label="Close search"
            >
                &times;
            </button>
        </div>

        <p class="channel-search-status">
            Search this channel's content.
        </p>
    `;

    const channelLayout = document.querySelector(
        ".channel-content-layout"
    );

    if (channelLayout) {
        channelLayout.parentNode.insertBefore(
            channelSearchPanel,
            channelLayout
        );
    }

    const searchInput = channelSearchPanel.querySelector(
        ".channel-search-input"
    );

    const searchClose = channelSearchPanel.querySelector(
        ".channel-search-close"
    );

    const searchStatus = channelSearchPanel.querySelector(
        ".channel-search-status"
    );

    // Konten yang bisa dicari
    const searchableItems = document.querySelectorAll(
        ".author-update, .channel-poll, .discussion-post, .channel-about-main"
    );

    function openChannelSearch() {
        channelSearchPanel.classList.add("active");

        setTimeout(function() {
            searchInput.focus();
        }, 100);
    }

    function closeChannelSearch() {
        channelSearchPanel.classList.remove("active");
        searchInput.value = "";

        searchableItems.forEach(function(item) {
            item.style.display = "";
        });

        searchStatus.textContent =
            "Search this channel's content.";
    }

    function searchChannelContent() {
        const keyword = searchInput.value.trim().toLowerCase();
        let matchCount = 0;

        searchableItems.forEach(function(item) {
            const content = item.textContent.toLowerCase();
            const isMatch = content.includes(keyword);

            item.style.display =
                !keyword || isMatch ? "" : "none";

            if (keyword && isMatch) {
                matchCount++;
            }
        });

        if (!keyword) {
            searchStatus.textContent =
                "Search this channel's content.";
        } else if (matchCount > 0) {
            searchStatus.textContent =
                `${matchCount} matching section(s) found.`;
        } else {
            searchStatus.textContent =
                "No results found. Try another keyword.";
        }
    }

    searchInput.addEventListener(
        "input",
        searchChannelContent
    );

    searchClose.addEventListener(
        "click",
        closeChannelSearch
    );


    // =================================
    // B. SHARE CHANNEL
    // =================================

    async function shareChannel() {
        const channelUrl = window.location.href;

        const shareData = {
            title: "The Last September — MYVERSE",
            text: "Follow The Last September on MYVERSE!",
            url: channelUrl
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                return;
            } catch (error) {
                // User cancelled sharing
                if (error.name === "AbortError") return;
            }
        }

        try {
            await navigator.clipboard.writeText(channelUrl);
            alert("Channel link copied! You can share it now.");
        } catch (error) {
            // Fallback for browsers without Clipboard API
            const tempInput = document.createElement("textarea");

            tempInput.value = channelUrl;
            tempInput.style.position = "fixed";
            tempInput.style.opacity = "0";

            document.body.appendChild(tempInput);
            tempInput.select();

            const copied = document.execCommand("copy");

            tempInput.remove();

            if (copied) {
                alert("Channel link copied! You can share it now.");
            } else {
                alert("Unable to copy the link. Please copy the page URL manually.");
            }
        }
    }


    // =================================
    // C. REPORT CHANNEL MODAL
    // =================================

    const reportModal = document.createElement("div");

    reportModal.className = "myverse-confirm-overlay";

    reportModal.innerHTML = `
        <div class="myverse-confirm-modal">

            <button
                type="button"
                class="modal-close-btn"
                aria-label="Close"
            >&times;</button>

            <div class="modal-icon">♡</div>

            <h3 class="modal-title"></h3>
            <p class="modal-message"></p>

            <div class="modal-extra"></div>

            <div class="modal-actions">
                <button type="button" class="modal-cancel-btn">
                    Cancel
                </button>

                <button type="button" class="modal-confirm-btn danger-btn">
                    Submit Report
                </button>
            </div>

        </div>
    `;

    document.body.appendChild(reportModal);

    const reportTitle = reportModal.querySelector(".modal-title");
    const reportMessage = reportModal.querySelector(".modal-message");
    const reportExtra = reportModal.querySelector(".modal-extra");
    const reportConfirm = reportModal.querySelector(".modal-confirm-btn");
    const reportCancel = reportModal.querySelector(".modal-cancel-btn");
    const reportClose = reportModal.querySelector(".modal-close-btn");

    function closeReportModal() {
        reportModal.classList.remove("active");
        document.body.classList.remove("modal-open");
    }

    function openReportModal() {
        reportModal.classList.add("active");
        document.body.classList.add("modal-open");
    }

    function showReportForm() {
        reportTitle.textContent = "Report this Channel?";

        reportMessage.textContent =
            "Please select a reason for reporting The Last September.";

        reportExtra.innerHTML = `
            <select class="report-reason-select">
                <option value="">Select a reason</option>
                <option value="Inappropriate content">Inappropriate content</option>
                <option value="Harassment or bullying">Harassment or bullying</option>
                <option value="Spam">Spam</option>
                <option value="Fake information">Fake information</option>
                <option value="Copyright violation">Copyright violation</option>
                <option value="Other">Other</option>
            </select>

            <textarea
                class="report-details-input"
                placeholder="Additional details (optional)"
                rows="3"
            ></textarea>

            <p class="report-error"></p>
        `;

        reportConfirm.textContent = "Submit Report";
        reportConfirm.className =
            "modal-confirm-btn danger-btn";

        openReportModal();

        reportConfirm.onclick = function() {
            const reason = reportModal.querySelector(
                ".report-reason-select"
            ).value;

            const error = reportModal.querySelector(
                ".report-error"
            );

            if (!reason) {
                error.textContent =
                    "Please select a reason first.";
                return;
            }

            // Frontend prototype: belum terhubung ke database
            closeReportModal();

            reportTitle.textContent = "Report Submitted";

            reportMessage.textContent =
                "Thank you for helping keep MYVERSE safe. Your report has been submitted in this demo.";

            reportExtra.innerHTML = "";

            reportConfirm.textContent = "Done";
            reportConfirm.className = "modal-confirm-btn";

            openReportModal();

            reportConfirm.onclick = closeReportModal;
        };
    }

    reportCancel.addEventListener("click", closeReportModal);
    reportClose.addEventListener("click", closeReportModal);

    reportModal.addEventListener("click", function(event) {
        if (event.target === reportModal) {
            closeReportModal();
        }
    });

    // =================================
    // E. CONNECT DROPDOWN ACTIONS
    // =================================

    if (channelDropdown) {
        channelDropdown.querySelectorAll(
            "[data-channel-action]"
        ).forEach(function(button) {

            button.addEventListener("click", function() {
                const action = button.dataset.channelAction;

                channelDropdown.classList.remove("active");

                if (action === "search") {
                    openChannelSearch();
                }

                if (action === "share") {
                    shareChannel();
                }

               if (action === "info") {
                    window.location.href =
                        "channel-info.html" + window.location.search;
                }

                if (action === "report") {
                    showReportForm();
                }
            });
        });
    }


    // =================================
    // F. HEADER SHARE BUTTON
    // =================================

    const headerShareButton = document.getElementById(
        "channelShareBtn"
    );

    if (headerShareButton) {
        headerShareButton.addEventListener(
            "click",
            shareChannel
        );
    }


    // =================================
    // G. ESCAPE KEY
    // =================================

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeChannelSearch();
            closeReportModal();
        }
    });

}

/* =================================
   CHANNEL DETAIL — POST SORTING
================================= */

if (document.body.classList.contains("channel-detail-body")) {

    const sortDropdowns = document.querySelectorAll(
        "[data-sort-target]"
    );

    sortDropdowns.forEach(function(dropdown) {

        dropdown.addEventListener("change", function() {

            const target = dropdown.dataset.sortTarget;
            const sortType = dropdown.value;

            let posts = [];

            if (target === "updates") {
                posts = Array.from(
                    document.querySelectorAll(
                        "#updates-panel .author-update, #updates-panel .channel-poll"
                    )
                );
            }

            if (target === "discussion") {
                posts = Array.from(
                    document.querySelectorAll(
                        "#discussion-panel .discussion-post"
                    )
                );
            }

            posts.sort(function(a, b) {

                if (sortType === "latest") {
                    return new Date(b.dataset.created) -
                           new Date(a.dataset.created);
                }

                if (sortType === "oldest") {
                    return new Date(a.dataset.created) -
                           new Date(b.dataset.created);
                }

                if (sortType === "popular") {
                    return Number(b.dataset.likes || 0) -
                           Number(a.dataset.likes || 0);
                }

                return 0;
            });

            // Masukkan kembali post sesuai urutan baru
            posts.forEach(function(post) {
                post.parentNode.appendChild(post);
            });

        });

    });

}

/* =================================
   CHANNEL INFO — INTERACTIONS
================================= */

// Pastikan fungsi hanya berjalan di halaman Channel Info
if (document.body.classList.contains("channel-info-body")) {
        // GET CHANNEL NAME FROM URL
    const urlParams = new URLSearchParams(window.location.search);
    const currentChannelName = urlParams.get("channel");
    // BACK TO CHANNEL
    const backToChannelLink = document.getElementById("backToChannelLink");

    if (backToChannelLink) {
        backToChannelLink.href =
            "channel.html?channel=" +
            encodeURIComponent(currentChannelName || "The Last September");
    }
    if (currentChannelName) {
       const channelTitle = document.querySelector(
    ".channel-profile-info h1"
);

        if (channelTitle) {
            channelTitle.textContent = currentChannelName;
        }
    }

    // A. Placeholder links
    const comingSoonLinks = document.querySelectorAll("[data-coming-soon]");

    comingSoonLinks.forEach(function(link) {
        link.addEventListener("click", function(event) {
            event.preventDefault();
            alert("This feature is coming soon to MYVERSE!");
        });
    });



// =================================
// CHANNEL INFO — LEAVE / REPORT MODAL
// =================================

const leaveButton = document.querySelector(".leave-community-btn");
const reportButton = document.querySelector(".report-community-btn");

// Create modal container
const communityModal = document.createElement("div");
communityModal.className = "myverse-confirm-overlay";
communityModal.innerHTML = `
    <div class="myverse-confirm-modal">

        <button type="button" class="modal-close-btn">&times;</button>

        <div class="modal-icon">♡</div>

        <h3 class="modal-title"></h3>
        <p class="modal-message"></p>

        <div class="modal-extra"></div>

        <div class="modal-actions">
            <button type="button" class="modal-cancel-btn">
                Cancel
            </button>

            <button type="button" class="modal-confirm-btn">
                Confirm
            </button>
        </div>

    </div>
`;

document.body.appendChild(communityModal);

const modalTitle = communityModal.querySelector(".modal-title");
const modalMessage = communityModal.querySelector(".modal-message");
const modalExtra = communityModal.querySelector(".modal-extra");
const modalConfirm = communityModal.querySelector(".modal-confirm-btn");
const modalCancel = communityModal.querySelector(".modal-cancel-btn");
const modalClose = communityModal.querySelector(".modal-close-btn");
const channelName = document.querySelector(
    ".channel-info-profile-details h1"
)?.textContent.trim() || "The Last September";
function closeCommunityModal() {
    communityModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

function openCommunityModal() {
    communityModal.classList.add("active");
    document.body.classList.add("modal-open");
}


// LEAVE COMMUNITY
if (leaveButton) {
    leaveButton.addEventListener("click", function() {

        modalTitle.textContent = "Leave this Community?";
        modalMessage.textContent =
            `Are you sure you want to leave ${channelName}? You won't receive updates from this community anymore.`;

        modalExtra.innerHTML = "";
        modalConfirm.textContent = "Leave";
        modalConfirm.className = "modal-confirm-btn danger-btn";

        openCommunityModal();

        modalConfirm.onclick = function() {

            // 1. REMOVE FROM FOLLOWING
            let followedChannels = JSON.parse(
                localStorage.getItem("myverseFollowedChannels") || "[]"
            );

            followedChannels = followedChannels.filter(
                name => name !== channelName
            );

            localStorage.setItem(
                "myverseFollowedChannels",
                JSON.stringify(followedChannels)
            );

            // 2. UPDATE FOLLOWER COUNT
            let followerCounts = JSON.parse(
                localStorage.getItem("myverseFollowerCounts") || "{}"
            );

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

                localStorage.setItem(
                    "myverseFollowerCounts",
                    JSON.stringify(followerCounts)
                );
            }
            // SAVE LEFT CHANNEL
            let leftChannels = JSON.parse(
                localStorage.getItem("myverseLeftChannels") || "[]"
            );

            if (!leftChannels.includes(channelName)) {
                leftChannels.push(channelName);
            }

            localStorage.setItem(
                "myverseLeftChannels",
                JSON.stringify(leftChannels)
            );
            // 3. REDIRECT TO COMMUNITY
            window.location.href = "community.html";
        };
    });
}



// REPORT COMMUNITY
if (reportButton) {
    reportButton.addEventListener("click", function() {

        modalTitle.textContent = "Report this Community?";
        modalMessage.textContent =
            "Please select a reason for reporting this community.";

        modalExtra.innerHTML = `
            <select class="report-reason-select">
                <option value="">Select a reason</option>
                <option value="Inappropriate content">Inappropriate content</option>
                <option value="Harassment or bullying">Harassment or bullying</option>
                <option value="Spam">Spam</option>
                <option value="Fake information">Fake information</option>
                <option value="Other">Other</option>
            </select>

            <textarea class="report-details-input"
                placeholder="Additional details (optional)"
                rows="3"></textarea>

            <p class="report-error"></p>
        `;

        modalConfirm.textContent = "Submit Report";
        modalConfirm.className = "modal-confirm-btn danger-btn";

        openCommunityModal();

        modalConfirm.onclick = function() {

            const reason = communityModal.querySelector(
                ".report-reason-select"
            ).value;

            const error = communityModal.querySelector(".report-error");

            if (!reason) {
                error.textContent = "Please select a reason first.";
                return;
            }

            closeCommunityModal();

            modalTitle.textContent = "Report Submitted";
            modalMessage.textContent =
                "Thank you for helping keep MYVERSE safe. Your report has been recorded.";

            modalExtra.innerHTML = "";
            modalConfirm.textContent = "Done";
            modalConfirm.className = "modal-confirm-btn";

            openCommunityModal();

            modalConfirm.onclick = closeCommunityModal;
        };
    });
}

// CLOSE MODAL
modalCancel.addEventListener("click", closeCommunityModal);
modalClose.addEventListener("click", closeCommunityModal);

communityModal.addEventListener("click", function(event) {
    if (event.target === communityModal) {
        closeCommunityModal();
    }
});

document.addEventListener("keydown", function(event) {
    if (
        event.key === "Escape" &&
        communityModal.classList.contains("active")
    ) {
        closeCommunityModal();
    }
});
}


/* =================================
   CHANNEL INFO — MEDIA GALLERY
================================= */

if (document.body.classList.contains("channel-info-body")) {

    const mediaItems = document.querySelectorAll(".channel-media-item");
    const viewAllButton = document.querySelector(".channel-view-all");

    // AMBIL SEMUA MEDIA
    const mediaImages = Array.from(mediaItems).map(function(item) {
        const img = item.querySelector("img");

        return {
            src: img.src,
            alt: img.alt
        };
    });

    // BUAT GALLERY OVERLAY
    const galleryOverlay = document.createElement("div");
    galleryOverlay.className = "media-gallery-overlay";

    galleryOverlay.innerHTML = `
        <div class="media-gallery-header">
            <button class="gallery-back-btn" type="button">← Back</button>
            <h2>Media & Links</h2>
            <button class="gallery-close-btn" type="button">✕</button>
        </div>

        <div class="media-gallery-content">

            <!-- CATEGORY TABS -->
            <div class="media-gallery-tabs">

                <button class="media-tab active"
                    data-gallery-tab="media" type="button">
                    Media <span>${mediaImages.length}</span>
                </button>

                <button class="media-tab"
                    data-gallery-tab="docs" type="button">
                    Docs <span>0</span>
                </button>

                <button class="media-tab"
                    data-gallery-tab="links" type="button">
                    Links <span>2</span>
                </button>

            </div>

            <!-- MEDIA PANEL -->
            <div class="media-gallery-panel active"
                data-gallery-panel="media">

                <div class="media-gallery-full-grid"></div>

            </div>

            <!-- DOCS PANEL -->
            <div class="media-gallery-panel"
                data-gallery-panel="docs">

                <div class="gallery-empty-state">
                    <span>▤</span>
                    <h3>No Documents Yet</h3>
                    <p>Shared documents will appear here.</p>
                </div>

            </div>

            <!-- LINKS PANEL -->
            <div class="media-gallery-panel"
                data-gallery-panel="links">

                <div class="gallery-links-list">

                    <a href="#" class="gallery-link-item"
                        data-coming-soon>

                        <span class="gallery-link-icon">✦</span>

                        <span class="gallery-link-details">
                            <strong>Story Playlist</strong>
                            <small>Music from The Last September universe</small>
                        </span>

                        <span class="gallery-link-arrow">↗</span>

                    </a>

                    <a href="#" class="gallery-link-item"
                        data-coming-soon>

                        <span class="gallery-link-icon">✉</span>

                        <span class="gallery-link-details">
                            <strong>Author's Social Media</strong>
                            <small>Follow the author's updates</small>
                        </span>

                        <span class="gallery-link-arrow">↗</span>

                    </a>

                </div>

            </div>

        </div>
    `;

    // BUAT IMAGE VIEWER
    const imageViewer = document.createElement("div");
    imageViewer.className = "media-image-viewer";

    imageViewer.innerHTML = `
        <div class="media-viewer-header">
            <button class="viewer-back-btn" type="button">← Back</button>
            <span class="viewer-counter"></span>
            <button class="viewer-close-btn" type="button">✕</button>
        </div>

        <div class="media-viewer-content">
            <button class="viewer-prev-btn" type="button">‹</button>
            <img class="viewer-image" src="" alt="">
            <button class="viewer-next-btn" type="button">›</button>
        </div>

        <p class="viewer-image-caption"></p>
    `;

    document.body.appendChild(galleryOverlay);
    document.body.appendChild(imageViewer);

    // AMBIL ELEMEN
    const galleryGrid = galleryOverlay.querySelector(
        ".media-gallery-full-grid"
    );

    const galleryBack = galleryOverlay.querySelector(
        ".gallery-back-btn"
    );

    const galleryClose = galleryOverlay.querySelector(
        ".gallery-close-btn"
    );

    const viewerBack = imageViewer.querySelector(
        ".viewer-back-btn"
    );

    const viewerClose = imageViewer.querySelector(
        ".viewer-close-btn"
    );

    const viewerImg = imageViewer.querySelector(
        ".viewer-image"
    );

    const viewerCounter = imageViewer.querySelector(
        ".viewer-counter"
    );

    const viewerCaption = imageViewer.querySelector(
        ".viewer-image-caption"
    );

    const prevButton = imageViewer.querySelector(
        ".viewer-prev-btn"
    );

    const nextButton = imageViewer.querySelector(
        ".viewer-next-btn"
    );

    let currentImageIndex = 0;
    let previousView = "info";

    /* =================================
       CATEGORY TAB NAVIGATION
    ================================= */

    const galleryTabs = galleryOverlay.querySelectorAll(
        "[data-gallery-tab]"
    );

    const galleryPanels = galleryOverlay.querySelectorAll(
        "[data-gallery-panel]"
    );

    galleryTabs.forEach(function(tab) {

        tab.addEventListener("click", function() {

            const target = tab.dataset.galleryTab;

            galleryTabs.forEach(function(item) {
                item.classList.remove("active");
            });

            galleryPanels.forEach(function(panel) {
                panel.classList.remove("active");
            });

            tab.classList.add("active");

            const selectedPanel = galleryOverlay.querySelector(
                `[data-gallery-panel="${target}"]`
            );

            if (selectedPanel) {
                selectedPanel.classList.add("active");
            }

        });

    });

    /* =================================
       GALLERY FUNCTIONS
    ================================= */

    function openGallery() {
        galleryOverlay.classList.add("active");
        document.body.classList.add("media-overlay-open");
    }

    function closeGallery() {
        galleryOverlay.classList.remove("active");
        document.body.classList.remove("media-overlay-open");
    }

    /* =================================
       IMAGE VIEWER
    ================================= */

    function showImage(index) {

        if (index < 0 || index >= mediaImages.length) return;

        currentImageIndex = index;

        const image = mediaImages[index];

        viewerImg.src = image.src;
        viewerImg.alt = image.alt;

        viewerCounter.textContent =
            `${index + 1} / ${mediaImages.length}`;

        viewerCaption.textContent = image.alt;

        prevButton.disabled = index === 0;
        nextButton.disabled = index === mediaImages.length - 1;

        imageViewer.classList.add("active");
    }

    function openImageViewer(index, fromGallery) {

        previousView = fromGallery ? "gallery" : "info";

        showImage(index);
    }

    function backFromViewer() {

        imageViewer.classList.remove("active");

        if (previousView === "info") {
            closeGallery();
        }
    }

    /* =================================
       CREATE MEDIA GRID
    ================================= */

    mediaImages.forEach(function(image, index) {

        const item = document.createElement("button");

        item.type = "button";
        item.className = "media-gallery-full-item";

        const img = document.createElement("img");

        img.src = image.src;
        img.alt = image.alt;

        item.appendChild(img);

        item.addEventListener("click", function() {
            openImageViewer(index, true);
        });

        galleryGrid.appendChild(item);

    });

    /* =================================
       EVENT LISTENERS
    ================================= */

    // VIEW ALL
    if (viewAllButton) {

        viewAllButton.addEventListener("click", function(event) {
            event.preventDefault();
            openGallery();
        });

    }

    // CLICK IMAGE FROM CHANNEL INFO
    mediaItems.forEach(function(item, index) {

        item.addEventListener("click", function(event) {
            event.preventDefault();
            openImageViewer(index, false);
        });

    });

    // GALLERY BACK & CLOSE
    galleryBack.addEventListener("click", closeGallery);
    galleryClose.addEventListener("click", closeGallery);

    // VIEWER BACK & CLOSE
    viewerBack.addEventListener("click", backFromViewer);
    viewerClose.addEventListener("click", backFromViewer);

    // NEXT & PREVIOUS IMAGE
    prevButton.addEventListener("click", function() {
        showImage(currentImageIndex - 1);
    });

    nextButton.addEventListener("click", function() {
        showImage(currentImageIndex + 1);
    });

    // LINKS PLACEHOLDER
    galleryOverlay.querySelectorAll("[data-coming-soon]").forEach(
        function(link) {

            link.addEventListener("click", function(event) {
                event.preventDefault();
                alert("This link is coming soon to MYVERSE!");
            });

        }
    );

    // CLICK OUTSIDE
    galleryOverlay.addEventListener("click", function(event) {

        if (event.target === galleryOverlay) {
            closeGallery();
        }

    });

    imageViewer.addEventListener("click", function(event) {

        if (event.target === imageViewer) {
            backFromViewer();
        }

    });

    // KEYBOARD NAVIGATION
    document.addEventListener("keydown", function(event) {

        if (imageViewer.classList.contains("active")) {

            if (event.key === "Escape" || event.key === "Backspace") {
                backFromViewer();
            }

            if (event.key === "ArrowLeft") {
                showImage(currentImageIndex - 1);
            }

            if (event.key === "ArrowRight") {
                showImage(currentImageIndex + 1);
            }

        } else if (galleryOverlay.classList.contains("active")) {

            if (event.key === "Escape" || event.key === "Backspace") {
                closeGallery();
            }

        }

    });

}
/* =================================
   CHANNEL POSTS — LIKE, COMMENT, SHARE
================================= */

if (document.body.classList.contains("channel-detail-body")) {

    // LIKE BUTTON
    document.addEventListener("click", function(e) {
        const likeButton = e.target.closest('[data-post-action="like"]');
        if (!likeButton) return;

        const count = likeButton.querySelector("span");
        if (!count) return;

        let likes = Number(count.textContent);

        if (likeButton.classList.contains("liked")) {
            likes--;
            likeButton.classList.remove("liked");
            likeButton.innerHTML = `♡ <span>${likes}</span>`;
        } else {
            likes++;
            likeButton.classList.add("liked");
            likeButton.innerHTML = `♥ <span>${likes}</span>`;
        }
    });


    // COMMENT PANEL
    


    // SHARE POST
    document.addEventListener("click", async function(e) {
        const shareButton = e.target.closest('[data-post-action="share"]');
        if (!shareButton) return;

        const post = shareButton.closest(
            ".author-update, .discussion-post"
        );

        if (!post || !post.id) return;

        const shareUrl = window.location.origin +
            window.location.pathname + "#" + post.id;

        const shareData = {
            title: "MYVERSE — The Last September",
            text: "Check out this post on The Last September!",
            url: shareUrl
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(shareUrl);
                alert("Post link copied!");
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                try {
                    await navigator.clipboard.writeText(shareUrl);
                    alert("Post link copied!");
                } catch {
                    alert("Unable to share this post.");
                }
            }
        }
    });

}
/* =================================
   CHANNEL POLL — VOTING
================================= */

if (document.body.classList.contains("channel-detail-body")) {

    document.querySelectorAll(".channel-poll").forEach(function(poll) {

        const options = poll.querySelectorAll(".poll-option");
        const totalText = poll.querySelector(".poll-total");

        let totalVotes = 0;

        const voteCounts = [];

        options.forEach(function(option) {
            const percentage = Number(
                option.querySelector("span:last-child").textContent.replace("%", "")
            );

            voteCounts.push(percentage);
        });

        const initialTotal = 248;

        voteCounts.forEach(function(percentage) {
            totalVotes += Math.round(initialTotal * percentage / 100);
        });

        let hasVoted = false;

        options.forEach(function(option, index) {

            option.addEventListener("click", function() {

                if (hasVoted) return;

                hasVoted = true;

                const voteIndex = index;
                const votes = voteCounts.map(function(percentage) {
                    return Math.round(initialTotal * percentage / 100);
                });

                votes[voteIndex]++;
                totalVotes++;

                const newTotal = votes.reduce(function(a, b) {
                    return a + b;
                }, 0);

                options.forEach(function(item, i) {

                    const percentage = Math.round(
                        votes[i] / newTotal * 100
                    );

                    item.querySelector("span:last-child").textContent =
                        percentage + "%";

                    item.classList.add("poll-voted");

                    if (i === voteIndex) {
                        item.classList.add("selected");
                    }

                    item.disabled = true;
                });

                totalText.textContent =
                    newTotal + " votes · Thank you for voting! ♡";

            });

        });

    });

}
/* =================================
   CHANNEL POST — OPEN DETAIL PAGE
================================= */

/* =================================
   CHANNEL POST — SEND DATA TO DETAIL
================================= */

if (document.body.classList.contains("channel-detail-body")) {

    document.addEventListener("click", function(e) {

        const commentButton = e.target.closest(
            '[data-post-action="comment"]'
        );

        if (!commentButton) return;

        const post = commentButton.closest(
            ".author-update, .discussion-post"
        );

        if (!post) return;

        const author = post.querySelector(
            ".update-author h3, .discussion-user h3"
        );

        const avatar = post.querySelector(
            ".update-author img, .discussion-user img"
        );

        const time = post.querySelector(
            ".update-author span, .discussion-user span"
        );

        const content = post.querySelector(
            ".update-content, .discussion-content"
        );

        const likeButton = post.querySelector(
            '[data-post-action="like"]'
        );

        const commentCount = commentButton.querySelector("span");

        const likeCount = likeButton?.querySelector("span");

        const postData = {
            id: post.id,
            author: author?.textContent.trim() || "Unknown Author",
            avatar: avatar?.src || "",
            time: time?.textContent.trim() || "",
            content: content?.innerHTML || "",
            likes: likeCount?.textContent || "0",
            comments: commentCount?.textContent || "0"
        };

        sessionStorage.setItem(
            "myverseSelectedPost",
            JSON.stringify(postData)
        );

        window.location.href =
            "post-detail.html?post=" + encodeURIComponent(post.id);

    });

}
/* =================================
   POST DETAIL — DISPLAY SELECTED POST
================================= */

if (document.body.classList.contains("post-detail-body")) {

    const savedPost = sessionStorage.getItem(
        "myverseSelectedPost"
    );

    if (savedPost) {

        const post = JSON.parse(savedPost);

        document.getElementById("detailAuthorAvatar").src =
            post.avatar;

        document.getElementById("detailAuthorName").textContent =
            post.author;

        document.getElementById("detailPostTime").textContent =
            post.time;

        document.getElementById("detailPostContent").innerHTML =
            post.content;

        document.getElementById("detailLikeCount").textContent =
            post.likes;

        document.getElementById("detailCommentCount").textContent =
            post.comments;

    }

}

/* =================================
   POST DETAIL — COMMENT SYSTEM
================================= */

if (document.body.classList.contains("post-detail-body")) {

    const commentList = document.getElementById("postCommentList");
    const commentInput = document.getElementById("newCommentInput");
    const submitButton = document.getElementById("submitCommentBtn");
    const commentCount = document.getElementById("detailCommentCount");
    const charCount = document.getElementById("commentCharCount");
    const sortSelect = document.getElementById("commentsSort");

    // Unique storage for each post
    const postId =
        document.querySelector('[data-post-action="comment"]')?.dataset.postId
        || "default-post";

    const storageKey = "myverseComments_" + postId;

    if (!commentList || !commentInput || !submitButton) {
        console.warn("Comment system elements not found.");
    } else {

       // STARTER COMMENTS
const starterComments = [
    {
        id: 1,
        username: "midnightreader",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        text: "I genuinely love how this story keeps getting more interesting. Can't wait for the next update!",
        createdAt: Date.now() - 3600000,
        likes: 12,
        liked: false,
        replies: [
            {
                id: 11,
                username: "oliviabennett",
                avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
                text: "Thank you so much for reading! ♡",
                createdAt: Date.now() - 1800000,
                likes: 3,
                liked: false,
                replies: []
            }
        ]
    },
    {
        id: 2,
        username: "softpages",
        avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
        text: "The details in this update??? Olivia, you never disappoint.",
        createdAt: Date.now() - 7200000,
        likes: 8,
        liked: false,
        replies: []
    }
];

        // LOAD COMMENTS
        let comments = JSON.parse(
            localStorage.getItem(storageKey)
        );

        if (!comments) {
            comments = starterComments;
            saveComments();
        }
        
// UPDATE OLD COMMENT AVATARS
const profileAvatars = {
    midnightreader: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    softpages: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150",
    oliviabennett: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
};

function updateCommentAvatars(list) {
    list.forEach(function(comment) {

        if (profileAvatars[comment.username]) {
            comment.avatar = profileAvatars[comment.username];
        }

        if (comment.replies && comment.replies.length > 0) {
            updateCommentAvatars(comment.replies);
        }

    });
}

updateCommentAvatars(comments);
saveComments();


        function saveComments() {
            localStorage.setItem(
                storageKey,
                JSON.stringify(comments)
            );
        }

        // COUNT ALL COMMENTS AND REPLIES
        function getTotalComments(list) {
            return list.reduce((total, comment) => {
                return total + 1 + getTotalComments(comment.replies || []);
            }, 0);
        }

        function updateCommentCount() {
            if (commentCount) {
                commentCount.textContent = getTotalComments(comments);
            }
        }

        // FORMAT COMMENT TIME
        function formatTime(timestamp) {
            const difference = Date.now() - timestamp;
            const minutes = Math.floor(difference / 60000);

            if (minutes < 1) return "Just now";
            if (minutes < 60) return minutes + "m ago";

            const hours = Math.floor(minutes / 60);
            if (hours < 24) return hours + "h ago";

            const days = Math.floor(hours / 24);
            return days + "d ago";
        }

        // FIND COMMENT
        function findComment(list, id) {
            for (const comment of list) {
                if (comment.id === id) return comment;

                const found = findComment(comment.replies || [], id);
                if (found) return found;
            }

            return null;
        }

        // RENDER COMMENTS
        function renderComments() {

            let displayedComments = [...comments];

            if (sortSelect?.value === "oldest") {
                displayedComments.sort(
                    (a, b) => a.createdAt - b.createdAt
                );
            } else if (sortSelect?.value === "popular") {
                displayedComments.sort(
                    (a, b) => b.likes - a.likes
                );
            } else {
                displayedComments.sort(
                    (a, b) => b.createdAt - a.createdAt
                );
            }

            commentList.innerHTML = "";

            displayedComments.forEach(comment => {
                commentList.appendChild(createCommentElement(comment));
            });

            updateCommentCount();
        }

        // CREATE COMMENT ELEMENT
        function createCommentElement(comment) {

            const article = document.createElement("article");
            article.className = "post-comment";

            const header = document.createElement("div");
            header.className = "comment-author";

         const avatarElement = document.createElement("img");

avatarElement.className = "comment-avatar";
avatarElement.alt = "Profile picture";

if (comment.avatar && comment.avatar.startsWith("http")) {
    avatarElement.src = comment.avatar;
} else {
    avatarElement.src =
        "https://ui-avatars.com/api/?name=" +
        encodeURIComponent(comment.username) +
        "&background=e8cbd1&color=49372f";
        }

        header.innerHTML = `
            <div>
                <strong class="comment-username"></strong>
                <span class="comment-time"></span>
            </div>
        `;

header.prepend(avatarElement);
            header.querySelector(".comment-username").textContent =
                comment.username;

            header.querySelector(".comment-time").textContent =
                formatTime(comment.createdAt);

            const content = document.createElement("p");
            content.className = "comment-content";
            content.textContent = comment.text;

            const actions = document.createElement("div");
            actions.className = "comment-actions";

            actions.innerHTML = `
                <button type="button"
                    data-comment-action="like"
                    data-comment-id="${comment.id}"
                    class="${comment.liked ? "comment-like-btn liked" : "comment-like-btn"}">
                    ${comment.liked ? "♥" : "♡"}
                    <span>${comment.likes}</span>
                </button>

                <button type="button"
                    data-comment-action="reply"
                    data-comment-id="${comment.id}">
                    ↩ Reply
                </button>
            `;

            article.append(header, content, actions);

            // NESTED REPLIES
            if (comment.replies && comment.replies.length > 0) {

                const repliesContainer = document.createElement("div");
                repliesContainer.className = "comment-replies";

                comment.replies.forEach(reply => {
                    repliesContainer.appendChild(
                        createCommentElement(reply)
                    );
                });

                article.appendChild(repliesContainer);
            }

            return article;
        }

        // SUBMIT NEW COMMENT
        function submitComment() {

            const message = commentInput.value.trim();

            if (!message) return;

            const newComment = {
                id: Date.now(),
                username: "You",
                avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150",
                text: message,
                createdAt: Date.now(),
                likes: 0,
                liked: false,
                replies: []
            };

            comments.push(newComment);

            saveComments();

            commentInput.value = "";
            charCount.textContent = "0/1000";

            renderComments();
        }

        submitButton.addEventListener("click", submitComment);

        commentInput.addEventListener("keydown", function(e) {
            if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submitComment();
            }
        });

        // CHARACTER COUNTER
        commentInput.addEventListener("input", function() {
            charCount.textContent =
                commentInput.value.length + "/1000";
        });

        // SORT COMMENTS
        sortSelect?.addEventListener("change", renderComments);

        // LIKE AND REPLY BUTTONS
        commentList.addEventListener("click", function(e) {

            const button = e.target.closest("[data-comment-action]");
            if (!button) return;

            const id = Number(button.dataset.commentId);
            const action = button.dataset.commentAction;

            const comment = findComment(comments, id);
            if (!comment) return;

            // LIKE COMMENT
            if (action === "like") {

                comment.liked = !comment.liked;

                comment.likes += comment.liked ? 1 : -1;

                saveComments();
                renderComments();
            }

            // REPLY TO COMMENT
            if (action === "reply") {

                const existingComposer =
                    button.closest(".post-comment")
                    .querySelector(".comment-reply-composer");

                if (existingComposer) {
                    existingComposer.remove();
                    return;
                }

                const composer = document.createElement("div");
                composer.className = "comment-reply-composer";

                composer.innerHTML = `
                    <textarea rows="2"
                        maxlength="1000"
                        placeholder="Write a reply..."></textarea>
                    <button type="button">Reply</button>
                `;

                button.closest(".post-comment")
                    .appendChild(composer);

                const replyInput = composer.querySelector("textarea");
                const replyButton = composer.querySelector("button");

                replyInput.focus();

                function submitReply() {

                    const message = replyInput.value.trim();
                    if (!message) return;

                    comment.replies.push({
                        id: Date.now(),
                        username: "You",
                        avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150",
                        text: message,
                        createdAt: Date.now(),
                        likes: 0,
                        liked: false,
                        replies: []
                    });

                    saveComments();
                    renderComments();
                }

                replyButton.addEventListener("click", submitReply);

                replyInput.addEventListener("keydown", function(event) {
                    if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        submitReply();
                    }
                });
            }
        });

        // INITIAL DISPLAY
        renderComments();
    }
}
// POST DETAIL — LIKE & SHARE

if (document.body.classList.contains("post-detail-body")) {

    const likeButton = document.querySelector(
        '[data-post-action="like"]'
    );

    const shareButton = document.querySelector(
        '[data-post-action="share"]'
    );

    // LIKE BUTTON
    if (likeButton) {
        likeButton.addEventListener("click", function () {
            const likeCount = document.getElementById("detailLikeCount");

            let currentLikes = Number(likeCount.textContent);

            const isLiked = likeButton.classList.toggle("liked");

            currentLikes = isLiked
                ? currentLikes + 1
                : currentLikes - 1;

            likeCount.textContent = currentLikes;

            likeButton.firstChild.textContent = isLiked ? "♥ " : "♡ ";
        });
    }

    // SHARE BUTTON
    if (shareButton) {
        shareButton.addEventListener("click", async function () {
            const shareData = {
                title: document.getElementById("detailAuthorName").textContent,
                text: document.getElementById("detailPostContent").textContent,
                url: window.location.href
            };

            try {
                if (navigator.share) {
                    await navigator.share(shareData);
                } else {
                    await navigator.clipboard.writeText(shareData.url);
                    alert("Post link copied!");
                }
            } catch (error) {
                console.log("Share cancelled or unavailable:", error);
            }
        });
    }
}


/* =========================================
   COMMUNITY — FOLLOW / UNFOLLOW SYSTEM
========================================= */

if (document.querySelector(".community-page")) {

    const followButtons = document.querySelectorAll(
        ".discover-channel-item .channel-follow-btn"
    );

    const channelList = document.querySelector(".channel-list");
    // REMOVE CHANNELS THAT HAVE BEEN LEFT
const leftChannels = JSON.parse(
    localStorage.getItem("myverseLeftChannels") || "[]"
);

channelList.querySelectorAll(".channel-item").forEach(function(item) {
    const channelName = item.dataset.channelName;

    if (leftChannels.includes(channelName)) {
        item.remove();
    }
});
    let followedChannels = JSON.parse(
        localStorage.getItem("myverseFollowedChannels") || "[]"
    );

    let followerCounts = JSON.parse(
        localStorage.getItem("myverseFollowerCounts") || "{}"
    );

    // Convert angka seperti 1.2K menjadi 1200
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

    // Format angka followers
    function formatFollowerCount(number) {
        if (number >= 1000000) {
            return (number / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
        }

        if (number >= 1000) {
            return (number / 1000).toFixed(1).replace(/\.0$/, "") + "K";
        }

        return number.toString();
    }

    // Update tampilan tombol dan followers
    function updateFollowButton(button, isFollowing) {
        const card = button.closest(".discover-channel-item");
        const channelName = card.querySelector("h3").textContent.trim();
        const followerElement = card.querySelector(".channel-followers");

        button.textContent = isFollowing ? "Following ✓" : "+ Follow";
        button.classList.toggle("is-following", isFollowing);
        button.setAttribute("aria-pressed", isFollowing);

        followerElement.textContent =
            formatFollowerCount(followerCounts[channelName]) + " followers";
    }

    // Membuat item channel di My Channels
    function createMyChannel(card) {
        const channelName = card.querySelector("h3").textContent.trim();
        const image = card.querySelector(".channel-avatar img");
        const author = card.querySelector(".channel-author");

        // Jangan membuat item duplikat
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
                <img src="${image.src}" alt="${channelName}">
            </div>

            <div class="channel-info">
                <div class="channel-title">
                    <h3>${channelName}</h3>
                    <span class="channel-time">Just now</span>
                </div>

                <p class="channel-author">${author.textContent}</p>

                <p class="channel-preview">
                    You're now following this channel. Stay tuned for new updates!
                </p>
            </div>
        `;

        // Selalu letakkan channel baru di paling atas
        channelList.prepend(channelItem);
    }

    // Menghapus channel dari My Channels
    function removeMyChannel(channelName) {
        const channelItem = [...channelList.querySelectorAll(".channel-item")]
            .find(item => item.dataset.channelName === channelName);

        if (channelItem) {
            channelItem.remove();
        }
    }

    // Inisialisasi followers dan tampilan awal
    followButtons.forEach(function(button) {
        const card = button.closest(".discover-channel-item");
        const channelName = card.querySelector("h3").textContent.trim();
        const followerElement = card.querySelector(".channel-followers");

        const baseCount = parseFollowerCount(followerElement.textContent);

        // Jika belum pernah tersimpan, gunakan angka awal dari HTML
        if (followerCounts[channelName] === undefined) {
            followerCounts[channelName] =
                baseCount + (followedChannels.includes(channelName) ? 1 : 0);
        }

        const isFollowing = followedChannels.includes(channelName);

        updateFollowButton(button, isFollowing);

     // Tampilkan kembali channel yang sudah di-follow
        if (isFollowing) {
            createMyChannel(card);

            // Sembunyikan dari Discover Channels
            card.style.display = "none";
        } else {
            card.style.display = "";
        }
       // Event Follow / Unfollow
button.addEventListener("click", function() {

    const isCurrentlyFollowing =
        followedChannels.includes(channelName);

    if (isCurrentlyFollowing) {

        // UNFOLLOW
        followedChannels = followedChannels.filter(
            name => name !== channelName
        );

        followerCounts[channelName] = Math.max(
            0,
            followerCounts[channelName] - 1
        );

        removeMyChannel(channelName);

    } else {

        // FOLLOW
        followedChannels.push(channelName);

        followerCounts[channelName] += 1;

        createMyChannel(card);
    }

    // Update Discover visibility
    card.style.display = isCurrentlyFollowing ? "" : "none";

    // Simpan perubahan
    localStorage.setItem(
        "myverseFollowedChannels",
        JSON.stringify(followedChannels)
    );

    localStorage.setItem(
        "myverseFollowerCounts",
        JSON.stringify(followerCounts)
    );

        updateFollowButton(
        button,
        !isCurrentlyFollowing
    );

});


// TUTUP FOLLOW BUTTONS FOREACH
});

// TUTUP COMMUNITY SYSTEM
}
// CHANNEL FOLLOWING SYSTEM
// =====================================

const channelFollowBtn = document.getElementById("channelFollowBtn");

if (channelFollowBtn) {

    const channelName = document.querySelector(
        ".channel-profile-info h1"
    ).textContent.trim();

    function getFollowedChannels() {
        return JSON.parse(
            localStorage.getItem("myverseFollowedChannels") || "[]"
        );
    }

    function updateFollowButton() {
        const followedChannels = getFollowedChannels();
        const isFollowing = followedChannels.includes(channelName);

        if (isFollowing) {
            channelFollowBtn.textContent = "✓ Following";
            channelFollowBtn.classList.add("following");
        } else {
            channelFollowBtn.textContent = "+ Follow Channel";
            channelFollowBtn.classList.remove("following");
        }
    }

    // CHECK STATUS
    updateFollowButton();

    // FOLLOW / UNFOLLOW
    channelFollowBtn.addEventListener("click", function() {
        let followedChannels = getFollowedChannels();

        if (followedChannels.includes(channelName)) {
            followedChannels = followedChannels.filter(
                name => name !== channelName
            );
        } else {
            followedChannels.push(channelName);
        }

        localStorage.setItem(
            "myverseFollowedChannels",
            JSON.stringify(followedChannels)
        );

        updateFollowButton();

        window.dispatchEvent(
            new Event("myverseFollowingUpdated")
        );
    });

    // LISTEN FOR CHANGES
    window.addEventListener("myverseFollowingUpdated", updateFollowButton);

    window.addEventListener("storage", function(event) {
        if (event.key === "myverseFollowedChannels") {
            updateFollowButton();
        }
    });
}

/* =================================
   MYVERSE — STORY CARD NAVIGATION
================================= */

document.addEventListener("click", function(event) {

    // Jangan pindah halaman saat tombol Save diklik
    if (event.target.closest(".save-button")) return;

    const storyCard = event.target.closest("[data-story-id]");

    if (!storyCard) return;

    const storyId = storyCard.dataset.storyId;

    if (!storyId) return;

    window.location.href =
        "story.html?id=" + encodeURIComponent(storyId);

});
// MODE SWITCHER
document.querySelectorAll(".mode-option").forEach(button => {
    button.addEventListener("click", () => {

        const mode = button.dataset.mode;

        if (mode === "reader") {
            window.location.href = "index.html";
        }

        if (mode === "author") {
            window.location.href = "author.html";
        }

    });
});
