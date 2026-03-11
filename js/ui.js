import { appState } from './state.js';

export function renderHeader() {
    const genres = appState.getAllGenres();
    const years = appState.getAllYears();

    return `
    <header class="sticky top-0 z-50 glass-panel border-b border-slate-800/60 p-4 mb-8">
      <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <i class="ph-fill ph-film-strip text-4xl text-brand-500"></i>
          <h1 class="text-2xl font-outfit font-bold text-white tracking-tight">Stellar <span class="text-brand-400">Cinema</span></h1>
        </div>
        
        <div class="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div class="relative w-full sm:w-64">
            <i class="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              id="searchInput"
              placeholder="Search movies..." 
              value="${appState.searchQuery}"
              autocomplete="off"
              class="w-full bg-slate-800/50 border border-slate-700 text-slate-200 text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all placeholder:text-slate-500"
            />
          </div>
          
          <div class="relative w-full sm:w-40">
            <select id="genreFilter" class="w-full bg-slate-800/50 border border-slate-700 text-slate-200 text-sm rounded-full pl-4 pr-10 py-2 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 appearance-none cursor-pointer">
              <option value="">All Genres</option>
              ${genres.map(g => `<option value="${g}" ${appState.selectedGenre === g ? 'selected' : ''}>${g}</option>`).join('')}
            </select>
            <i class="ph ph-caret-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
          </div>

          <div class="relative w-full sm:w-32">
            <select id="yearFilter" class="w-full bg-slate-800/50 border border-slate-700 text-slate-200 text-sm rounded-full pl-4 pr-10 py-2 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 appearance-none cursor-pointer">
              <option value="">All Years</option>
              ${years.map(y => `<option value="${y}" ${appState.selectedYear === y.toString() ? 'selected' : ''}>${y}</option>`).join('')}
            </select>
            <i class="ph ph-caret-down absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"></i>
          </div>
        </div>
      </div>
    </header>
  `;
}

export function renderStars(rating, maxStars = 5, isInteractive = false, movieId = null) {
    let starsHtml = '';
    const userRating = movieId ? appState.getUserRating(movieId) : 0;

    for (let i = 1; i <= maxStars; i++) {
        const isFilled = i <= Math.round(rating);
        const starClass = isFilled
            ? (userRating > 0 ? "text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" : "text-amber-400")
            : "text-slate-600";

        if (isInteractive) {
            starsHtml += `<i class="ph-fill ph-star text-2xl cursor-pointer hover:scale-125 transition-transform duration-200 star-btn ${starClass} hover:text-amber-300" data-rating="${i}" data-movie-id="${movieId}"></i>`;
        } else {
            starsHtml += `<i class="ph-fill ph-star text-sm ${starClass}"></i>`;
        }
    }
    return `<div class="flex items-center gap-1">${starsHtml}</div>`;
}

