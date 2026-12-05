document.addEventListener('DOMContentLoaded', () => {
    const STAR_WARS_COLLECTION = [
        { id: 'sw-col-1', title: 'The Empire Strikes Back', year: 1980, rating: 4.9, duration: '2 год 4 хв', img: 'img/sw-5.webp' },
        { id: 'sw-col-2', title: 'Star Wars: A New Hope', year: 1977, rating: 4.8, duration: '2 год 1 хв', img: 'img/sw-4.webp' },
        { id: 'sw-col-3', title: 'Return of the Jedi', year: 1983, rating: 4.7, duration: '2 год 11 хв', img: 'img/sw-6.webp' },
        { id: 'sw-col-4', title: 'Rogue One: A Star Wars Story', year: 2016, rating: 4.6, duration: '2 год 13 хв', img: 'img/rogue-one.webp' },
        { id: 'sw-col-5', title: 'Star Wars: Episode III', year: 2005, rating: 4.7, duration: '2 год 20 хв', img: 'img/sw-3.webp' },
        { id: 'sw-col-6', title: 'Star Wars: The Force Awakens', year: 2015, rating: 4.5, duration: '2 год 16 хв', img: 'img/sw-7.webp' },
        { id: 'sw-col-7', title: 'Solo: A Star Wars Story', year: 2018, rating: 4.2, duration: '2 год 15 хв', img: 'img/solo.webp' },
        { id: 'sw-col-8', title: 'Star Wars: The Last Jedi', year: 2017, rating: 4.3, duration: '2 год 32 хв', img: 'img/sw-8.webp' },
        { id: 'sw-col-9', title: 'Star Wars: Episode II', year: 2002, rating: 4.2, duration: '2 год 22 хв', img: 'img/sw-2.webp' },
        { id: 'sw-col-10', title: 'Star Wars: Episode I', year: 1999, rating: 4.6, duration: '2 год 16 хв', img: 'img/sw-1.webp' },
        { id: 'sw-col-11', title: 'Star Wars: The Rise of Skywalker', year: 2019, rating: 4.1, duration: '2 год 22 хв', img: 'img/sw-9.webp' },
        { id: 'sw-col-12', title: 'Star Wars: The Clone Wars', year: 2008, rating: 4.4, duration: '1 год 28 хв', img: 'img/sw-clone-wars.webp' },
        { id: 'sw-col-13', title: 'The Mandalorian and Grogu', year: 2026, rating: 4.7, duration: '2 год 12 хв', img: 'img/mandalorian.webp' }
    ];

    window.FF_EXTRA_TITLES = window.FF_EXTRA_TITLES || {};
    STAR_WARS_COLLECTION.forEach(m => {
        window.FF_EXTRA_TITLES[m.id] = m.title;
    });

    let currentCollectionMovies = [...STAR_WARS_COLLECTION];

    function renderCollectionMovies(list) {
        const grid = document.getElementById('collectionPostersGrid');
        if (!grid) return;

        grid.innerHTML = list.map(movie => `
            <div class="poster-card" data-id="${movie.id}">
                ${typeof createActionButtons === 'function' ? createActionButtons(movie.id, movie.title) : ''}
                <div class="poster-card-media">
                    <img src="${movie.img}" alt="${movie.title}">
                    <span class="poster-duration">${movie.duration}</span>
                </div>
            </div>
        `).join('');
    }

    if (typeof renderFiltersPanel === 'function') {
        renderFiltersPanel('collectionFiltersBody');
    }

    if (typeof renderSortDropdown === 'function') {
        renderSortDropdown('collectionSortContainer', {
            dropdownId: 'collectionSortDropdown',
            buttonId: 'collectionSortBtn',
            menuId: 'collectionSortMenu'
        });
    }

    if (typeof initSortDropdown === 'function') {
        initSortDropdown({
            dropdownId: 'collectionSortDropdown',
            buttonId: 'collectionSortBtn',
            menuId: 'collectionSortMenu',
            getItems: () => currentCollectionMovies,
            onSorted: (sorted) => {
                currentCollectionMovies = sorted;
                renderCollectionMovies(currentCollectionMovies);
            }
        });
    }

    renderCollectionMovies(currentCollectionMovies);
});