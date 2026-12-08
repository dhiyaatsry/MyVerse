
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
