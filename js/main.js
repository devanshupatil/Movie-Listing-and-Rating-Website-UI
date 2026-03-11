import { appState } from './state.js';
import { renderHeader, renderMovieGrid, renderModal, getModalInnerHtml, renderFooter } from './ui.js';

const app = document.getElementById('app');

function initApp() {
    // Initial render structure
    app.innerHTML = `
    ${renderHeader()}
    <div id="mainContent" class="w-full">
      ${renderMovieGrid()}
    </div>
    ${renderFooter()}
    ${renderModal()}
  `;

    setupEventListeners();

    // Subscribe to state changes to re-render main content
    appState.subscribe(() => {
        // Only re-render the grid when state changes to preserve input focus
        document.getElementById('mainContent').innerHTML = renderMovieGrid();
        setupGridEventListeners();
    });
}

function setupEventListeners() {
    // Search and Filter Listeners
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const yearFilter = document.getElementById('yearFilter');

    searchInput.addEventListener('input', (e) => {
        appState.setSearchQuery(e.target.value);
    });

    genreFilter.addEventListener('change', (e) => {
        appState.setFilter('genre', e.target.value);
    });

    yearFilter.addEventListener('change', (e) => {
        appState.setFilter('year', e.target.value);
    });

    setupGridEventListeners();

    // Modal Close Listeners
    const modalBackdrop = document.getElementById('modalBackdrop');

    modalBackdrop.addEventListener('click', closeModal);

    // The close button is rendered dynamically initially, but we can bind to the static ID
    document.getElementById('closeModal').addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function setupGridEventListeners() {
    // Movie Card Click -> Open Modal
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.star-btn')) return;

            const movieId = parseInt(card.dataset.id);
            openModal(movieId);
        });
    });
}

function openModal(movieId) {
    const movie = appState.movies.find(m => m.id === movieId);
    if (!movie) return;

    const modal = document.getElementById('movieModal');
    const modalContent = document.getElementById('modalContent');
    const modalBody = document.getElementById('modalBody');

    // Inject content
    modalBody.innerHTML = getModalInnerHtml(movie);

    // Setup Star Rating Listeners inside modal
    setupStarListeners();

    // Show Modal
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    // Anim in
    requestAnimationFrame(() => {
        modal.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95');
        modalContent.classList.add('scale-100');
    });

    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('movieModal');
    const modalContent = document.getElementById('modalContent');

    modal.classList.add('opacity-0');
    modalContent.classList.remove('scale-100');
    modalContent.classList.add('scale-95');

    setTimeout(() => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
        // Clear inner html to stop videos/audio if any
        document.getElementById('modalBody').innerHTML = '';
    }, 300);
}

function setupStarListeners() {
    const starBtns = document.querySelectorAll('.star-btn');

    starBtns.forEach(btn => {
        const rating = parseInt(btn.dataset.rating);
        const movieId = parseInt(btn.dataset.movieId);

        // Hover Effects
        btn.addEventListener('mouseenter', () => {
            starBtns.forEach(sb => {
                const r = parseInt(sb.dataset.rating);
                if (r <= rating) {
                    sb.classList.remove('text-slate-600', 'text-amber-400');
                    sb.classList.add('text-brand-400', 'drop-shadow-[0_0_10px_rgba(167,139,250,0.8)]');
                } else {
                    sb.classList.remove('text-brand-400', 'text-amber-400', 'drop-shadow-[0_0_10px_rgba(167,139,250,0.8)]', 'drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]');
                    sb.classList.add('text-slate-600');
                }
            });
        });

        btn.addEventListener('mouseleave', () => {
            // Revert to actual state
            const currentRating = appState.getUserRating(movieId);
            starBtns.forEach(sb => {
                const r = parseInt(sb.dataset.rating);
                sb.classList.remove('text-brand-400', 'drop-shadow-[0_0_10px_rgba(167,139,250,0.8)]');

                if (r <= currentRating) {
                    sb.classList.add('text-amber-400', 'drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]');
                    sb.classList.remove('text-slate-600');
                } else {
                    sb.classList.add('text-slate-600');
                    sb.classList.remove('text-amber-400', 'drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]');
                }
            });
        });

        // Click to rate
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            appState.setRating(movieId, rating);

            // Update UI visually inside the modal immediately 
            const movie = appState.movies.find(m => m.id === movieId);
            const modalBody = document.getElementById('modalBody');
            modalBody.innerHTML = getModalInnerHtml(movie);
            // Re-attach listeners since HTML was replaced
            setupStarListeners();
        });
    });
}

// Boot the app
document.addEventListener('DOMContentLoaded', initApp);
