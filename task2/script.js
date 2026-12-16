const startBtn = document.getElementById('startBtn');

startBtn.addEventListener('click', function () {
    const email = prompt('Enter your email to speak with an expert:');
    if (email) {
        alert('Thank you! Our team will contact ' + email + ' shortly.');
    }
});
