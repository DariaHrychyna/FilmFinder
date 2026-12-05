const HEART_SVG = `
<svg width="30" height="30" viewBox="0 0 24 24">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
</svg>`;

const BOOKMARK_SVG = `
<svg width="30" height="30" viewBox="0 0 24 24">
    <path d="M5 3h14a1 1 0 0 1 1 1v17l-8-4-8 4V4a1 1 0 0 1 1-1z"/>
</svg>`;

function renderCardMedia(item, isCollection = false) {
    if (item.img) {
        return `<img src="${item.img}" alt="${item.title}">`;
    }
    const bgStyle = item.gradient ? `background: ${item.gradient};` : `background-color: ${item.color || '#2b303c'};`;
    return `<div style="width:100%;height:100%;${bgStyle}" aria-label="${item.title}"></div>`;
}


// Усі добірки (4 популярні на головній + додаткові для наступних сторінок)
const ALL_COLLECTIONS = [
    { id: 'col-1', title: 'Душевне кіно / Без насильства', img: 'img/col-soulful.jpg', gradient: 'linear-gradient(135deg, #2b384a, #495d78)' },
    { id: 'col-2', title: 'Вечір в родинному колі', img: 'img/col-family.jpg', gradient: 'linear-gradient(135deg, #4a3525, #75533a)' },
    { id: 'col-3', title: 'Захопливі пригоди', img: 'img/col-adventure.jpg', gradient: 'linear-gradient(135deg, #4d4019, #7d6727)' },
    { id: 'col-4', title: 'Для дітей', img: 'img/col-kids.jpg', gradient: 'linear-gradient(135deg, #1f4669, #336e9e)' },
    { id: 'col-dc', title: 'DC', img: 'img/col-dc.webp', gradient: 'linear-gradient(135deg, #162b4d, #294e8a)' },
    { id: 'col-marvel', title: 'Marvel', img: 'img/col-marvel.jpg', gradient: 'linear-gradient(135deg, #4f1414, #8c2323)' },
    { id: 'col-sw', title: 'Зоряні війни', img: 'img/col-sw.jpg', gradient: 'linear-gradient(135deg, #171930, #323663)' },
    { id: 'col-magic', title: 'Магія та фентезі', img: 'img/col-magic.jpg', gradient: 'linear-gradient(135deg, #2b1d47, #4e3580)' },
    { id: 'col-superher', title: 'Супергерої', img: 'img/col-superher.jpg', gradient: 'linear-gradient(135deg, #1b364a, #2f5e80)' },
    { id: 'col-teencom', title: 'Підліткові комедії', img: 'img/col-teencom.jpg', gradient: 'linear-gradient(135deg, #4a3a1d, #806532)' },
    { id: 'col-hol', title: 'Святкові добірки', img: 'img/col-hol.jpg', gradient: 'linear-gradient(135deg, #1e4233, #337057)' },
    { id: 'col-jb', title: 'Джеймс Бонд', img: 'img/col-jb.jpg', gradient: 'linear-gradient(135deg, #262930, #434854)' }
];

const COLLECTIONS_DATA = ALL_COLLECTIONS.slice(0, 4);

const RECOMMENDATIONS_DATA = [
    { id: 'rec-1', title: 'Зоряні війни: Епізод IV', duration: '2 год 1 хв', img: 'img/sw-4.webp', gradient: 'linear-gradient(180deg, #171930, #323663)' },
    { id: 'rec-2', title: 'Пробудження Сили', duration: '2 год 16 хв', img: 'img/sw-7.webp', gradient: 'linear-gradient(180deg, #162442, #2b457d)' },
    { id: 'rec-3', title: 'Останні джедаї', duration: '2 год 32 хв', img: 'img/sw-8.webp', gradient: 'linear-gradient(180deg, #4a1212, #7d1f1f)' },
    { id: 'rec-4', title: 'Скайвокер. Сходження', duration: '2 год 22 хв', img: 'img/sw-9.webp', gradient: 'linear-gradient(180deg, #14335c, #255ba1)' },
    { id: 'rec-5', title: 'Соло. Зоряні війни', duration: '2 год 15 хв', img: 'img/solo.webp', gradient: 'linear-gradient(180deg, #4d2f43, #7a4b6b)' },
    { id: 'rec-6', title: 'Помста ситхів', duration: '2 год 20 хв', img: 'img/sw-3.webp', gradient: 'linear-gradient(180deg, #292b47, #464978)' },
    { id: 'rec-7', title: 'Прихована загроза', duration: '2 год 16 хв', img: 'img/sw-1.webp', gradient: 'linear-gradient(180deg, #3b292b, #634548)' },
    { id: 'rec-8', title: 'Бунтар Один', duration: '2 год 13 хв', img: 'img/rogue-one.webp', gradient: 'linear-gradient(180deg, #253647, #3f5c78)' }
];

