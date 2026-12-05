document.addEventListener('DOMContentLoaded', () => {
    const movieTitle = 'Зоряні війни: Епізод I - Прихована загроза';

    // Toast-сповіщення
    function showToast(message) {
        let toast = document.querySelector('.ff-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.className = 'ff-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    // 1. Трейлер: start.png <-> pausa.png
    const trailerPlayBtn = document.getElementById('trailerPlayBtn');
    const trailerPlayIcon = document.getElementById('trailerPlayIcon');
    let isPlaying = false;

    trailerPlayBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        trailerPlayIcon.src = isPlaying ? 'img/pausa.png' : 'img/start.png';
        trailerPlayIcon.alt = isPlaying ? 'Пауза' : 'Відтворити';
    });

    // 2. Спадний список "Інші трейлери та тизери"
    const trailersDropdown = document.getElementById('trailersDropdown');
    const trailersDropdownBtn = document.getElementById('trailersDropdownBtn');
    const trailerOptions = document.querySelectorAll('.trailer-option');

    trailersDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        trailersDropdown.classList.toggle('open');
    });

    trailerOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            trailerOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            trailersDropdown.classList.remove('open');
            isPlaying = false;
            trailerPlayIcon.src = 'img/start.png';
            showToast(`Обрано: ${opt.dataset.trailer}`);
        });
    });

    // 3. Попап "Мій рейтинг" + зірочки + кнопка "Проголосувати" (.chosen-button)
    const myRatingTrigger = document.getElementById('myRatingTrigger');
    const ratingPopup = document.getElementById('ratingPopup');
    const starBtns = document.querySelectorAll('.vote-star-btn');
    const voteSubmitBtn = document.getElementById('voteSubmitBtn');
    const myRatingText = document.getElementById('myRatingText');
    let selectedStars = 0;

    function renderStars(count) {
        starBtns.forEach(btn => {
            const val = Number(btn.dataset.star);
            btn.classList.toggle('filled', val <= count);
        });
    }

    myRatingTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        ratingPopup.classList.toggle('open');
    });

    ratingPopup.addEventListener('click', (e) => e.stopPropagation());

    starBtns.forEach(btn => {
        btn.addEventListener('mouseenter', () => renderStars(Number(btn.dataset.star)));
        btn.addEventListener('mouseleave', () => renderStars(selectedStars));
        btn.addEventListener('click', () => {
            selectedStars = Number(btn.dataset.star);
            renderStars(selectedStars);
        });
    });

    voteSubmitBtn.addEventListener('click', () => {
        if (selectedStars === 0) {
            showToast('Оберіть кількість зірочок перед голосуванням');
            return;
        }
        voteSubmitBtn.classList.add('chosen-button');
        myRatingText.textContent = `${selectedStars}/5`;
        showToast(`Ви оцінили фільм «${movieTitle}» на ${selectedStars} з 5!`);
        setTimeout(() => {
            ratingPopup.classList.remove('open');
        }, 450);
    });

    // 4. Спадний список "Додати до списку" + створення нового списку + сповіщення
    const movieListDropdown = document.getElementById('movieListDropdown');
    const movieListBtn = document.getElementById('movieListBtn');
    const movieListItems = document.getElementById('movieListItems');
    const movieListCreateBtn = document.getElementById('movieListCreateBtn');
    const movieListNewForm = document.getElementById('movieListNewForm');
    const movieListNewInput = document.getElementById('movieListNewInput');

    movieListBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        movieListDropdown.classList.toggle('open');
    });

    movieListDropdown.addEventListener('click', (e) => e.stopPropagation());

    function bindListOption(btn) {
        btn.addEventListener('click', () => {
            const listName = btn.dataset.list;
            movieListDropdown.classList.remove('open');
            showToast(`Фільм «${movieTitle}» додано до списку «${listName}»`);
        });
    }

    document.querySelectorAll('.movie-list-option').forEach(bindListOption);

    movieListCreateBtn.addEventListener('click', () => {
        movieListNewForm.classList.toggle('open');
        if (movieListNewForm.classList.contains('open')) {
            movieListNewInput.focus();
        }
    });

    movieListNewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = movieListNewInput.value.trim();
        if (!name) return;
        const newOpt = document.createElement('button');
        newOpt.type = 'button';
        newOpt.className = 'movie-list-option';
        newOpt.dataset.list = name;
        newOpt.textContent = name;
        bindListOption(newOpt);
        movieListItems.appendChild(newOpt);
        movieListNewInput.value = '';
        movieListNewForm.classList.remove('open');
        movieListDropdown.classList.remove('open');
        showToast(`Створено список «${name}» та додано фільм!`);
    });

    // 5. Кнопка "Позначити як переглянуте" -> "Переглянуто" (.chosen-button)
    const watchedBtn = document.getElementById('watchedBtn');
    const watchedBtnText = document.getElementById('watchedBtnText');
    let isWatched = false;

    watchedBtn.addEventListener('click', () => {
        isWatched = !isWatched;
        watchedBtn.classList.toggle('chosen-button', isWatched);
        watchedBtnText.textContent = isWatched ? 'Переглянуто' : 'Позначити як переглянуте';
        showToast(isWatched ? 'Позначено як переглянуте' : 'Позначку перегляду знято');
    });

    // Закриття відкритих меню при кліку поза ними
    document.addEventListener('click', () => {
        trailersDropdown.classList.remove('open');
        movieListDropdown.classList.remove('open');
        ratingPopup.classList.remove('open');
    });

