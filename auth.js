
const supabaseClient = window.supabaseClient;

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const loginButton = document.getElementById("loginButton");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    loginMessage.textContent = "";
    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            throw error;
        }

        loginMessage.style.color = "green";
        loginMessage.textContent = "Login successful! Redirecting...";

        window.location.href = "index.html";

    } catch (error) {
        loginMessage.style.color = "#b83232";

        if (error.message.includes("Invalid login credentials")) {
            loginMessage.textContent = "Incorrect email or password.";
        } else if (error.message.includes("Email not confirmed")) {
            loginMessage.textContent = "Please verify your email first.";
        } else {
            loginMessage.textContent = error.message;
        }

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Log In";
    }
});