const NEW_RELEASES_DATA = [
    { id: 'new-1', title: 'Welcome to Derry', duration: '30 хв', img: 'img/derry.webp', gradient: 'linear-gradient(180deg, #381414, #632424)' },
    { id: 'new-2', title: 'Wildwood', duration: '2 год 12 хв', img: 'img/wildwood.webp', gradient: 'linear-gradient(180deg, #473e34, #756756)' },
    { id: 'new-3', title: 'Godzilla Minus Zero', duration: '2 год 15 хв', img: 'img/godzilla.webp', gradient: 'linear-gradient(180deg, #172229, #2b3f4d)' },
    { id: 'new-4', title: 'Verity', duration: '1 год 57 хв', img: 'img/verity.webp', gradient: 'linear-gradient(180deg, #262630, #424254)' },
    { id: 'new-5', title: 'Collision Course', duration: '2 год 2 хв', img: 'img/collision.webp', gradient: 'linear-gradient(180deg, #344a3b, #557860)' },
    { id: 'new-6', title: 'The Cat in the Hat', duration: '1 год 48 хв', img: 'img/cat-in-hat.webp', gradient: 'linear-gradient(180deg, #4a2828, #784141)' },
    { id: 'new-7', title: 'Apocalypse Z', duration: '1 год 36 хв', img: 'img/apocalypse-z.webp', gradient: 'linear-gradient(180deg, #1f242b, #363f4a)' },
    { id: 'new-8', title: 'Forgotten Island', duration: '1 год 49 хв', img: 'img/forgotten-island.webp', gradient: 'linear-gradient(180deg, #1b382f, #2f6152)' }
];

const SEARCH_RESULTS_DATA = [
    {
        id: 'rec-1',
        title: 'Зоряні війни: Епізод IV - Нова надія',
        year: '1977',
        origTitle: 'Star Wars',
        duration: '2 год 1 хв',
        img: 'img/sw-4.webp',
        gradient: 'linear-gradient(180deg, #171930, #323663)',
        genres: ['Пригоди', 'Фентезі', 'Наукова Фантастика', 'Зоряні війни'],
        desc: 'Хлопчик з ферми об’єднує сили з різними союзниками, щоб врятувати свою галактику від бойової станції злої Імперії, яка руйнує планети, а також рятує принцесу, яка очолює повстання проти них.'
    },
    {
        id: 'sr-2',
        title: 'Зоряні війни: Мандалорець і Ґроґу',
        year: '2026',
        origTitle: 'The Mandalorian and Grogu',
        duration: '2 год 13 хв',
        img: 'img/mandalorian.webp',
        gradient: 'linear-gradient(180deg, #253647, #3f5c78)',
        genres: ['Пригоди', 'Фентезі', 'Наукова Фантастика', 'Зоряні війни'],
        desc: 'Колись самотній мисливець за головами, мандалорець Дін Джарін та його учень Грогу вирушають у захопливу нову пригоду у війнах.'
    },
    {
        id: 'rec-7',
        title: 'Зоряні війни: Епізод I - Прихована загроза',
        year: '1999',
        origTitle: 'Star Wars: Episode I - The Phantom Menace',
        duration: '2 год 16 хв',
        img: 'img/sw-1.webp',
        gradient: 'linear-gradient(180deg, #3b292b, #634548)',
        genres: ['Пригоди', 'Фентезі', 'Наукова Фантастика', 'Зоряні війни'],
        desc: 'Двоє джедаїв вириваються з ворожої блокади, щоб знайти союзників, і зустрічають хлопчика, який може принести баланс Сили, але давно сплячі ситхи повертаються, щоб повернути собі колишню славу.'
    },
    {
        id: 'rec-4',
        title: 'Зоряні війни: Епізод IX - Скайвокер. Сходження',
        year: '2019',
        origTitle: 'Star Wars: Episode IX - The Rise of Skywalker',
        duration: '2 год 22 хв',
        img: 'img/sw-9.webp',
        gradient: 'linear-gradient(180deg, #14335c, #255ba1)',
        genres: ['Пригоди', 'Фентезі', 'Наукова Фантастика', 'Зоряні війни'],
        desc: 'Опір, що вижив, знову протистоїть Першому Ордену.'
    }
];

let likedItems = JSON.parse(localStorage.getItem('ff_liked')) || [];
let bookmarkedItems = JSON.parse(localStorage.getItem('ff_bookmarked')) || [];

const DEFAULT_BOOKMARK_LISTS = [
    'Хочу переглянути',
    'Для сімейного перегляду'
];