export function renderMovieGrid() {
    const movies = appState.getFilteredMovies();

    if (movies.length === 0) {
        return `
      <div class="flex flex-col items-center justify-center p-12 text-center h-[50vh] animate-pulse">
        <i class="ph ph-film-slate text-7xl text-slate-700 mb-4"></i>
        <h3 class="text-2xl font-outfit font-medium text-slate-300">No movies found</h3>
        <p class="text-slate-500 mt-2">Try adjusting your search query or filters to find what you're looking for.</p>
      </div>
    `;
    }

    const gridHtml = movies.map((movie, index) => {
        const avgRating = appState.getAverageRating(movie.id);
        const userRating = appState.getUserRating(movie.id);
        // Staggered animation delay
        const delay = (index % 10) * 50;

        return `
      <div class="group relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-brand-500/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.15)] hover:-translate-y-2 cursor-pointer movie-card animate-[fadeIn_0.5s_ease-out_forwards]" style="opacity:0; animation-delay: ${delay}ms" data-id="${movie.id}">
        <div class="aspect-[2/3] w-full overflow-hidden relative">
          <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300"></div>
          
          <div class="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-full px-2.5 py-1.5 flex items-center gap-1.5 shadow-lg shadow-black/50 transition-transform group-hover:scale-110">
            <i class="ph-fill ph-star text-amber-400 text-sm drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]"></i>
            <span class="text-xs font-bold text-white">${avgRating.toFixed(1)}</span>
          </div>
          
          ${userRating > 0 ? `
            <div class="absolute top-3 left-3 bg-brand-500/90 backdrop-blur-sm shadow-[0_0_15px_rgba(139,92,246,0.6)] rounded-full px-2.5 py-1.5 flex items-center gap-1.5">
              <i class="ph-bold ph-check text-white text-[10px]"></i>
              <span class="text-[10px] font-bold text-white uppercase tracking-wider">Rated</span>
            </div>
          ` : ''}

          <div class="absolute bottom-0 left-0 right-0 p-5 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300 ease-out">
            <h3 class="text-xl font-outfit font-bold text-white leading-tight mb-2 group-hover:text-brand-300 transition-colors">${movie.title}</h3>
            <div class="flex items-center gap-2 text-xs font-medium text-slate-300 mb-3">
              <span class="bg-slate-800/80 px-2 py-0.5 rounded text-slate-300">${movie.year}</span>
              <span class="w-1 h-1 rounded-full bg-brand-500"></span>
              <span class="truncate text-slate-400">${movie.genre[0]}${movie.genre.length > 1 ? ', ' + movie.genre[1] : ''}</span>
            </div>
            <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 pb-1">
               <button class="w-full bg-white/10 hover:bg-brand-500/20 text-white text-sm font-semibold py-2 rounded-lg border border-white/10 backdrop-blur-sm transition-colors flex items-center justify-center gap-2">
                 View Details <i class="ph-bold ph-arrow-right"></i>
               </button>
            </div>
          </div>
        </div>
      </div>
    `;
    }).join('');

    return `
    <main class="max-w-7xl mx-auto px-4 pb-12 w-full flex-grow">
      <div class="mb-8 flex justify-between items-end">
        <h2 class="text-2xl font-outfit font-bold text-white border-l-4 border-brand-500 pl-4 tracking-tight">Trending Now</h2>
        <span class="text-sm font-medium text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full"><span class="text-brand-400 font-bold">${movies.length}</span> movies</span>
      </div>
      <style>
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      </style>
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 md:gap-7">
        ${gridHtml}
      </div>
    </main>
  `;
}

export function renderModal() {
    return `
    <div id="movieModal" class="fixed inset-0 z-[100] hidden items-center justify-center p-4 sm:p-6 opacity-0 transition-opacity duration-300">
      <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-md" id="modalBackdrop"></div>
      
      <div id="modalContent" class="relative w-full max-w-4xl bg-slate-900 rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] scale-95 transition-all duration-300 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        
        <!-- Close Button -->
        <button id="closeModal" class="absolute top-4 right-4 z-[101] bg-black/40 hover:bg-brand-500 text-white p-2.5 rounded-full backdrop-blur-md transition-all duration-200 border border-white/10 shadow-lg">
          <i class="ph-bold ph-x text-lg"></i>
        </button>

        <div id="modalBody" class="w-full flex flex-col md:flex-row h-full overflow-y-auto md:overflow-hidden"></div>
      </div>
    </div>
  `;
}

