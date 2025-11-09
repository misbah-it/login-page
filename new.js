const form = document.getElementById('userForm');
const dobInput = document.getElementById('dob');
const ageInput = document.getElementById('age');

dobInput.addEventListener('change', () => {
    const dob = new Date(dobInput.value);
    const diff = Date.now() - dob.getTime();
    const age = new Date(diff).getUTCFullYear() - 1970;
    ageInput.value = age;
});

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const userData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        username: document.getElementById('username').value,
        dob: document.getElementById('dob').value,
        age: ageInput.value,
        gender: document.getElementById('gender').value,
        interest: document.getElementById('interest').value
    };

    localStorage.setItem('userData', JSON.stringify(userData));
    window.location.href = 'password.html';
});