let bookmarkLists = JSON.parse(localStorage.getItem('ff_bookmark_lists')) || DEFAULT_BOOKMARK_LISTS;
let userListItems = JSON.parse(localStorage.getItem('ff_list_items')) || {};

window.FF_EXTRA_TITLES = window.FF_EXTRA_TITLES || {};

function findItemTitleById(id) {
    if (window.FF_EXTRA_TITLES[id]) {
        return window.FF_EXTRA_TITLES[id];
    }
    const allSources = [
        ...(typeof ALL_COLLECTIONS !== 'undefined' ? ALL_COLLECTIONS : []),
        ...(typeof RECOMMENDATIONS_DATA !== 'undefined' ? RECOMMENDATIONS_DATA : []),
        ...(typeof NEW_RELEASES_DATA !== 'undefined' ? NEW_RELEASES_DATA : []),
        ...(typeof SEARCH_RESULTS_DATA !== 'undefined' ? SEARCH_RESULTS_DATA : []),
        ...(typeof CATALOG_MOVIES_DATA !== 'undefined' ? CATALOG_MOVIES_DATA : [])
    ];
    const found = allSources.find(item => item.id === id);
    return found ? found.title : id;
}

function escapeAttr(str) {
    return String(str || '').replace(/"/g, '&quot;');
}

function createActionButtons(itemId, itemTitle = '') {
    const isLiked = likedItems.includes(itemId) ? 'active' : '';
    const isBookmarked = bookmarkedItems.includes(itemId) ? 'active' : '';
    const safeTitle = escapeAttr(itemTitle || findItemTitleById(itemId));
    return `
        <div class="card-actions">
            <button type="button" class="action-btn heart-btn ${isLiked}" data-id="${itemId}" data-title="${safeTitle}" title="Вподобати">
                ${HEART_SVG}
            </button>
            <button type="button" class="action-btn bookmark-btn ${isBookmarked}" data-id="${itemId}" data-title="${safeTitle}" title="Додати в закладки">
                ${BOOKMARK_SVG}
            </button>
        </div>
    `;
}

function showBookmarkToast(message) {
    let toast = document.getElementById('ffBookmarkToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'ffBookmarkToast';
        toast.className = 'ff-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

function closeAllBookmarkMenus() {
    document.querySelectorAll('.bookmark-menu').forEach(menu => menu.remove());
    document.querySelectorAll('.has-open-menu').forEach(card => card.classList.remove('has-open-menu'));
}

function addFilmToBookmarkList(itemId, itemTitle, listName) {
    if (!userListItems[listName]) {
        userListItems[listName] = [];
    }
    if (!userListItems[listName].includes(itemId)) {
        userListItems[listName].push(itemId);
        localStorage.setItem('ff_list_items', JSON.stringify(userListItems));
    }

    if (!bookmarkedItems.includes(itemId)) {
        bookmarkedItems.push(itemId);
        localStorage.setItem('ff_bookmarked', JSON.stringify(bookmarkedItems));
    }

    document.querySelectorAll(`.bookmark-btn[data-id="${itemId}"]`).forEach(btn => {
        btn.classList.add('active');
    });

    closeAllBookmarkMenus();
    showBookmarkToast(`"${itemTitle}" додано до списку "${listName}"`);
}

function openBookmarkMenu(btn) {
    const itemId = btn.dataset.id;
    const itemTitle = btn.dataset.title || findItemTitleById(itemId);
    const parentCard = btn.closest('.collection-card, .poster-card, .search-result-item');
    const alreadyOpen = parentCard && parentCard.querySelector('.bookmark-menu');

    // Якщо меню вже відкрите на цій картці — просто закриваємо його
    if (alreadyOpen) {
        closeAllBookmarkMenus();
        return;
    }

    // Якщо закладка вже активна (жовта) — знімаємо виділення (робимо знову білою)
    if (btn.classList.contains('active') || bookmarkedItems.includes(itemId)) {
        closeAllBookmarkMenus();

        document.querySelectorAll(`.bookmark-btn[data-id="${itemId}"]`).forEach(b => {
            b.classList.remove('active');
        });

        bookmarkedItems = bookmarkedItems.filter(id => id !== itemId);
        localStorage.setItem('ff_bookmarked', JSON.stringify(bookmarkedItems));

        Object.keys(userListItems).forEach(listName => {
            if (Array.isArray(userListItems[listName])) {
                userListItems[listName] = userListItems[listName].filter(id => id !== itemId);
            }
        });
        localStorage.setItem('ff_list_items', JSON.stringify(userListItems));

        showBookmarkToast(`"${itemTitle}" видалено із закладок`);
        return;
    }

    closeAllBookmarkMenus();

    btn.classList.add('active');
    if (!bookmarkedItems.includes(itemId)) {
        bookmarkedItems.push(itemId);
        localStorage.setItem('ff_bookmarked', JSON.stringify(bookmarkedItems));
    }

    if (parentCard) {
        parentCard.classList.add('has-open-menu');
    }

    const menu = document.createElement('div');
    menu.className = 'bookmark-menu';

    const itemsWrap = document.createElement('div');
    itemsWrap.className = 'bookmark-menu-items';

    bookmarkLists.forEach(listName => {
        const optionBtn = document.createElement('button');
        optionBtn.type = 'button';
        optionBtn.className = 'bookmark-menu-item';
        optionBtn.textContent = listName;
        optionBtn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            addFilmToBookmarkList(itemId, itemTitle, listName);
        });
        itemsWrap.appendChild(optionBtn);
    });

    const createBtn = document.createElement('button');
    createBtn.type = 'button';
    createBtn.className = 'bookmark-menu-create';
    createBtn.innerHTML = `<span class="bookmark-menu-plus">+</span><span>Створити новий список</span>`;

    createBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (menu.querySelector('.bookmark-new-list-form')) return;

        const form = document.createElement('div');
        form.className = 'bookmark-new-list-form';

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'bookmark-new-list-input';
        input.placeholder = 'Назва списку...';

        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'bookmark-new-list-save';
        saveBtn.textContent = 'ОК';

        const submitNewList = () => {
            const newName = input.value.trim();
            if (!newName) return;
            if (!bookmarkLists.includes(newName)) {
                bookmarkLists.push(newName);
                localStorage.setItem('ff_bookmark_lists', JSON.stringify(bookmarkLists));
            }
            addFilmToBookmarkList(itemId, itemTitle, newName);
        };

        saveBtn.addEventListener('click', (e2) => {
            e2.stopPropagation();
            submitNewList();
        });

        input.addEventListener('keydown', (e2) => {
            if (e2.key === 'Enter') {
                e2.preventDefault();
                submitNewList();
            }
        });

        form.appendChild(input);
        form.appendChild(saveBtn);
        menu.appendChild(form);
        input.focus();
    });

    menu.appendChild(itemsWrap);
    menu.appendChild(createBtn);

    const wrapper = document.createElement('div');
    wrapper.style.position = 'relative';
    wrapper.style.display = 'inline-flex';
    btn.parentNode.insertBefore(wrapper, btn);
    wrapper.appendChild(btn);
    wrapper.appendChild(menu);

    const rect = menu.getBoundingClientRect();
    if (rect.right > window.innerWidth - 12) {
        menu.classList.add('align-left');
    }
}