// 6. Карусель "СХОЖІ ФІЛЬМИ ТА ФРАНШИЗИ" (постери 188x282 + спільні серця/закладки з script.js)
    const similarMovies = [
        { id: 'sim-sw-4', title: 'Star Wars: A New Hope', duration: '2 год 1 хв', img: 'img/sw-4.webp' },
        { id: 'sim-sw-7', title: 'Star Wars: The Force Awakens', duration: '2 год 16 хв', img: 'img/sw-7.webp' },
        { id: 'sim-sw-8', title: 'Star Wars: The Last Jedi', duration: '2 год 32 хв', img: 'img/sw-8.webp' },
        { id: 'sim-sw-9', title: 'Star Wars: The Rise of Skywalker', duration: '2 год 22 хв', img: 'img/sw-9.webp' },
        { id: 'sim-solo', title: 'Solo: A Star Wars Story', duration: '2 год 15 хв', img: 'img/solo.webp' },
        { id: 'sim-sw-3', title: 'Star Wars: Episode III', duration: '2 год 20 хв', img: 'img/sw-3.webp' },
        { id: 'sim-rogue-1', title: 'Rogue One', duration: '2 год 13 хв', img: 'img/rogue-one.webp' },
        { id: 'sim-sw-2', title: 'Star Wars: Episode II', duration: '2 год 22 хв', img: 'img/sw-2.webp' }
    ];

    window.FF_EXTRA_TITLES = window.FF_EXTRA_TITLES || {};
    similarMovies.forEach(m => {
        window.FF_EXTRA_TITLES[m.id] = m.title;
    });

    const track = document.getElementById('similarPostersTrack');
    if (track) {
        track.innerHTML = similarMovies.map(m => `
            <div class="poster-card" data-id="${m.id}">
                ${typeof createActionButtons === 'function' ? createActionButtons(m.id, m.title) : ''}
                <div class="poster-card-media">
                    <img src="${m.img}" alt="${m.title}">
                    <span class="poster-duration">${m.duration}</span>
                </div>
            </div>
        `).join('');
    }

    // 7. Секція коментарів + перехід до конкретного коментаря
    const commentsListEl = document.getElementById('movieCommentsList');
    const commentFormEl = document.getElementById('movieCommentForm');
    const commentInputEl = document.getElementById('movieCommentInput');

    const defaultMovieComments = [
        {
            id: 'cmt-1',
            author: 'КВІТОСЛАВА',
            timeAgo: '1 хв тому',
            text: 'Коментар Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
        }
    ];

    let movieComments = JSON.parse(localStorage.getItem('ff_movie_comments_cat-3'));
    if (!Array.isArray(movieComments)) {
        movieComments = [...defaultMovieComments];
        localStorage.setItem('ff_movie_comments_cat-3', JSON.stringify(movieComments));
    }

    function renderMovieComments() {
        if (!commentsListEl) return;
        commentsListEl.innerHTML = movieComments.map(cmt => `
            <article class="movie-comment-item" id="comment-${cmt.id}" data-comment-id="${cmt.id}">
                <div class="movie-comment-header">
                    <span class="movie-comment-author">${cmt.author}</span>
                    <span class="movie-comment-time">${cmt.timeAgo}</span>
                </div>
                <p class="movie-comment-text">${cmt.text}</p>
            </article>
        `).join('');
    }

    function scrollToTargetComment() {
        const params = new URLSearchParams(window.location.search);
        const queryCommentId = params.get('commentId');
        const hash = window.location.hash || '';
        const targetDomId = queryCommentId
            ? `comment-${queryCommentId}`
            : (hash.startsWith('#comment-') ? hash.slice(1) : '');

        if (!targetDomId) return;

        const targetEl = document.getElementById(targetDomId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetEl.classList.add('is-highlighted');
            setTimeout(() => {
                targetEl.classList.remove('is-highlighted');
            }, 2500);
        }
    }

    renderMovieComments();
    requestAnimationFrame(() => {
        scrollToTargetComment();
    });

    if (commentFormEl && commentInputEl) {
        commentFormEl.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = commentInputEl.value.trim();
            if (!text) return;

            const newComment = {
                id: `cmt-${Date.now()}`,
                author: 'КВІТОСЛАВА',
                timeAgo: 'щойно',
                text
            };
            movieComments.unshift(newComment);
            localStorage.setItem('ff_movie_comments_cat-3', JSON.stringify(movieComments));
            commentInputEl.value = '';
            renderMovieComments();
            showToast('Коментар додано');
        });
    }

    document.getElementById('similarPrevBtn').addEventListener('click', () => {
        track.scrollBy({ left: -424, behavior: 'smooth' });
    });

    document.getElementById('similarNextBtn').addEventListener('click', () => {
        track.scrollBy({ left: 424, behavior: 'smooth' });
    });
});