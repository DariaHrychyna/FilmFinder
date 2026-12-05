const PROFILE_DATA = {
    username: 'КВІТОСЛАВА',
    memberSince: '23.10.2026',
    avatar: 'img/avatarka-profilu.jpeg',
    sections: [
        { key: 'overview', label: 'Мій профіль', href: 'profile.html' },
        { key: 'collections', label: 'Мої добірки', href: 'profile-collections.html' },
        { key: 'ratings', label: 'Оцінки та вподобання', href: 'profile-ratings.html' },
        { key: 'comments', label: 'Мої коментарі', href: 'profile-comments.html' },
        { key: 'recommendations', label: 'Налаштування рекомендацій', href: 'profile-recommendations.html' },
        { key: 'settings', label: 'Налаштування акаунту', href: 'profile-settings.html' }
    ],
    lastWatched: [
        { id: 'lw-1', title: 'Return of the Jedi', duration: '2 год 11 хв', img: 'img/sw-6.webp', gradient: 'linear-gradient(180deg, #1b2838, #3d5673)' },
        { id: 'lw-2', title: 'Rogue One', duration: '2 год 13 хв', img: 'img/rogue-one.webp', gradient: 'linear-gradient(180deg, #253647, #3f5c78)' },
        { id: 'lw-3', title: 'Revenge of the Sith', duration: '2 год 20 хв', img: 'img/sw-3.webp', gradient: 'linear-gradient(180deg, #292b47, #464978)' },
        { id: 'lw-4', title: 'The Force Awakens', duration: '2 год 16 хв', img: 'img/sw-7.webp', gradient: 'linear-gradient(180deg, #162442, #2b457d)' },
        { id: 'lw-5', title: 'Solo', duration: '2 год 15 хв', img: 'img/solo.webp', gradient: 'linear-gradient(180deg, #4d2f43, #7a4b6b)' },
        { id: 'lw-6', title: 'The Rise of Skywalker', duration: '2 год 22 хв', img: 'img/sw-9.webp', gradient: 'linear-gradient(180deg, #14335c, #255ba1)' }
    ],
    collections: [
        {
            key: 'want-to-watch',
            title: 'Хочу подивитися',
            movies: [
                { id: 'col-1', title: 'Spider-Man', duration: '2 год 28 хв', addedDate: 'Додано 24.10.2026', img: 'img/spiderman.webp', gradient: 'linear-gradient(180deg, #1d3557, #457b9d)' },
                { id: 'col-2', title: 'The Lord of the Rings', duration: '2 год 59 хв', addedDate: 'Додано 24.10.2026', img: 'img/lor-1.webp', gradient: 'linear-gradient(180deg, #2b2d42, #8d99ae)' },
                { id: 'col-3', title: 'Beauty and the Beast', duration: '1 год 52 хв', addedDate: 'Додано 24.10.2026', img: 'img/beaty-and-beast.webp', gradient: 'linear-gradient(180deg, #3a2d4f, #7b5e9c)' }
            ]
        },
        {
            key: 'watched',
            title: 'Переглянуто',
            movies: [
                { id: 'col-4', title: 'Star Wars: Episode I', duration: '2 год 16 хв', addedDate: 'Додано 24.10.2026', img: 'img/sw-1.webp', gradient: 'linear-gradient(180deg, #1b2838, #4b6584)' }
            ]
        },
        {
            key: 'family',
            title: 'Для сімейного перегляду',
            movies: [
                { id: 'col-5', title: 'Harry Potter', duration: '2 год 32 хв', addedDate: 'Додано 24.10.2026', img: 'img/garry-pot-1.webp', gradient: 'linear-gradient(180deg, #1e272e, #485460)' }
            ]
        },
        {
            key: 'another-one',
            title: 'Моя ще одна добірка',
            movies: [
                { id: 'col-1', title: 'Spider-Man', duration: '2 год 28 хв', addedDate: 'Додано 24.10.2026', img: 'img/spiderman.webp', gradient: 'linear-gradient(180deg, #1d3557, #457b9d)' }
            ]
        }
    ],
    ratings: {
        rated: [
            { id: 'rat-1', title: 'Spider-Man', duration: '2 год 28 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/spiderman.webp', gradient: 'linear-gradient(180deg, #1d3557, #457b9d)' },
            { id: 'rat-2', title: 'The Lord of the Rings', duration: '2 год 59 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/lor-1.webp', gradient: 'linear-gradient(180deg, #2b2d42, #8d99ae)' },
            { id: 'rat-3', title: 'Beauty and the Beast', duration: '1 год 52 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/beaty-and-beast.webp', gradient: 'linear-gradient(180deg, #3a2d4f, #7b5e9c)' }
        ],
        favorites: [
            { id: 'rat-1', title: 'Spider-Man', duration: '2 год 28 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/spiderman.webp', gradient: 'linear-gradient(180deg, #1d3557, #457b9d)' },
            { id: 'rat-2', title: 'The Lord of the Rings', duration: '2 год 59 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/lor-1.webp', gradient: 'linear-gradient(180deg, #2b2d42, #8d99ae)' },
            { id: 'rat-3', title: 'Beauty and the Beast', duration: '1 год 52 хв', score: '3/5', dateText: 'Оцінено 24.10.2026', img: 'img/beaty-and-beast.webp', gradient: 'linear-gradient(180deg, #3a2d4f, #7b5e9c)' }
        ]
    },
    comments: [
        {
            id: 'cmt-1',
            movieTitle: 'Зоряні війни: Епізод I - Прихована загроза',
            movieUrl: 'movie.html?id=cat-3&commentId=cmt-1#comment-cmt-1',
            timeAgo: '1 хв тому',
            text: 'Коментар Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
            likes: 2,
            dislikes: 0,
            replies: 0
        }
    ],
    recommendations: {
        favoriteGenres: ['Бойовик', 'Пригоди'],
        availableGenres: ['Кримінал', 'Документальний', 'Фантастика', 'Драма', 'Комедія'],
        surveyScale: [
            { stars: 1, label: 'Зовсім не моє / Не подобається' },
            { stars: 2, label: 'Так собі' },
            { stars: 3, label: 'Нормально / Нейтрально' },
            { stars: 4, label: 'Цікаво / Сподобалося' },
            { stars: 5, label: 'Обожнюю це!' }
        ],
        surveyMovies: [
            {
                id: 'survey-cw-1',
                title: 'Star Wars: The Clone Wars',
                duration: '1 год 28 хв',
                img: 'img/sw-clone-wars.webp',
                gradient: 'linear-gradient(180deg, #1b2845, #3a506b)'
            },
            {
                id: 'survey-sw-4',
                title: 'Star Wars: A New Hope',
                duration: '2 год 1 хв',
                img: 'img/sw-4.webp',
                gradient: 'linear-gradient(180deg, #171930, #323663)'
            },
            {
                id: 'survey-lor-1',
                title: 'The Lord of the Rings',
                duration: '2 год 59 хв',
                img: 'img/lor-1.webp',
                gradient: 'linear-gradient(180deg, #1e2d1f, #3b573c)'
            }
        ]
    }
};

