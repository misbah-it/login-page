const passForm = document.getElementById('passwordForm');
const errorDiv = document.getElementById('error');

passForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        errorDiv.textContent = "passwords do not match!";
        return;
    }

    const userData = JSON.parse(localStorage.getItem('userData'));
    userData.password = password;
    localStorage.setItem('userData', JSON.stringify(userData));

    window.location.href = 'success.html';
});