export function getModalInnerHtml(movie) {
    const avgRating = appState.getAverageRating(movie.id);
    const userRating = appState.getUserRating(movie.id);

    return `
    <div class="w-full md:w-[45%] shrink-0 relative aspect-[2/3] md:aspect-auto md:h-auto">
      <img src="${movie.poster}" alt="${movie.title}" class="w-full h-full object-cover">
      <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-900"></div>
    </div>
    
    <div class="w-full md:w-[55%] p-6 md:p-8 lg:p-10 flex flex-col md:overflow-y-auto">
      <div class="flex items-center gap-3 mb-4">
        <span class="px-3.5 py-1.5 bg-brand-500/10 text-brand-400 rounded-full text-xs font-bold uppercase tracking-widest border border-brand-500/20 shadow-[0_0_10px_rgba(139,92,246,0.1)]">${movie.year}</span>
        <span class="text-slate-400 text-sm font-medium tracking-wide">${movie.genre.join(', ')}</span>
      </div>
      
      <h2 class="text-3xl sm:text-4xl lg:text-5xl font-outfit font-bold text-white mb-6 leading-tight drop-shadow-lg">${movie.title}</h2>
      
      <div class="flex flex-wrap items-center gap-x-8 gap-y-4 mb-8 pb-8 border-b border-slate-800/80">
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-slate-500 uppercase font-bold tracking-widest">Global Rating</span>
          <div class="flex items-center gap-2.5">
            <span class="text-3xl font-outfit font-bold text-white">${avgRating.toFixed(1)}</span>
            <div class="flex flex-col gap-1">
              ${renderStars(avgRating, 5, false)}
              <span class="text-[10px] text-slate-500">Based on 10k+ reviews</span>
            </div>
          </div>
        </div>
        
        <div class="hidden sm:block w-px h-12 bg-slate-800/80"></div>
        
        <div class="flex flex-col gap-1">
          <span class="text-[11px] text-brand-400 uppercase font-bold tracking-widest flex items-center gap-1">Your Rating <i class="ph-fill ph-star"></i></span>
          <div class="flex items-center gap-1 rating-container p-2 bg-slate-950/50 rounded-xl border border-slate-800/80 shadow-inner">
            ${renderStars(userRating, 5, true, movie.id)}
          </div>
        </div>
      </div>

      <div class="mb-8">
        <h3 class="text-xs text-slate-500 uppercase font-bold tracking-widest mb-3">Synopsis</h3>
        <p class="text-slate-300 text-[15px] leading-relaxed font-light">${movie.description}</p>
      </div>
      
      <div class="mb-8 grid grid-cols-2 gap-6 bg-slate-950/30 p-5 rounded-2xl border border-slate-800/50">
        <div>
          <h3 class="text-[11px] text-slate-500 uppercase font-bold tracking-widest mb-2 flex items-center gap-1.5"><i class="ph-bold ph-video-camera"></i> Director</h3>
          <p class="text-slate-200 text-sm font-medium">${movie.director}</p>
        </div>
        <div>
          <h3 class="text-[11px] text-slate-500 uppercase font-bold tracking-widest mb-2 flex items-center gap-1.5"><i class="ph-bold ph-users"></i> Starring</h3>
          <p class="text-slate-200 text-sm font-medium leading-snug">${movie.cast.join(', ')}</p>
        </div>
      </div>

      <div class="mt-auto pt-4 md:pt-0">
        <button class="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] hover:-translate-y-1">
          <i class="ph-fill ph-play-circle text-2xl"></i>
          <span>Watch Official Trailer</span>
        </button>
      </div>
    </div>
  `;
}

export function renderFooter() {
    return `
    <footer class="mt-auto border-t border-slate-800/60 bg-slate-950/80 py-10 pb-12 mt-12">
      <div class="max-w-7xl mx-auto px-4 flex flex-col items-center">
        <div class="flex justify-center items-center gap-2.5 mb-5">
          <i class="ph-fill ph-film-strip text-3xl text-brand-500 drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]"></i>
          <span class="font-outfit font-bold text-2xl tracking-tight text-white mb-0.5">Stellar Cinema</span>
        </div>
        <p class="text-sm text-slate-400 font-light tracking-wide mb-6">Premium movie ratings UI constructed with Vanilla JavaScript & Tailwind CSS.</p>
        <div class="flex justify-center gap-6">
          <a href="#" class="text-slate-500 hover:text-white hover:-translate-y-1 transition-all"><i class="ph-fill ph-github-logo text-2xl"></i></a>
          <a href="#" class="text-slate-500 hover:text-[#1DA1F2] hover:-translate-y-1 transition-all"><i class="ph-fill ph-twitter-logo text-2xl"></i></a>
          <a href="#" class="text-slate-500 hover:text-brand-500 hover:-translate-y-1 transition-all"><i class="ph-fill ph-discord-logo text-2xl"></i></a>
        </div>
      </div>
    </footer>
  `;
}
