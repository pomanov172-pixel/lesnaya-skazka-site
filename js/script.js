// ========== СЛАЙДЕР ==========
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlideIndex = 0;
    let slideInterval;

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

    function changeSlide(direction) {
        clearInterval(slideInterval);
        currentSlideIndex += direction;
        showSlide(currentSlideIndex);
        startAutoSlide();
    }

    function goToSlide(index) {
        clearInterval(slideInterval);
        currentSlideIndex = index;
        showSlide(currentSlideIndex);
        startAutoSlide();
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => {
            currentSlideIndex++;
            showSlide(currentSlideIndex);
        }, 5000);
    }

    // Делаем функции глобальными для HTML-вызовов (onclick)
    window.changeSlide = changeSlide;
    window.goToSlide = goToSlide;

    // Показываем первый слайд
    showSlide(0);
    startAutoSlide();

    // ========== ФОРМА ==========
    const form = document.getElementById('contact-form');
    const statusDiv = document.getElementById('form-status');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            statusDiv.textContent = '✅ Спасибо! Заявка отправлена.';
            statusDiv.style.color = 'green';
            form.reset();
            setTimeout(() => { statusDiv.textContent = ''; }, 5000);
        });
    }
});

// ========== ВЫБОР СМЕНЫ ==========
function selectShift(name, dates, price) {
    const shiftSelect = document.getElementById('shift-select');
    if (shiftSelect) {
        const value = `${name} (${dates}, ${price})`;
        // Ищем и выбираем нужный вариант
        for (let option of shiftSelect.options) {
            if (option.value.startsWith(name)) {
                shiftSelect.value = option.value;
                break;
            }
        }
        // Прокручиваем к форме
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        // Подсвечиваем выбор
        shiftSelect.style.borderColor = '#ffd700';
        shiftSelect.style.borderWidth = '3px';
        setTimeout(() => {
            shiftSelect.style.borderColor = '#ddd';
            shiftSelect.style.borderWidth = '2px';
        }, 2000);
    }
}

// ========== ФОРМА ОБРАТНОЙ СВЯЗИ ==========
const form = document.getElementById('contact-form');
const statusDiv = document.getElementById('form-status');

// ВСТАВЬ СЮДА ССЫЛКУ НА GOOGLE APPS SCRIPT
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx3tUUiAWO6LsNw5Kh_Eu-qP0WjvBFj1rUBH2pvsxGhMqjBl3T8MIRcEwcGUruUDliwmQ/exec';

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        statusDiv.textContent = 'Отправка...';
        statusDiv.style.color = '#1a3a2a';

        const formData = new FormData(form);
        const data = {
            name: formData.get('Name'),
            email: formData.get('Email'),
            phone: formData.get('Phone'),
            shift: formData.get('Shift'),
            childName: formData.get('ChildName'),
            childSchool: formData.get('ChildSchool'),
            message: formData.get('Message'),
            date: new Date().toLocaleString()
        };

        console.log('Заявка на путевку:', data);

        try {
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.result === 'success') {
                statusDiv.textContent = '✅ Спасибо! Ваша заявка на путевку принята. Администратор свяжется с вами!';
                statusDiv.style.color = 'green';
                form.reset();
            } else {
                throw new Error('Ошибка');
            }
        } catch (error) {
            statusDiv.textContent = '❌ Ошибка отправки. Попробуйте позже или позвоните нам.';
            statusDiv.style.color = 'red';
            console.error('Ошибка:', error);
        }

        setTimeout(() => {
            statusDiv.textContent = '';
        }, 7000);
    });
}