function initHomePage() {
    const colGrid = document.getElementById('collectionsGrid');
    const recGrid = document.getElementById('recommendationsGrid');
    const newGrid = document.getElementById('newReleasesGrid');

    if (colGrid) {
        colGrid.innerHTML = COLLECTIONS_DATA.map(col => `
            <div class="collection-card">
                ${createActionButtons(col.id, col.title)}
                <div class="collection-card-media">
                    ${renderCardMedia(col, true)}
                    <div class="collection-title-bar">${col.title}</div>
                </div>
            </div>
        `).join('');
    }

    if (recGrid) {
        recGrid.innerHTML = RECOMMENDATIONS_DATA.map(movie => `
            <div class="poster-card">
                ${createActionButtons(movie.id, movie.title)}
                <div class="poster-card-media">
                    ${renderCardMedia(movie, false)}
                    <span class="poster-duration">${movie.duration}</span>
                </div>
            </div>
        `).join('');
    }

    if (newGrid) {
        newGrid.innerHTML = NEW_RELEASES_DATA.map(movie => `
            <div class="poster-card">
                ${createActionButtons(movie.id, movie.title)}
                <div class="poster-card-media">
                    ${renderCardMedia(movie, false)}
                    <span class="poster-duration">${movie.duration}</span>
                </div>
            </div>
        `).join('');
    }
}

