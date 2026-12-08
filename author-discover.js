
// =====================================
// MYVERSE - AUTHOR ANALYTICS
// =====================================

const savedStories = JSON.parse(
    localStorage.getItem("myverseStories") || "[]"
);

const publishedStories = savedStories.filter(
    story => story.status === "published"
);

const demoStats = JSON.parse(
    localStorage.getItem("myverseStoryStats") || "{}"
);

const $ = id => document.getElementById(id);

const viewsElement = $("analyticsViews");
const likesElement = $("analyticsLikes");
const commentsElement = $("analyticsComments");
const completionElement = $("analyticsCompletion");

const storySelect = $("analyticsStorySelect");

function getStats(storyId) {
    return demoStats[storyId] || {
        views: 0,
        likes: 0,
        comments: 0,
        completionRate: 0,
        dailyReads: [],
        chapters: []
    };
}

function safeNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? Math.max(0, number) : 0;
}

function escapeAnalytics(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// =====================================
// OVERVIEW STATISTICS
// =====================================

function renderOverview() {
    let totalViews = 0;
    let totalLikes = 0;
    let totalComments = 0;

    let weightedCompletion = 0;

    publishedStories.forEach(story => {
        const stats = getStats(story.id);

        const views = safeNumber(stats.views);

        totalViews += views;
        totalLikes += safeNumber(stats.likes);
        totalComments += safeNumber(stats.comments);

        weightedCompletion +=
            views * safeNumber(stats.completionRate);
    });

    const completionRate = totalViews
        ? Math.round(weightedCompletion / totalViews)
        : 0;

    viewsElement.textContent = totalViews.toLocaleString("id-ID");
    likesElement.textContent = totalLikes.toLocaleString("id-ID");
    commentsElement.textContent = totalComments.toLocaleString("id-ID");
    completionElement.textContent = completionRate + "%";
}

// =====================================
// READING ACTIVITY CHART
// =====================================

function renderReadingActivity() {
    const container = $("readingActivityChart");

    const activity = {};

    publishedStories.forEach(story => {
        const stats = getStats(story.id);

        (stats.dailyReads || []).forEach(item => {
            const date = String(item.date || "Unknown");

            activity[date] = (activity[date] || 0) +
                safeNumber(item.reads);
        });
    });

    const entries = Object.entries(activity).slice(-7);

    if (!entries.length) {
        container.innerHTML = `
            <div class="chart-empty">
                Reading activity will appear here when reader data is connected.
            </div>
        `;
        return;
    }

    const maxValue = Math.max(
        ...entries.map(item => item[1]),
        1
    );

    container.innerHTML = `
        <div class="activity-bars">
            ${entries.map(([date, reads]) => {
                const height = (reads / maxValue) * 100;

                return `
                    <div class="activity-bar-item">
                        <span class="bar-value">${reads}</span>

                        <div class="activity-bar-track">
                            <div class="activity-bar"
                                style="height:${height}%">
                            </div>
                        </div>

                        <span class="bar-date">
                            ${escapeAnalytics(date)}
                        </span>
                    </div>
                `;
            }).join("")}
        </div>
    `;
}

// =====================================
// STORY PERFORMANCE
// =====================================

function renderStoryPerformance() {
    const container = $("storyPerformanceList");

    if (!publishedStories.length) {
        container.innerHTML = `
            <div class="chart-empty">
                You haven't published any stories yet.
            </div>
        `;
        return;
    }

    container.innerHTML = publishedStories.map(story => {
        const stats = getStats(story.id);

        return `
            <div class="performance-story">

                <div class="performance-story-info">
                    <h3>${escapeAnalytics(story.title)}</h3>
                    <span>${escapeAnalytics(story.genre || "Story")}</span>
                </div>

                <div class="performance-metric">
                    <strong>${safeNumber(stats.views).toLocaleString("id-ID")}</strong>
                    <span>Reads</span>
                </div>

                <div class="performance-metric">
                    <strong>${safeNumber(stats.likes).toLocaleString("id-ID")}</strong>
                    <span>Likes</span>
                </div>

                <div class="performance-metric">
                    <strong>${safeNumber(stats.comments).toLocaleString("id-ID")}</strong>
                    <span>Comments</span>
                </div>

            </div>
        `;
    }).join("");
}

// =====================================
// STORY SELECTOR
// =====================================

function populateStorySelect() {
    storySelect.innerHTML = `
        <option value="">Choose a published story</option>
    `;

    publishedStories.forEach(story => {
        const option = document.createElement("option");

        option.value = story.id;
        option.textContent = story.title;

        storySelect.appendChild(option);
    });
}

// =====================================
// CHAPTER INSIGHTS
// =====================================

function renderChapterInsights(storyId) {
    const container = $("chapterAnalyticsContent");

    const story = publishedStories.find(
        item => String(item.id) === String(storyId)
    );

    if (!story) {
        container.innerHTML = `
            <div class="chart-empty">
                Select a story to see its chapter statistics.
            </div>
        `;

        renderChapterHighlights([]);
        renderDropoff([]);
        return;
    }

    const stats = getStats(story.id);
    const chapters = stats.chapters || [];

    if (!chapters.length) {
        container.innerHTML = `
            <div class="chart-empty">
                No chapter activity data is available yet.
            </div>
        `;

        renderChapterHighlights([]);
        renderDropoff([]);
        return;
    }

    const maxReaders = Math.max(
        ...chapters.map(chapter => safeNumber(chapter.readers)),
        1
    );

    container.innerHTML = `
        <div class="chapter-chart">

            <div class="chapter-chart-legend">
                <span><i class="legend-readers"></i> Readers</span>
                <span><i class="legend-likes"></i> Likes</span>
            </div>

            ${chapters.map((chapter, index) => {
                const readers = safeNumber(chapter.readers);
                const likes = safeNumber(chapter.likes);

                return `
                    <div class="chapter-chart-row">

                        <div class="chapter-chart-title">
                            <strong>
                                ${escapeAnalytics(chapter.title || "Chapter " + (index + 1))}
                            </strong>
                            <span>${readers} readers · ${likes} likes</span>
                        </div>

                        <div class="chapter-bar-track">
                            <div class="chapter-bar-readers"
                                style="width:${readers / maxReaders * 100}%">
                            </div>
                        </div>

                        <div class="chapter-bar-track likes-track">
                            <div class="chapter-bar-likes"
                                style="width:${likes / Math.max(...chapters.map(item => safeNumber(item.likes)), 1) * 100}%">
                            </div>
                        </div>

                    </div>
                `;
            }).join("")}

        </div>
    `;

    renderChapterHighlights(chapters);
    renderDropoff(chapters);
}

// =====================================
// MOST & LEAST LOVED CHAPTER
// =====================================

function renderChapterHighlights(chapters) {
    const most = $("mostLovedChapter");
    const least = $("leastLovedChapter");

    if (!chapters.length) {
        most.textContent = "—";
        least.textContent = "—";

        $("mostLovedDescription").textContent =
            "Chapter data will appear here.";

        $("leastLovedDescription").textContent =
            "Chapter data will appear here.";

        return;
    }

    const sorted = [...chapters].sort(
        (a, b) => safeNumber(b.likes) - safeNumber(a.likes)
    );

    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    most.textContent = highest.title || "Chapter";
    least.textContent = lowest.title || "Chapter";

    $("mostLovedDescription").textContent =
        safeNumber(highest.likes) + " likes from readers.";

    $("leastLovedDescription").textContent =
        safeNumber(lowest.likes) + " likes from readers.";
}

// =====================================
// READER DROP-OFF
// =====================================

function renderDropoff(chapters) {
    const container = $("readerDropoff");

    if (!chapters.length) {
        container.innerHTML = `
            <div class="chart-empty">
                Reader retention data is not available yet.
            </div>
        `;
        return;
    }

    const rows = chapters.map((chapter, index) => {
        const currentReaders = safeNumber(chapter.readers);

        const nextReaders = chapters[index + 1]
            ? safeNumber(chapters[index + 1].readers)
            : currentReaders;

        const drop = Math.max(0, currentReaders - nextReaders);

        return {
            title: chapter.title || "Chapter " + (index + 1),
            drop
        };
    });

    const maxDrop = Math.max(
        ...rows.map(item => item.drop),
        1
    );

    container.innerHTML = rows.map(item => `
        <div class="dropoff-row">

            <div class="dropoff-info">
                <strong>${escapeAnalytics(item.title)}</strong>
                <span>${item.drop} fewer readers in the next chapter</span>
            </div>

            <div class="dropoff-track">
                <div style="width:${item.drop / maxDrop * 100}%"></div>
            </div>

        </div>
    `).join("");
}

// =====================================
// EVENTS & INITIALIZATION
// =====================================

storySelect.addEventListener("change", function() {
    renderChapterInsights(this.value);
});

renderOverview();
renderReadingActivity();
renderStoryPerformance();
populateStorySelect();
renderChapterInsights("");