function renderProfileSidebar(activeKey = 'overview') {
    const sidebar = document.getElementById('profileSidebar');
    if (!sidebar) return;

    sidebar.innerHTML = `
        <div class="profile-avatar-wrap">
            <img src="${PROFILE_DATA.avatar}" alt="${PROFILE_DATA.username}">
        </div>
        <div class="profile-username-box">${PROFILE_DATA.username}</div>
        <div class="profile-since-box">На сайті з ${PROFILE_DATA.memberSince}</div>
        <hr class="profile-sidebar-divider">
        <nav class="profile-nav-list" aria-label="Розділи профілю">
            ${PROFILE_DATA.sections.map(sec => {
                const isActive = sec.key === activeKey ? 'active' : '';
                return `<a href="${sec.href}" class="profile-nav-btn ${isActive}">${sec.label}</a>`;
            }).join('')}
        </nav>
    `;
}

function renderLastWatchedGrid() {
    const grid = document.getElementById('lastWatchedGrid');
    if (!grid) return;

    const hasHelpers = typeof createActionButtons === 'function' && typeof renderCardMedia === 'function';

    grid.innerHTML = PROFILE_DATA.lastWatched.map(movie => `
        <div class="poster-card" data-id="${movie.id}">
            ${hasHelpers ? createActionButtons(movie.id, movie.title) : ''}
            <div class="poster-card-media" style="background: ${movie.gradient || '#2b3a55'};">
                ${hasHelpers ? renderCardMedia(movie, false) : `<img src="${movie.img}" alt="${movie.title}">`}
                <span class="poster-duration">${movie.duration}</span>
            </div>
        </div>
    `).join('');
}