function initSearchPage() {
    const resultsList = document.getElementById('searchResultsList');
    if (!resultsList) return;

    const params = new URLSearchParams(window.location.search);
    const query = params.get('q') || 'Зоряні війни';

    const titleEl = document.getElementById('searchQueryTitle');
    const headerInput = document.getElementById('headerSearchInput');
    if (titleEl) titleEl.textContent = `Результат пошуку для “${query}”`;
    if (headerInput) headerInput.value = query;

    resultsList.innerHTML = SEARCH_RESULTS_DATA.map(item => `
        <article class="search-result-item">
            <div class="poster-card">
                ${createActionButtons(item.id, item.title)}
                <div class="poster-card-media">
                    ${renderCardMedia(item, false)}
                    <span class="poster-duration">${item.duration}</span>
                </div>
            </div>
            <div class="result-info">
                <div class="result-top-row">
                    <div class="result-titles">
                        <h2>${item.title} <span>${item.year}</span></h2>
                        <p class="result-orig-title">${item.origTitle}</p>
                    </div>
                    <div class="result-meta-right">
                        <div class="audio-badge">
    <svg width="25" height="20" viewBox="0 0 25 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <clipPath id="uaSpeakerClip">
                <path d="M2 7H6.5L12 2.5V17.5L6.5 13H2V7Z"/>
            </clipPath>
        </defs>
        <g clip-path="url(#uaSpeakerClip)">
            <rect x="0" y="0" width="14" height="10" fill="#0057B7"/>
            <rect x="0" y="10" width="14" height="10" fill="#FFD700"/>
        </g>
        <path d="M2 7H6.5L12 2.5V17.5L6.5 13H2V7Z" stroke="#000000" stroke-width="1" stroke-linejoin="round"/>
        <path d="M15.5 6.5C16.8 7.8 16.8 12.2 15.5 13.5" stroke="#000000" stroke-width="1" stroke-linecap="round"/>
        <path d="M18.8 3.8C21.2 6.8 21.2 13.2 18.8 16.2" stroke="#000000" stroke-width="1" stroke-linecap="round"/>
    </svg>
    <span>Є українська аудіодоріжка</span>
</div>
                        <div class="genre-tags">
                            ${item.genres.map(g => `<span class="genre-tag">${g}</span>`).join('')}
                        </div>
                    </div>
                </div>
                <p class="result-description">${item.desc}</p>
            </div>
        </article>
    `).join('');
}

document.addEventListener('click', (e) => {
    const heartBtn = e.target.closest('.heart-btn');
    if (heartBtn) {
        const id = heartBtn.dataset.id;
        heartBtn.classList.toggle('active');
        if (heartBtn.classList.contains('active')) {
            if (!likedItems.includes(id)) likedItems.push(id);
        } else {
            likedItems = likedItems.filter(item => item !== id);
        }
        localStorage.setItem('ff_liked', JSON.stringify(likedItems));
        return;
    }

    const bookmarkBtn = e.target.closest('.bookmark-btn');
    if (bookmarkBtn) {
        e.stopPropagation();
        openBookmarkMenu(bookmarkBtn);
        return;
    }

    if (!e.target.closest('.bookmark-menu')) {
        closeAllBookmarkMenus();
    }
});

const FILTER_TOOLTIP_TEXT =
    'Тимчасовий фільтр. Для збереження назавжди зареєструйтеся в особистому кабінеті та перейдіть у “Налаштування рекомендацій”';

function getOrCreateFilterTooltip() {
    let tooltip = document.getElementById('safeFilterTooltip');
    if (!tooltip) {
        tooltip = document.createElement('div');
        tooltip.id = 'safeFilterTooltip';
        tooltip.className = 'filter-tooltip';
        tooltip.setAttribute('role', 'tooltip');
        tooltip.textContent = FILTER_TOOLTIP_TEXT;
        document.body.appendChild(tooltip);
    }
    return tooltip;
}

function positionFilterTooltip(anchorEl, tooltipEl) {
    if (!anchorEl || !tooltipEl) return;
    const rect = anchorEl.getBoundingClientRect();
    const tooltipWidth = 180;
    const left = Math.max(
        8,
        Math.min(window.innerWidth - tooltipWidth - 8, rect.left + rect.width / 2 - tooltipWidth / 2)
    );
    const top = rect.bottom + 14;

    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
}

function showFilterTooltip(anchorEl) {
    const tooltip = getOrCreateFilterTooltip();
    positionFilterTooltip(anchorEl, tooltip);
    tooltip.classList.add('show');
}

function hideFilterTooltip() {
    const tooltip = document.getElementById('safeFilterTooltip');
    if (tooltip) {
        tooltip.classList.remove('show');
    }
}

const safeFilterToggle = document.getElementById('safeFilterToggle');
const filterToggleWrap = document.querySelector('.filter-toggle-wrap');
const filterSwitchAnchor = document.querySelector('.toggle-switch') || safeFilterToggle;

if (safeFilterToggle) {
    const savedState = localStorage.getItem('ff_safe_filter');
    if (savedState !== null) {
        safeFilterToggle.checked = savedState === 'true';
    }
    safeFilterToggle.addEventListener('change', () => {
        localStorage.setItem('ff_safe_filter', safeFilterToggle.checked);
    });
}

