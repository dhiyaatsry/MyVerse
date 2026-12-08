
const supabaseClient = window.supabaseClient;

const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");
const registerButton = document.getElementById("registerButton");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const displayName = document.getElementById("registerName").value.trim();
    const username = document.getElementById("registerUsername").value.trim().toLowerCase();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;

    registerMessage.textContent = "";
    registerButton.disabled = true;
    registerButton.textContent = "Creating Account...";

    try {
        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    display_name: displayName,
                    username: username
                }
            }
        });

        if (error) throw error;

        registerMessage.style.color = "green";

        if (data.session) {
            registerMessage.textContent = "Account created successfully! Redirecting...";
            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);
        } else {
            registerMessage.textContent =
                "Account created! Please check your email to verify your account before logging in.";
        }

    } catch (error) {
        registerMessage.style.color = "#b83232";

        if (error.message.includes("already registered")) {
            registerMessage.textContent = "This email is already registered.";
        } else {
            registerMessage.textContent = error.message;
        }

    } finally {
        registerButton.disabled = false;
        registerButton.textContent = "Create Account";
    }
});
