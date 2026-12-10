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
            window.location.href = "index.html";
        });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("fullName").value.trim();
            const role = document.getElementById("role").value;
            alert(`Account created for ${name} (${role})!`);
            window.location.href = "login.html";
        });
    }
});