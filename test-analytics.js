
const stories = JSON.parse(
    localStorage.getItem("myverseStories") || "[]"
);

const story = stories.find(
    item => item.status === "published"
);

if (!story) {
    alert("Publish satu cerita terlebih dahulu!");
} else {
    const allStats = JSON.parse(
        localStorage.getItem("myverseStoryStats") || "{}"
    );

    allStats[story.id] = {
        views: 1250,
        likes: 840,
        comments: 126,
        completionRate: 68,

        dailyReads: [
            { date: "Mon", reads: 45 },
            { date: "Tue", reads: 68 },
            { date: "Wed", reads: 90 },
            { date: "Thu", reads: 75 },
            { date: "Fri", reads: 110 },
            { date: "Sat", reads: 130 },
            { date: "Sun", reads: 150 }
        ],

        chapters: [
            { title: "Chapter 1", readers: 300, likes: 85 },
            { title: "Chapter 2", readers: 250, likes: 120 },
            { title: "Chapter 3", readers: 180, likes: 48 }
        ]
    };

    localStorage.setItem(
        "myverseStoryStats",
        JSON.stringify(allStats)
    );

    alert("Data contoh berhasil dimasukkan!");
}
