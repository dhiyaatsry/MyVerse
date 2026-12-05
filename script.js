// Ambil elemen dari HTML
const menuButton = document.querySelector(".menu-button");
const closeButton = document.querySelector(".close-sidebar");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

// Fungsi membuka sidebar
function openSidebar() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
}

// Fungsi menutup sidebar
function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
}

// Klik hamburger untuk membuka
menuButton.addEventListener("click", openSidebar);

// Klik X untuk menutup
closeButton.addEventListener("click", closeSidebar);

// Klik area gelap untuk menutup
overlay.addEventListener("click", closeSidebar);
// GENRE DROPDOWN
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
