// 1. Form aur Inputs ko target karna
const form = document.querySelector('.login form');
const inputs = document.querySelectorAll('.form-input');

// 2. Jab user form submit kare (Login button dabaye)
form.addEventListener('submit', function(event) {
    // Is se page automatic refresh nahi hoga
    event.preventDefault(); 

    // Dono inputs ki values nikalna
    const usernameOrEmail = inputs[0].value.trim();
    const password = inputs[1].value.trim();

    // 3. Check karna ke fields khali to nahi hain
    if (usernameOrEmail === "" || password === "") {
        alert("Plz enter the Username And password 🤨");
    } else {
        // Agar dono fields bhari hui hain
        alert(`Welcome back, ${usernameOrEmail}! Login Successful. 🔥`);
        
        // Form ko khali karne ke liye
        form.reset();
    }
});