function getEditPencilSvg(isActive) {
    const strokeColor = isActive ? '#FFFFFF' : '#292331';
    return `
        <svg viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
    `;
}

function renderCollectionsPage() {
    const tabsBar = document.getElementById('collectionTabsBar');
    const grid = document.getElementById('collectionMoviesGrid');
    if (!tabsBar || !grid || !Array.isArray(PROFILE_DATA.collections)) return;

    const urlParams = new URLSearchParams(window.location.search);
    const initialTabKey = urlParams.get('tab') || PROFILE_DATA.collections[0].key;
    let activeTabKey = PROFILE_DATA.collections.some(t => t.key === initialTabKey)
        ? initialTabKey
        : PROFILE_DATA.collections[0].key;

    const hasHelpers = typeof createActionButtons === 'function' && typeof renderCardMedia === 'function';

    function draw() {
        tabsBar.innerHTML = PROFILE_DATA.collections.map(tab => {
            const isActive = tab.key === activeTabKey;
            return `
                <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive}"
                    data-tab-key="${tab.key}"
                    class="collection-tab-btn ${isActive ? 'is-active' : ''}"
                >
                    <span>${tab.title}</span>
                    <span class="collection-tab-edit" title="Редагувати назву добірки">${getEditPencilSvg(isActive)}</span>
                </button>
            `;
        }).join('');

        const currentTab = PROFILE_DATA.collections.find(t => t.key === activeTabKey) || PROFILE_DATA.collections[0];

        grid.innerHTML = currentTab.movies.map(movie => `
            <div class="poster-card" data-id="${movie.id}">
                ${hasHelpers ? createActionButtons(movie.id, movie.title) : ''}
                <div class="poster-card-media" style="background: ${movie.gradient || '#2b3a55'};">
                    ${hasHelpers ? renderCardMedia(movie, false) : `<img src="${movie.img}" alt="${movie.title}">`}
                    <span class="poster-duration">${movie.duration}</span>
                </div>
                <div class="collection-added-date">${movie.addedDate}</div>
            </div>
        `).join('');

        tabsBar.querySelectorAll('.collection-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTabKey = btn.dataset.tabKey;
                draw();
            });
        });
    }

    draw();
}

function getRatingStarSvg(isActive) {
    const fill = isActive ? '#FFCD29' : 'none';
    const stroke = '#292331';
    return `
        <svg viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
            <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"></polygon>
        </svg>
    `;
}

function getFavoriteHeartSvg(isActive) {
    const fill = isActive ? '#DA0000' : 'none';
    const stroke = '#292331';
    return `
        <svg viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
    `;
}

