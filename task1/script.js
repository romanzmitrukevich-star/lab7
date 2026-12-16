// 1. Раскрытие подробного описания услуги по кнопке "read..."
const readButtons = document.querySelectorAll('.btn-read');

readButtons.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
        event.preventDefault();
        const moreText = btn.previousElementSibling;

        if (moreText.style.display === 'block') {
            moreText.style.display = 'none';
            btn.textContent = 'read...';
        } else {
            moreText.style.display = 'block';
            btn.textContent = 'скрыть';
        }
    });
});

// 2. Поиск по услугам в шапке
const searchForm = document.querySelector('.search-form');
const searchInput = searchForm.querySelector('input');
const cards = document.querySelectorAll('.post-card');

searchForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const query = searchInput.value.toLowerCase().trim();

    cards.forEach(function (card) {
        if (card.textContent.toLowerCase().includes(query)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
});

// 3. Онлайн-запись через форму mail
const mailForm = document.querySelector('.mail-form');

mailForm.addEventListener('submit', function (event) {
    event.preventDefault();
    alert('Заявка принята! Администратор барбершопа свяжется с вами по почте.');
    mailForm.reset();
});
