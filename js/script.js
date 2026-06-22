// ========== СЛАЙДЕР ==========
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;

    slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentSlideIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlideIndex);
    });
}

// Объявляем функции ГЛОБАЛЬНО (чтобы работали onclick)
window.changeSlide = function (direction) {
    currentSlideIndex += direction;
    showSlide(currentSlideIndex);
};

window.currentSlide = function (index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
};

// Автоматическое переключение
setInterval(() => {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}, 5000);

// ========== ВЫБОР СМЕНЫ ==========
window.selectShift = function (name, dates, price) {
    const shiftSelect = document.getElementById('shift-select');
    if (shiftSelect) {
        for (let option of shiftSelect.options) {
            if (option.value.startsWith(name)) {
                shiftSelect.value = option.value;
                break;
            }
        }
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        shiftSelect.style.borderColor = '#ffd700';
        shiftSelect.style.borderWidth = '3px';
        setTimeout(() => {
            shiftSelect.style.borderColor = '#ddd';
            shiftSelect.style.borderWidth = '2px';
        }, 2000);
    }
};

// ========== ФОРМА ==========
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

// ВСТАВЬ СВОЮ ССЫЛКУ ОДИН РАЗ ЗДЕСЬ
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx-ym9HYeqA594t6-q4k_AB0UbZShPKlvgl3NbGkmQjqehRM_wsMe3Zrsv2TF3J8cxNmw/exec';

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        statusDiv.textContent = 'Отправка...';
        statusDiv.style.color = '#1a3a2a';

        const formData = new FormData(form);

        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.result === 'success') {
                statusDiv.textContent = '✅ Спасибо! Ваша заявка принята.';
                statusDiv.style.color = 'green';
                form.reset();
            } else {
                throw new Error('Ошибка');
            }
        } catch (error) {
            statusDiv.textContent = '❌ Ошибка. Попробуйте позже.';
            statusDiv.style.color = 'red';
            console.error(error);
        }

        setTimeout(() => {
            statusDiv.textContent = '';
        }, 5000);
    });
}