function renderRatingsPage() {
    const tabsBar = document.getElementById('ratingsTabsBar');
    const grid = document.getElementById('ratingsMoviesGrid');
    if (!tabsBar || !grid || !PROFILE_DATA.ratings) return;

    const urlParams = new URLSearchParams(window.location.search);
    let activeTab = urlParams.get('tab') === 'favorites' ? 'favorites' : 'rated';

    const hasHelpers = typeof createActionButtons === 'function' && typeof renderCardMedia === 'function';

    const tabs = [
        { key: 'rated', label: 'Оцінені фільми', renderIcon: (active) => getRatingStarSvg(active) },
        { key: 'favorites', label: 'Вподобані фільми', renderIcon: (active) => getFavoriteHeartSvg(active) }
    ];

    function draw() {
        tabsBar.innerHTML = tabs.map(tab => {
            const isActive = tab.key === activeTab;
            return `
                <button
                    type="button"
                    role="tab"
                    aria-selected="${isActive}"
                    data-tab="${tab.key}"
                    class="ratings-tab-btn ${isActive ? 'is-active' : ''}"
                >
                    <span>${tab.label}</span>
                    <span class="ratings-tab-icon">${tab.renderIcon(isActive)}</span>
                </button>
            `;
        }).join('');

        const isFavorites = activeTab === 'favorites';
        const movies = isFavorites ? PROFILE_DATA.ratings.favorites : PROFILE_DATA.ratings.rated;

        grid.classList.toggle('is-favorites-view', isFavorites);

        grid.innerHTML = movies.map(movie => `
            <div class="poster-card" data-id="${movie.id}">
                ${hasHelpers ? createActionButtons(movie.id, movie.title) : ''}
                <span class="poster-duration">${movie.duration}</span>
                <div class="poster-card-media" style="background: ${movie.gradient || '#2b3a55'};">
                    ${hasHelpers ? renderCardMedia(movie, false) : `<img src="${movie.img}" alt="${movie.title}">`}
                </div>
                <div class="rating-score-badge ${isFavorites ? 'is-hidden' : ''}">${movie.score}</div>
                <div class="rating-date-label">${movie.dateText}</div>
            </div>
        `).join('');

        tabsBar.querySelectorAll('.ratings-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTab = btn.dataset.tab;
                draw();
            });
        });
    }

    draw();
}

function getThumbUpSvg() {
    return `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(20, 174, 92, 0.2)" stroke="#14AE5C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
        </svg>
    `;
}

function getThumbDownSvg() {
    return `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(242, 72, 34, 0.2)" stroke="#F24822" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path>
        </svg>
    `;
}

function getCommentEditPencilSvg() {
    return `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#292331" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
    `;
}

function getCommentTrashSvg() {
    return `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#292331" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
        </svg>
    `;
}

function getGotoArrowSvg() {
    return `
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
    `;
}

function formatRepliesLabel(count) {
    if (count === 1) return '1 відповідь';
    if (count >= 2 && count <= 4) return `${count} відповіді`;
    return `${count} відповідей`;
}

