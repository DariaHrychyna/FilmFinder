document.addEventListener('DOMContentLoaded', () => {
    const POPULAR_THEMATIC = [
        { id: 'col-soulful', title: 'Душевне кіно / Без насильства', img: 'img/col-soulful.jpg' },
        { id: 'col-family', title: 'Вечір в родинному колі', img: 'img/col-family.jpg' },
        { id: 'col-adventure', title: 'Захопливі пригоди', img: 'img/col-adventure.jpg' },
        { id: 'col-kids', title: 'Для дітей', img: 'img/col-kids.jpg' }
    ];

    const BY_FRANCHISE = [
        { id: 'col-marvel', title: 'Marvel', img: 'img/col-marvel.jpg' },
        { id: 'col-jb', title: 'James Bond', img: 'img/col-jb.jpg' },
        { id: 'col-dc', title: 'DC', img: 'img/col-dc.webp' },
        { id: 'col-sw', title: 'STAR WARS', img: 'img/col-sw.jpg' }
    ];

    const BY_MOOD = [
        { id: 'col-hol', title: 'Святкова анімація', img: 'img/col-hol.jpg' },
        { id: 'col-superher', title: 'Супергерої', img: 'img/col-superher.jpg' },
        { id: 'col-magic', title: 'Магія та диво', img: 'img/col-magic.jpg' },
        { id: 'col-teencom', title: 'Підліткова комедія', img: 'img/col-teencom.jpg' }
    ];

    const CUSTOM_LISTS = [
        { id: 'my-col-1', title: 'Хочу переглянути', alt: false },
        { id: 'my-col-2', title: 'Для сімейного перегляду', alt: true },
        { id: 'my-col-3', title: 'На вихідні', alt: false },
        { id: 'my-col-4', title: 'Обране', alt: true }
    ];

    const RECOMMENDATIONS = [
        { id: 'rec-1', title: 'Star Wars: A New Hope', duration: '2 год 1 хв', img: 'img/sw-4.webp' },
        { id: 'rec-2', title: 'Star Wars: The Force Awakens', duration: '2 год 16 хв', img: 'img/sw-7.webp' },
        { id: 'rec-3', title: 'Star Wars: The Last Jedi', duration: '2 год 32 хв', img: 'img/sw-8.webp' },
        { id: 'rec-4', title: 'Star Wars: The Rise of Skywalker', duration: '2 год 22 хв', img: 'img/sw-9.webp' },
        { id: 'rec-5', title: 'Solo: A Star Wars Story', duration: '2 год 15 хв', img: 'img/solo.webp' },
        { id: 'rec-6', title: 'Star Wars: Episode III', duration: '2 год 20 хв', img: 'img/sw-3.webp' },
        { id: 'rec-7', title: 'Star Wars: Episode I', duration: '2 год 16 хв', img: 'img/sw-1.webp' },
        { id: 'rec-8', title: 'Rogue One', duration: '2 год 13 хв', img: 'img/rogue-one.webp' }
    ];

    window.FF_EXTRA_TITLES = window.FF_EXTRA_TITLES || {};
    [...POPULAR_THEMATIC, ...BY_FRANCHISE, ...BY_MOOD, ...CUSTOM_LISTS, ...RECOMMENDATIONS].forEach(item => {
        window.FF_EXTRA_TITLES[item.id] = item.title;
    });

    function renderCollectionCards(containerId, items) {
        const el = document.getElementById(containerId);
        if (!el) return;
        el.innerHTML = items.map(col => `
            <div class="collection-card" data-id="${col.id}">
                ${typeof createActionButtons === 'function' ? createActionButtons(col.id, col.title) : ''}
                <div class="collection-card-media">
                    <img src="${col.img}" alt="${col.title}">
                    <div class="collection-title-bar">${col.title}</div>
                </div>
            </div>
        `).join('');
    }

    function renderCustomCards() {
        const el = document.getElementById('customCollectionsGrid');
        if (!el) return;
        el.innerHTML = CUSTOM_LISTS.map(item => `
            <div class="custom-collection-card ${item.alt ? 'alt-tint' : ''}" data-id="${item.id}">
                <div class="custom-collection-title">${item.title}</div>
            </div>
        `).join('');
    }

    function renderRecommendations() {
        const el = document.getElementById('colRecommendationsGrid');
        if (!el) return;
        el.innerHTML = RECOMMENDATIONS.map(movie => `
            <div class="poster-card" data-id="${movie.id}">
                ${typeof createActionButtons === 'function' ? createActionButtons(movie.id, movie.title) : ''}
                <div class="poster-card-media">
                    <img src="${movie.img}" alt="${movie.title}">
                    <span class="poster-duration">${movie.duration}</span>
                </div>
            </div>
        `).join('');
    }

    renderCollectionCards('popularCollectionsGrid', POPULAR_THEMATIC);
    renderCollectionCards('franchiseCollectionsGrid', BY_FRANCHISE);
    renderCollectionCards('moodCollectionsGrid', BY_MOOD);
    renderCustomCards();
    renderRecommendations();

    document.addEventListener('click', (e) => {
        if (e.target.closest('.action-btn') || e.target.closest('.bookmark-menu')) return;
        const colCard = e.target.closest('.collection-card[data-id="col-sw"]');
        if (colCard) {
            window.location.href = 'collection.html?id=col-sw';
        }
    });

    // Перемикання стану (неавторизований / авторизований користувач КВІТОСЛАВА)
    const guestLabel = document.querySelector('.nav-link-guest');
    const params = new URLSearchParams(window.location.search);
    const initialAuth = params.get('auth') === '1' || localStorage.getItem('ff_auth_user') === 'КВІТОСЛАВА';

    function setAuthState(isAuth) {
        document.body.classList.toggle('is-authenticated', isAuth);
        if (guestLabel) {
            guestLabel.style.display = isAuth ? 'none' : 'inline';
        }
        localStorage.setItem('ff_auth_user', isAuth ? 'КВІТОСЛАВА' : '');
    }

    setAuthState(initialAuth);

    const toggleBtn = document.getElementById('toggleAuthModeBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            setAuthState(!document.body.classList.contains('is-authenticated'));
        });
    }
});