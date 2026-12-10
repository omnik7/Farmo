const loginSection = document.getElementById("login-sec");
const signupSection = document.getElementById("signup-sec");
function showMore() {
    const section = document.getElementById("moreInfo");
    if (!section) return;
    section.hidden = !section.hidden;
}

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value.trim();
            alert(`Welcome back, ${email}!`);
            loginSection.setAttribute("aria-hidden", "true");
        });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fullName").value.trim();
            const role = document.getElementById("role").value;
            alert(`Account created for ${name} (${role})!`);
            loginSection.setAttribute("aria-hidden", "false");
            signupSection.setAttribute("aria-hidden", "true");
        });
    }
});
function showLogin() {
    if (loginSection) {
        loginSection.setAttribute("aria-hidden", "false");}   
    if (signupSection) {
        signupSection.setAttribute("aria-hidden", "true");
    }   
}
function showSignup() {
    if (signupSection) {
        signupSection.setAttribute("aria-hidden", "false");
    }   
    if (loginSection) {
        loginSection.setAttribute("aria-hidden", "true");
    }   
}   
function closeLogin() {
    if (loginSection) {
        loginSection.setAttribute("aria-hidden", "true");
    }
}
function closeSignup() {
    if (signupSection) {
        signupSection.setAttribute("aria-hidden", "true");
    }
}