function renderCommentsPage() {
    const listEl = document.getElementById('commentsList');
    const totalEl = document.getElementById('commentsTotalCount');
    if (!listEl || !Array.isArray(PROFILE_DATA.comments)) return;

    let editingId = null;

    function draw() {
        const comments = PROFILE_DATA.comments;
        if (totalEl) {
            totalEl.textContent = String(comments.length);
        }

        if (!comments.length) {
            listEl.innerHTML = `<div class="comments-empty-state">У вас поки що немає коментарів.</div>`;
            return;
        }

        listEl.innerHTML = comments.map(cmt => {
            const isEditing = editingId === cmt.id;
            return `
                <article class="comment-card" data-comment-id="${cmt.id}">
                    <div class="comment-card-main">
                        <div class="comment-card-meta">
                            <h2 class="comment-movie-title">${cmt.movieTitle}</h2>
                            <span class="comment-time-divider" aria-hidden="true"></span>
                            <span class="comment-time-ago">${cmt.timeAgo}</span>
                        </div>
                        ${isEditing
                            ? `<textarea class="comment-edit-textarea" data-edit-input="${cmt.id}">${cmt.text}</textarea>`
                            : `<p class="comment-body-text">${cmt.text}</p>`
                        }
                    </div>

                    <div class="comment-card-side">
                        <button type="button" class="comment-goto-btn" data-goto="${cmt.movieUrl || 'movie.html'}">
                            <span>Перейти до коментаря</span>
                            <span class="comment-goto-circle">${getGotoArrowSvg()}</span>
                        </button>

                        <div class="comment-stats-row">
                            <span class="comment-stat-group">
                                ${getThumbUpSvg()}
                                <span>${cmt.likes}</span>
                            </span>
                            <span class="comment-stat-group">
                                ${getThumbDownSvg()}
                                <span>${cmt.dislikes}</span>
                            </span>
                            <span class="comment-replies-count">${formatRepliesLabel(cmt.replies)}</span>
                        </div>

                        <div class="comment-actions-row">
                            <button type="button" class="comment-action-btn" data-edit-id="${cmt.id}">
                                <span>${isEditing ? 'Зберегти' : 'Редагувати'}</span>
                                ${getCommentEditPencilSvg()}
                            </button>
                            <button type="button" class="comment-action-btn" data-delete-id="${cmt.id}">
                                <span>Видалити</span>
                                ${getCommentTrashSvg()}
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        listEl.querySelectorAll('[data-goto]').forEach(btn => {
            btn.addEventListener('click', () => {
                window.location.href = btn.dataset.goto;
            });
        });

        listEl.querySelectorAll('[data-edit-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.editId;
                if (editingId === id) {
                    const textarea = listEl.querySelector(`[data-edit-input="${id}"]`);
                    const target = PROFILE_DATA.comments.find(item => item.id === id);
                    if (textarea && target && textarea.value.trim()) {
                        target.text = textarea.value.trim();
                    }
                    editingId = null;
                } else {
                    editingId = id;
                }
                draw();
                if (editingId === id) {
                    const textarea = listEl.querySelector(`[data-edit-input="${id}"]`);
                    if (textarea) textarea.focus();
                }
            });
        });

        listEl.querySelectorAll('[data-delete-id]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.deleteId;
                PROFILE_DATA.comments = PROFILE_DATA.comments.filter(item => item.id !== id);
                if (editingId === id) editingId = null;
                draw();
            });
        });
    }

    draw();
}

function getSurveyStarSvg(filled = true) {
    const fill = filled ? '#FFD700' : '#FFFFFF';
    return `
        <svg width="31" height="31" viewBox="0 0 24 24" fill="${fill}" stroke="#000000" stroke-width="1" stroke-linejoin="round" aria-hidden="true">
            <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"></polygon>
        </svg>
    `;
}

function renderRecommendationsPage() {
    const recData = PROFILE_DATA.recommendations;
    if (!recData) return;

    // 1. Синхронізація фільтру безпечного контенту
    const recSafeToggle = document.getElementById('recSafeFilterInput');
    const headerSafeToggle = document.getElementById('safeFilterToggle');
    if (recSafeToggle) {
        const savedSafe = localStorage.getItem('ff_safe_filter');
        if (savedSafe !== null) {
            recSafeToggle.checked = savedSafe === 'true';
        }
        recSafeToggle.addEventListener('change', () => {
            localStorage.setItem('ff_safe_filter', recSafeToggle.checked);
            if (headerSafeToggle) {
                headerSafeToggle.checked = recSafeToggle.checked;
            }
        });
    }

    // 2. Улюблені жанри <-> Усі жанри
    const favContainer = document.getElementById('myFavoriteGenresList');
    const allContainer = document.getElementById('allGenresList');
    let favGenres = [...recData.favoriteGenres];
    let otherGenres = [...recData.availableGenres];

    function drawGenres() {
        if (favContainer) {
            favContainer.innerHTML = favGenres.map(genre => `
                <button type="button" class="rec-genre-chip is-selected" data-remove-genre="${genre}">
                    <span>${genre}</span>
                    <span class="rec-genre-sign" aria-hidden="true">—</span>
                </button>
            `).join('');

            favContainer.querySelectorAll('[data-remove-genre]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const genre = btn.dataset.removeGenre;
                    favGenres = favGenres.filter(g => g !== genre);
                    if (!otherGenres.includes(genre)) {
                        otherGenres.unshift(genre);
                    }
                    drawGenres();
                });
            });
        }

        if (allContainer) {
            allContainer.innerHTML = otherGenres.map(genre => `
                <button type="button" class="rec-genre-chip" data-add-genre="${genre}">
                    <span>${genre}</span>
                    <span class="rec-genre-sign" aria-hidden="true">+</span>
                </button>
            `).join('');

            allContainer.querySelectorAll('[data-add-genre]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const genre = btn.dataset.addGenre;
                    otherGenres = otherGenres.filter(g => g !== genre);
                    if (!favGenres.includes(genre)) {
                        favGenres.push(genre);
                    }
                    drawGenres();
                });
            });
        }
    }

    drawGenres();

    // 3. Опитування: легенда + картка фільму + оцінювання
    const legendStarsEl = document.getElementById('legendStarsContainer');
    const legendLabelsEl = document.getElementById('legendLabelsContainer');
    const moviePanelEl = document.getElementById('recSurveyMoviePanel');
    const legendDontKnowBtn = document.getElementById('legendDontKnowBtn');

    if (legendStarsEl && legendLabelsEl) {
        legendStarsEl.innerHTML = recData.surveyScale.map(step => {
            const starsHtml = Array.from({ length: step.stars }, () => getSurveyStarSvg(true)).join('');
            return `<div class="rec-legend-star-step">${starsHtml}</div>`;
        }).join('');

        legendLabelsEl.innerHTML = recData.surveyScale.map(step => `
            <div class="rec-legend-label-item">${step.label}</div>
        `).join('');
    }

    let movieIndex = 0;
    let selectedScore = 0;
    const hasHelpers = typeof createActionButtons === 'function' && typeof renderCardMedia === 'function';

    function drawSurveyMovie() {
        if (!moviePanelEl || !recData.surveyMovies.length) return;
        const movie = recData.surveyMovies[movieIndex % recData.surveyMovies.length];
        selectedScore = 0;

        const starsButtonsHtml = [1, 2, 3, 4, 5].map(num => `
            <button type="button" class="rec-rate-star-btn" data-rate="${num}" aria-label="Оцінити на ${num}">
                <svg width="31" height="31" viewBox="0 0 24 24" aria-hidden="true">
                    <polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"></polygon>
                </svg>
            </button>
        `).join('');

        moviePanelEl.innerHTML = `
            <div class="poster-card" data-id="${movie.id}">
                ${hasHelpers ? createActionButtons(movie.id, movie.title) : ''}
                <span class="poster-duration">${movie.duration}</span>
                <div class="poster-card-media" style="background: ${movie.gradient || '#2b3a55'};">
                    ${hasHelpers ? renderCardMedia(movie, false) : `<img src="${movie.img}" alt="${movie.title}">`}
                </div>
            </div>
            <div class="rec-rate-stars-row" id="recRateStarsRow">${starsButtonsHtml}</div>
            <button type="button" class="rec-dont-know-btn" id="recMovieDontKnowBtn">Не знаю цей фільм</button>
        `;

        const rateBtns = moviePanelEl.querySelectorAll('.rec-rate-star-btn');
        function paintStars(activeCount, isHover = false) {
            rateBtns.forEach(btn => {
                const val = Number(btn.dataset.rate);
                btn.classList.toggle('is-active', !isHover && val <= activeCount);
                btn.classList.toggle('is-preview', isHover && val <= activeCount);
            });
        }

        rateBtns.forEach(btn => {
            btn.addEventListener('mouseenter', () => paintStars(Number(btn.dataset.rate), true));
            btn.addEventListener('mouseleave', () => paintStars(selectedScore, false));
            btn.addEventListener('click', () => {
                selectedScore = Number(btn.dataset.rate);
                paintStars(selectedScore, false);
                setTimeout(() => {
                    movieIndex += 1;
                    drawSurveyMovie();
                }, 260);
            });
        });

        const movieDontKnowBtn = document.getElementById('recMovieDontKnowBtn');
        if (movieDontKnowBtn) {
            movieDontKnowBtn.addEventListener('click', () => {
                movieIndex += 1;
                drawSurveyMovie();
            });
        }
    }

    if (legendDontKnowBtn) {
        legendDontKnowBtn.addEventListener('click', () => {
            movieIndex += 1;
            drawSurveyMovie();
        });
    }

    drawSurveyMovie();
}

function renderAccountSettingsPage() {
    const genderDropdown = document.getElementById('accGenderDropdown');
    const genderBtn = document.getElementById('accGenderBtn');
    const genderLabel = document.getElementById('accGenderLabel');
    const genderMenu = document.getElementById('accGenderMenu');

    if (genderDropdown && genderBtn && genderLabel && genderMenu) {
        const savedGender = localStorage.getItem('ff_acc_gender');
        if (savedGender) {
            genderLabel.textContent = savedGender;
        }

        genderBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = genderDropdown.classList.toggle('open');
            genderBtn.setAttribute('aria-expanded', String(isOpen));
        });

        genderMenu.querySelectorAll('.acc-gender-option').forEach(opt => {
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                const chosen = opt.dataset.gender;
                genderLabel.textContent = chosen;
                localStorage.setItem('ff_acc_gender', chosen);
                genderDropdown.classList.remove('open');
                genderBtn.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#accGenderDropdown')) {
                genderDropdown.classList.remove('open');
                genderBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Збереження перемикачів email-сповіщень
    const savedNotifs = JSON.parse(localStorage.getItem('ff_acc_notifs') || '{}');
    document.querySelectorAll('.acc-notif-checkbox').forEach(cb => {
        const key = cb.dataset.notif;
        if (key && typeof savedNotifs[key] === 'boolean') {
            cb.checked = savedNotifs[key];
        }
        cb.addEventListener('change', () => {
            savedNotifs[key] = cb.checked;
            localStorage.setItem('ff_acc_notifs', JSON.stringify(savedNotifs));
        });
    });

    // Видалення акаунту
    const deleteOpenBtn = document.getElementById('accDeleteOpenBtn');
    const deleteConfirmBox = document.getElementById('accDeleteConfirmBox');
    const deleteConfirmInput = document.getElementById('accDeleteConfirmInput');
    const deleteConfirmBtn = document.getElementById('accDeleteConfirmBtn');

    if (deleteOpenBtn && deleteConfirmBox) {
        deleteOpenBtn.addEventListener('click', () => {
            deleteConfirmBox.hidden = !deleteConfirmBox.hidden;
            if (!deleteConfirmBox.hidden && deleteConfirmInput) {
                deleteConfirmInput.focus();
            }
        });
    }

    if (deleteConfirmBtn && deleteConfirmInput) {
        deleteConfirmBtn.addEventListener('click', () => {
            if (deleteConfirmInput.value.trim().toUpperCase() === 'ВИДАЛИТИ') {
                deleteConfirmInput.value = '';
                if (deleteConfirmBox) deleteConfirmBox.hidden = true;
                alert('Запит на видалення акаунту підтверджено.');
            } else {
                alert('Введіть слово ВИДАЛИТИ для підтвердження.');
            }
        });
    }

    // Кнопка Вихід
    const logoutBtn = document.getElementById('accLogoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const activeSection = document.body.dataset.activeSection || 'overview';
    renderProfileSidebar(activeSection);

    if (activeSection === 'overview') {
        renderLastWatchedGrid();
    } else if (activeSection === 'collections') {
        renderCollectionsPage();
    
    } else if (activeSection === 'ratings') {
        renderRatingsPage();
    } else if (activeSection === 'comments') {
        renderCommentsPage();
    } else if (activeSection === 'recommendations') {
        renderRecommendationsPage();
    } else if (activeSection === 'settings') {
        renderAccountSettingsPage();
    }
    
});