document.addEventListener("DOMContentLoaded", function () {

    const mainSearch = document.getElementById("mainSearch");
    const clearSearch = document.getElementById("clearSearch");

    const searchResults = document.getElementById("searchResults");
    const noResults = document.getElementById("noResults");

    const resultsTitle = document.getElementById("resultsTitle");
    const resultsCount = document.getElementById("resultsCount");

    const searchTabs = document.querySelectorAll(".search-tab");

    let activeFilter = "all";


    // SAMPLE SEARCH DATA

    const searchData = [

        // STORIES
        {
            type: "stories",
            title: "The Last Summer",
            description: "A story about friendship, love, and unforgettable memories.",
            author: "AyuWrites",
            genre: "Romance, Teen Fiction",
            keyword: "summer school friendship"
        },
        {
            type: "stories",
            title: "Midnight Memories",
            description: "Two strangers meet under the same midnight sky.",
            author: "Moonwriter",
            genre: "Drama, Romance",
            keyword: "midnight memories drama"
        },
        {
            type: "stories",
            title: "Behind The Mask",
            description: "Not everything is what it seems in this mysterious school.",
            author: "Celine",
            genre: "Mystery, Thriller",
            keyword: "school mystery thriller"
        },
        {
            type: "stories",
            title: "Dear Stranger",
            description: "An unexpected friendship changes everything.",
            author: "MidnightAuthor",
            genre: "Friendship, Romance",
            keyword: "stranger friendship"
        },


        // AUTHORS
        {
            type: "authors",
            name: "AyuWrites",
            description: "Writing stories that feel like home.",
            details: "12 Stories · Romance & Drama"
        },
        {
            type: "authors",
            name: "Moonwriter",
            description: "Turning little thoughts into stories.",
            details: "8 Stories · Fantasy & Romance"
        },
        {
            type: "authors",
            name: "Celine",
            description: "A storyteller who loves unexpected endings.",
            details: "15 Stories · Mystery & Teen Fiction"
        },


        // USERS
        {
            type: "users",
            name: "Nara",
            description: "Story lover and midnight reader.",
            details: "Member of MYVERSE"
        },
        {
            type: "users",
            name: "Diana",
            description: "Always looking for a new favorite AU.",
            details: "Member of MYVERSE"
        },
        {
            type: "users",
            name: "Raven",
            description: "Here to read, connect, and explore.",
            details: "Member of MYVERSE"
        }

    ];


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


    // GET SEARCHABLE TEXT

    function getSearchText(item) {

        if (item.type === "stories") {
            return [
                item.title,
                item.description,
                item.author,
                item.genre,
                item.keyword
            ].join(" ").toLowerCase();
        }

        return [
            item.name,
            item.description,
            item.details
        ].join(" ").toLowerCase();
    }


    // CREATE RESULT CARD

    function createCard(item) {

        const card = document.createElement("div");
        card.className = "search-card";

        if (item.type === "stories") {

            card.innerHTML = `
                <div class="result-avatar">✧</div>

                <div class="result-info">
                    <span class="result-type">Story / AU</span>
                    <h3>${escapeHTML(item.title)}</h3>
                    <p>${escapeHTML(item.description)}</p>
                    <div class="result-meta">
                        By ${escapeHTML(item.author)} · ${escapeHTML(item.genre)}
                    </div>
                </div>
            `;

        } else {

            const initial = item.name.charAt(0).toUpperCase();

            card.innerHTML = `
                <div class="result-avatar person">
                    ${escapeHTML(initial)}
                </div>

                <div class="result-info">
                    <span class="result-type">
                        ${item.type === "authors" ? "Author" : "User"}
                    </span>

                    <h3>${escapeHTML(item.name)}</h3>

                    <p>${escapeHTML(item.description)}</p>

                    <div class="result-meta">
                        ${escapeHTML(item.details)}
                    </div>
                </div>
            `;
        }

        return card;
    }


    // SEARCH FUNCTION

    function performSearch() {

        const keyword = mainSearch.value.trim().toLowerCase();

        clearSearch.style.display = keyword ? "block" : "none";

        const filteredResults = searchData.filter(item => {

            const matchesFilter =
                activeFilter === "all" || item.type === activeFilter;

            const matchesKeyword =
                !keyword || getSearchText(item).includes(keyword);

            return matchesFilter && matchesKeyword;
        });


        // UPDATE TITLE

        const titles = {
            all: "Explore Stories & People",
            stories: "Stories & AU",
            authors: "Discover Authors",
            users: "Find People"
        };

        resultsTitle.textContent = keyword
            ? `Search Results for "${mainSearch.value.trim()}"`
            : titles[activeFilter];


        // UPDATE COUNT

        resultsCount.textContent =
            `${filteredResults.length} results`;


        // CLEAR OLD RESULTS

        searchResults.innerHTML = "";


        // SHOW RESULTS

        if (filteredResults.length === 0) {

            noResults.hidden = false;

        } else {

            noResults.hidden = true;

            filteredResults.forEach(item => {
                searchResults.appendChild(createCard(item));
            });

        }
    }


    // SEARCH INPUT

    mainSearch.addEventListener("input", performSearch);


    // CLEAR SEARCH

    clearSearch.addEventListener("click", function () {

        mainSearch.value = "";
        mainSearch.focus();

        performSearch();

    });


    // FILTER TABS

    searchTabs.forEach(tab => {

        tab.addEventListener("click", function () {

            searchTabs.forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");

            activeFilter = this.dataset.filter;

            performSearch();

        });

    });


    // INITIAL DISPLAY

    performSearch();

});