if (filterToggleWrap && filterSwitchAnchor) {
    filterToggleWrap.addEventListener('mouseenter', () => {
        showFilterTooltip(filterSwitchAnchor);
    });

    filterToggleWrap.addEventListener('mouseleave', () => {
        hideFilterTooltip();
    });

    window.addEventListener('resize', () => {
        const tooltip = document.getElementById('safeFilterTooltip');
        if (tooltip && tooltip.classList.contains('show')) {
            positionFilterTooltip(filterSwitchAnchor, tooltip);
        }
    });
}

document.querySelectorAll('.main-nav a, .footer-inner a').forEach(link => {
    if (!link.dataset.text) {
        link.dataset.text = link.textContent.trim();
    }
});

const CATALOG_FILTERS_CONFIG = [
    {
        id: 'genres',
        title: 'Жанри',
        initial: ['Анімація', 'Дитячий', 'Бойовик', 'Документальний', 'Вестерн', 'Драма', 'Військовий', 'Жахи', 'Детектив'],
        more: ['Фантастика', 'Комедія', 'Історичний', 'Біографічний', 'Мелодрама', 'Кримінал', 'Мюзикл', 'Містика']
    },
    {
        id: 'years',
        title: 'Роки',
        initial: ['2026', '2021', '2025', '2020', '2024', '2019', '2023', '2018', '2022'],
        more: ['2017', '2016', '2015', '2010–2014', '2000–2009', 'До 2000']
    },
    {
        id: 'age',
        title: 'Вікова категорія',
        initial: ['18+', '6+', '16+', '0+', '12+'],
        more: []
    },
    {
        id: 'rating',
        title: 'Рейтинг ☆',
        initial: ['5', '2', '4', '1', '3', '0'],
        more: []
    },
    {
        id: 'duration',
        title: 'Тривалість',
        initial: ['до 50 хв', '120-150 хв', '50-90 хв', '150-180 хв', '90-120 хв', '180+ хв'],
        more: []
    },
    {
        id: 'audio',
        title: 'Аудіодоріжки',
        initial: ['Українська', 'Італійська', 'Англійська', 'Турецька', 'Польська', 'Китайська', 'Німецька', 'Корейська', 'Французька'],
        more: ['Іспанська', 'Японська', 'Чеська']
    },
    {
        id: 'subtitles',
        title: 'Субтитри',
        initial: ['Українські', 'Італійські', 'Англійські', 'Турецькі', 'Польські', 'Китайські', 'Німецькі', 'Корейські', 'Французькі'],
        more: ['Іспанські', 'Японські']
    },
    {
        id: 'country',
        title: 'Країна',
        initial: ['Україна', 'Італія'],
        more: ['США', 'Велика Британія', 'Франція', 'Японія', 'Німеччина']
    }
];

const CATALOG_MOVIES_DATA = [
    { id: 'cat-1', title: 'Spider-Man: No Way Home', year: 2021, rating: 4.8, duration: '2 год 28 хв', img: 'img/spiderman.webp', gradient: 'linear-gradient(180deg, #2b193d, #5c2838)' },
    { id: 'cat-2', title: 'Welcome to Derry', year: 2025, rating: 4.5, duration: '30 хв', img: 'img/derry.webp', gradient: 'linear-gradient(180deg, #381414, #632424)' },
    { id: 'cat-3', title: 'Star Wars: Episode I', year: 1999, rating: 4.6, duration: '2 год 16 хв', img: 'img/sw-1.webp', gradient: 'linear-gradient(180deg, #3b292b, #634548)' },
    { id: 'cat-4', title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, rating: 4.9, duration: '2 год 59 хв', img: 'img/lor-1.webp', gradient: 'linear-gradient(180deg, #1e2d1f, #3b573c)' },
    { id: 'cat-5', title: 'Dune: Part Two', year: 2024, rating: 4.9, duration: '2 год 47 хв', img: 'img/dune.webp', gradient: 'linear-gradient(180deg, #5c3b1e, #9c6835)' },
    { id: 'cat-6', title: 'Beauty and the Beast', year: 2017, rating: 4.3, duration: '1 год 52 хв', img: 'img/beaty-and-beast.webp', gradient: 'linear-gradient(180deg, #4a3519, #7d5b2c)' },
    { id: 'cat-7', title: 'Wildwood', year: 2026, rating: 4.4, duration: '2 год 12 хв', img: 'img/wildwood.webp', gradient: 'linear-gradient(180deg, #473e34, #756756)' },
    { id: 'cat-8', title: 'Godzilla Minus Zero', year: 2026, rating: 4.7, duration: '2 год 15 хв', img: 'img/godzilla.webp', gradient: 'linear-gradient(180deg, #172229, #2b3f4d)' },
    { id: 'cat-9', title: 'Forgotten Island', year: 2026, rating: 4.2, duration: '1 год 49 хв', img: 'img/forgotten-island.webp', gradient: 'linear-gradient(180deg, #1b382f, #2f6152)' },
    { id: 'cat-10', title: 'The Dark Knight', year: 2008, rating: 5.0, duration: '2 год 32 хв', img: 'img/dark-knight.webp', gradient: 'linear-gradient(180deg, #161b26, #2c364d)' },
    { id: 'cat-11', title: 'Rogue One: A Star Wars Story', year: 2016, rating: 4.6, duration: '2 год 13 хв', img: 'img/rogue-one.webp', gradient: 'linear-gradient(180deg, #253647, #3f5c78)' },
    { id: 'cat-12', title: 'The Lord of the Rings: The Return of the King', year: 2003, rating: 5.0, duration: '3 год 21 хв', img: 'img/lor-3.webp', gradient: 'linear-gradient(180deg, #2b241b, #574937)' },
    { id: 'cat-13', title: "Harry Potter and the Philosopher's Stone", year: 2001, rating: 4.8, duration: '2 год 32 хв', img: 'img/garry-pot-1.webp', gradient: 'linear-gradient(180deg, #241936, #473269)' },
    { id: 'cat-14', title: 'Tenzing', year: 2026, rating: 4.3, duration: '2 год 6 хв', img: 'img/tenzing.webp', gradient: 'linear-gradient(180deg, #263847, #43637d)' },
    { id: 'cat-15', title: 'Inception', year: 2010, rating: 4.9, duration: '2 год 28 хв', img: 'img/inception.webp', gradient: 'linear-gradient(180deg, #2e1d24, #5c3a48)' }
];

