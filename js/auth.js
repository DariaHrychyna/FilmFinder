document.addEventListener('DOMContentLoaded', () => {
    // 1. Перемикання видимості пароля (eye-open.png <-> eye-closed.png)
    document.querySelectorAll('.eye-toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const inputId = btn.dataset.target;
            const input = document.getElementById(inputId);
            const img = btn.querySelector('img');
            if (!input) return;

            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';

            if (img) {
                const openSrc = btn.dataset.openSrc || 'img/eye-open.png';
                const closedSrc = btn.dataset.closedSrc || 'img/eye-closed.png';
                img.src = isPassword ? closedSrc : openSrc;
            }
        });
    });

    // 2. Перемикання картинок соцмереж (google / apple / fb) при наведенні та кліку
    document.querySelectorAll('.social-img-btn').forEach(btn => {
        const img = btn.querySelector('img');
        if (!img) return;

        const defaultSrc = btn.dataset.defaultSrc;
        const activeSrc = btn.dataset.activeSrc;

        btn.addEventListener('mouseenter', () => {
            if (activeSrc) img.src = activeSrc;
        });

        btn.addEventListener('mouseleave', () => {
            if (!btn.classList.contains('is-selected') && defaultSrc) {
                img.src = defaultSrc;
            }
        });

        btn.addEventListener('click', () => {
            document.querySelectorAll('.social-img-btn').forEach(other => {
                other.classList.remove('is-selected');
                other.classList.remove('chosen-button');
                const otherImg = other.querySelector('img');
                if (otherImg && other.dataset.defaultSrc) {
                    otherImg.src = other.dataset.defaultSrc;
                }
            });

            btn.classList.add('is-selected');
            btn.classList.add('chosen-button');
            if (activeSrc) img.src = activeSrc;
        });
    });

    // 3. Валідація формату пошти
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function validateEmailField(inputId, errorId) {
        const input = document.getElementById(inputId);
        const errorEl = document.getElementById(errorId);
        if (!input || !errorEl) return true;

        const wrap = input.closest('.auth-input-wrap');
        const value = input.value.trim();

        // Якщо поле порожнє — не лякаємо червоним одразу до введення або спроби переходу
        if (value === '') {
            errorEl.classList.remove('visible');
            if (wrap) wrap.classList.remove('invalid');
            return false;
        }

        const isValid = emailRegex.test(value);
        errorEl.classList.toggle('visible', !isValid);
        if (wrap) {
            wrap.classList.toggle('invalid', !isValid);
        }
        return isValid;
    }

    const emailPairs = [
        { inputId: 'loginEmail', errorId: 'loginEmailError', btnId: 'loginSubmitBtn' },
        { inputId: 'registerEmail', errorId: 'registerEmailError', btnId: 'registerSubmitBtn' }
    ];

    emailPairs.forEach(({ inputId, errorId, btnId }) => {
        const input = document.getElementById(inputId);
        const submitBtn = document.getElementById(btnId);

        if (input) {
            input.addEventListener('input', () => validateEmailField(inputId, errorId));
            input.addEventListener('blur', () => {
                const val = input.value.trim();
                const errorEl = document.getElementById(errorId);
                const wrap = input.closest('.auth-input-wrap');
                if (val !== '' && !emailRegex.test(val)) {
                    if (errorEl) errorEl.classList.add('visible');
                    if (wrap) wrap.classList.add('invalid');
                }
            });
        }

        if (submitBtn && input) {
            submitBtn.addEventListener('click', (e) => {
                const val = input.value.trim();
                // Якщо користувач щось ввів, але формат неправильний — зупиняємо перехід і показуємо помилку
                if (val !== '' && !emailRegex.test(val)) {
                    e.preventDefault();
                    validateEmailField(inputId, errorId);
                    input.focus();
                }
            });
        }
    });
});