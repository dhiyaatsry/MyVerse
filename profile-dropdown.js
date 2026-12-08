
document.addEventListener("DOMContentLoaded", async () => {
    const client = window.supabaseClient;

    if (!client) {
        console.error("Supabase client belum tersedia.");
        return;
    }

    // Buat dropdown otomatis
    const dropdown = document.createElement("div");
    dropdown.className = "profile-dropdown";
    dropdown.id = "profileDropdown";
    document.body.appendChild(dropdown);

    // Ambil semua ikon profile dengan class account-button
    const profileButtons = document.querySelectorAll(".account-button");

    async function renderDropdown() {
        const { data: { session } } = await client.auth.getSession();

        if (session) {
            dropdown.innerHTML = `
                <p class="dropdown-welcome">Welcome Back ♡</p>
                <p class="dropdown-email">${escapeHTML(session.user.email)}</p>

                <a href="profile.html">My Profile</a>
                <a href="profile.html#settings">Account Settings</a>

                <div class="dropdown-divider"></div>

                <button type="button" class="dropdown-logout" id="dropdownLogout">
                    Log Out
                </button>
            `;
        } else {
            dropdown.innerHTML = `
                <p class="dropdown-welcome">Welcome to MYVERSE ♡</p>
                <p class="dropdown-email">Your story begins here.</p>

                <a href="login.html">Log In</a>
                <a href="register.html">Register</a>
            `;
        }
    }

    function escapeHTML(value) {
        const div = document.createElement("div");
        div.textContent = value || "";
        return div.innerHTML;
    }

    function closeDropdown() {
        dropdown.classList.remove("show");
    }

    function positionDropdown(button) {
        const rect = button.getBoundingClientRect();

        dropdown.style.top = `${rect.bottom + 10}px`;
        dropdown.style.left = `${Math.max(
            10,
            Math.min(rect.right - 260, window.innerWidth - 270)
        )}px`;
    }

    profileButtons.forEach(button => {
        button.addEventListener("click", async event => {
            event.preventDefault();
            event.stopPropagation();

            await renderDropdown();
            positionDropdown(button);
            dropdown.classList.toggle("show");
        });
    });

    // Klik di luar dropdown untuk menutup
    document.addEventListener("click", event => {
        if (
            !dropdown.contains(event.target) &&
            !event.target.closest(".account-button")
        ) {
            closeDropdown();
        }
    });

    // Logout
    dropdown.addEventListener("click", async event => {
        if (event.target.id === "dropdownLogout") {
            const button = event.target;
            button.disabled = true;
            button.textContent = "Logging out...";

            const { error } = await client.auth.signOut();

            if (error) {
                alert("Logout failed: " + error.message);
                button.disabled = false;
                button.textContent = "Log Out";
                return;
            }

            window.location.href = "index.html";
        }
    });

    // Update dropdown kalau status login berubah
    client.auth.onAuthStateChange(() => {
        renderDropdown();
    });

    window.addEventListener("resize", closeDropdown);
    window.addEventListener("scroll", closeDropdown, true);
});