const MORE_CHEVRON_SVG = `
<svg class="more-chevron-svg" width="14.82" height="9.15" viewBox="0 0 14.82 9.15" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.5 1.5L7.41 7.4L13.32 1.5" stroke="#000000" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

let currentCatalogList = [...CATALOG_MOVIES_DATA];

function renderCatalogPosters(list) {
    const grid = document.getElementById('catalogPostersGrid');
    if (!grid) return;

    grid.innerHTML = list.map(movie => `
        <div class="poster-card" data-id="${movie.id}">
            ${createActionButtons(movie.id, movie.title)}
            <div class="poster-card-media">
                ${renderCardMedia(movie, false)}
                <span class="poster-duration">${movie.duration}</span>
            </div>
        </div>
    `).join('');

    bindCatalogMovieLinks();
}

function bindCatalogMovieLinks() {
    document.querySelectorAll('.catalog-posters-grid .poster-card[data-id="cat-3"]').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('.action-btn') || e.target.closest('.bookmark-menu')) return;
            window.location.href = 'movie.html?id=cat-3';
        });
    });
}

function renderFiltersPanel(containerId = 'multifiltersBody') {
    const filtersBody = document.getElementById(containerId);
    if (!filtersBody) return;

    filtersBody.innerHTML = CATALOG_FILTERS_CONFIG.map(group => {
        const hasMore = group.more && group.more.length > 0;
        const moreItemsHtml = hasMore
            ? group.more.map(opt => `
                <label class="filter-option-item filter-extra-option" data-group="${group.id}" style="display:none;">
                    <input type="checkbox" name="${group.id}" value="${escapeAttr(opt)}">
                    <span>${opt}</span>
                </label>
            `).join('')
            : '';

        const toggleBtnHtml = hasMore
            ? `<button type="button" class="filter-more-btn" data-target="${group.id}" data-expanded="false">
                   ${MORE_CHEVRON_SVG}
                   <span class="more-text">Більше</span>
               </button>`
            : '';

        return `
            <div class="filter-group">
                <div class="filter-group-title">${group.title}</div>
                <div class="filter-options-grid">
                    ${group.initial.map(opt => `
                        <label class="filter-option-item">
                            <input type="checkbox" name="${group.id}" value="${escapeAttr(opt)}">
                            <span>${opt}</span>
                        </label>
                    `).join('')}
                    ${toggleBtnHtml}
                    ${moreItemsHtml}
                </div>
            </div>
        `;
    }).join('');

    filtersBody.querySelectorAll('.filter-more-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const groupId = btn.dataset.target;
            const grid = btn.closest('.filter-options-grid');
            const isExpanded = btn.dataset.expanded === 'true';
            const nextState = !isExpanded;
            btn.dataset.expanded = String(nextState);

            filtersBody.querySelectorAll(`.filter-extra-option[data-group="${groupId}"]`).forEach(el => {
                el.style.display = nextState ? 'flex' : 'none';
            });

            const text = btn.querySelector('.more-text');
            if (text) text.textContent = nextState ? 'Згорнути' : 'Більше';

            if (grid) {
                grid.appendChild(btn);
            }
        });
    });
}

function initSortDropdown({
    dropdownId = 'sortDropdown',
    buttonId = 'sortToggleBtn',
    menuId = 'sortMenu',
    getItems,
    onSorted
}) {
    const sortToggleBtn = document.getElementById(buttonId);
    const sortMenu = document.getElementById(menuId);
    if (!sortToggleBtn || !sortMenu || typeof getItems !== 'function') return;

    sortToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = sortMenu.classList.toggle('open');
        sortToggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest(`#${dropdownId}`)) {
            sortMenu.classList.remove('open');
            sortToggleBtn.setAttribute('aria-expanded', 'false');
        }
    });

    sortMenu.querySelectorAll('.sort-dir-btn').forEach(dirBtn => {
        dirBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const optionRow = dirBtn.closest('.sort-option');
            const sortKey = optionRow.dataset.sort;
            const dir = dirBtn.dataset.dir;

            sortMenu.querySelectorAll('.sort-dir-btn').forEach(b => b.classList.remove('active'));
            dirBtn.classList.add('active');

            const sorted = [...getItems()].sort((a, b) => {
                let cmp = 0;
                if (sortKey === 'title') {
                    cmp = a.title.localeCompare(b.title, 'uk', { sensitivity: 'base' });
                } else if (sortKey === 'year') {
                    cmp = a.year - b.year;
                } else if (sortKey === 'rating') {
                    cmp = a.rating - b.rating;
                }
                return dir === 'asc' ? cmp : -cmp;
            });

            if (typeof onSorted === 'function') {
                onSorted(sorted);
            }
            sortMenu.classList.remove('open');
            sortToggleBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

function renderSortDropdown(containerId = 'sortDropdownContainer', {
    dropdownId = 'sortDropdown',
    buttonId = 'sortToggleBtn',
    menuId = 'sortMenu'
} = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <div class="sort-dropdown" id="${dropdownId}">
            <button type="button" class="sort-btn" id="${buttonId}" aria-expanded="false">
                <svg class="sort-chevron-svg" width="15" height="7" viewBox="0 0 15 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.2 1.2L7.5 5.8L13.8 1.2" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>СОРТУВАННЯ</span>
            </button>

            <div class="sort-menu" id="${menuId}">
                <div class="sort-option" data-sort="title">
                    <span class="sort-option-label">За назвою</span>
                    <span class="sort-arrows">
                        <button type="button" class="sort-dir-btn" data-dir="asc" title="А–Я">
                            <span class="sort-dir-stack"><span>А</span><span>Я</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button type="button" class="sort-dir-btn" data-dir="desc" title="Я–А">
                            <span class="sort-dir-stack"><span>Я</span><span>А</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </span>
                </div>
                <div class="sort-option" data-sort="year">
                    <span class="sort-option-label">За роком</span>
                    <span class="sort-arrows">
                        <button type="button" class="sort-dir-btn" data-dir="asc" title="Від старіших до новіших">
                            <span class="sort-dir-stack"><span>1</span><span>9</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button type="button" class="sort-dir-btn" data-dir="desc" title="Від новіших до старіших">
                            <span class="sort-dir-stack"><span>9</span><span>1</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </span>
                </div>
                <div class="sort-option" data-sort="rating">
                    <span class="sort-option-label">За рейтингом</span>
                    <span class="sort-arrows">
                        <button type="button" class="sort-dir-btn" data-dir="asc" title="За зростанням рейтингу">
                            <span class="sort-dir-stack"><span>1</span><span>9</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                        <button type="button" class="sort-dir-btn" data-dir="desc" title="За спаданням рейтингу">
                            <span class="sort-dir-stack"><span>9</span><span>1</span></span>
                            <svg class="sort-dir-arrow-svg" width="10" height="22" viewBox="0 0 10 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 1.5V20M5 20L1.5 16.5M5 20L8.5 16.5" stroke="#000000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </button>
                    </span>
                </div>
            </div>
        </div>
    `;
}

function initCatalogPage() {
    const postersGrid = document.getElementById('catalogPostersGrid');
    if (!document.getElementById('multifiltersBody') || !postersGrid) return;

    renderFiltersPanel('multifiltersBody');
    renderSortDropdown('sortDropdownContainer');
    initSortDropdown({
        getItems: () => currentCatalogList,
        onSorted: (sorted) => {
            currentCatalogList = sorted;
            renderCatalogPosters(currentCatalogList);
        }
    });
    renderCatalogPosters(currentCatalogList);
}


if (document.getElementById('collectionsGrid') || document.getElementById('recommendationsGrid') || document.getElementById('newReleasesGrid')) {
    initHomePage();
}
if (document.getElementById('searchResultsList')) {
    initSearchPage();
}
if (document.getElementById('multifiltersBody') && document.getElementById('catalogPostersGrid')) {
    initCatalogPage();
}
