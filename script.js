const loginSection = document.getElementById("login-sec");
const signupSection = document.getElementById("signup-sec");
const api_base = window.location.port === "5500" ? "http://127.0.0.1:8000" : "";
function showMore() {
    const section = document.getElementById("moreInfo");
    if (!section) return;
    section.hidden = !section.hidden;
}
function updateNavbarAuth() {
    const navButtons = document.querySelector(".nav-buttons");
    if (!navButtons) return;

    const savedUser = localStorage.getItem("krishiUser");
    if (savedUser) {
        const user = JSON.parse(savedUser);
        navButtons.innerHTML = `
            <span style="font-weight: bold; color: #218838; margin-right: 10px;">
                👤 ${user.full_name} (${user.role})
            </span>
            <button onclick="logout()" class="login">Logout</button>
        `;
    } else {
        navButtons.innerHTML = `
            <button onclick="showLogin()" class="login">Login</button>
            <button onclick="showSignup()" class="signup">Sign Up</button>
        `;
    }
}

function logout() {
    localStorage.removeItem("krishiUser");
    updateNavbarAuth();
}

document.addEventListener("DOMContentLoaded", () => {
    updateNavbarAuth();
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async(e) => {
            e.preventDefault();
            const payload={
                email:document.getElementById("loginEmail").value.trim(),
                password:document.getElementById("loginPassword").value
            };
            try{
                const response = await fetch(`${api_base}/users/Login`,{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify(payload)
                });
                const data= await response.json();
                if (!response.ok){
                    alert(data.detail||"Login Failed");
                    return;
                }
                localStorage.setItem("krishiUser",JSON.stringify(data)  );
                updateNavbarAuth();
                loginForm.reset();
                alert(`Welcome back, ${data.full_name}!`)
                closeLogin();


            }
            catch(err){
                alert("Network Error .Please Try Again")
            }
            
        });
    }

    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", async(e) => {
            e.preventDefault();
            const payload = {
                full_name: document.getElementById("fullName").value.trim(),
                email: document.getElementById("email").value.trim(),
                mobile:document.getElementById("mobile").value.trim(),
                password:document.getElementById("password").value,
                role:document.getElementById("role").value
            };
            try {
                const response=await fetch(`${api_base}/users/Signup`,{
                    method:"POST",
                    headers:{"Content-Type":"application/json"},
                    body:JSON.stringify(payload)
                });
                const data=await response.json();
                if (!response.ok){
                    alert(data.detail||"Registeration failed");
                    return;
                }
                signupForm.reset();
                alert(data.message||"Account Created!Please Login.")
                showLogin();
            

            } catch(err){
                alert("Network Error .Please Try Again")
            }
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
