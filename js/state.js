import { movies } from './data.js';

class State {
    constructor() {
        this.movies = movies;
        // Load user ratings from localStorage
        this.userRatings = JSON.parse(localStorage.getItem('userRatings') || '{}');
        this.searchQuery = '';
        this.selectedGenre = '';
        this.selectedYear = '';
        this.listeners = [];
    }

    getFilteredMovies() {
        return this.movies.filter(movie => {
            const matchesSearch = movie.title.toLowerCase().includes(this.searchQuery.toLowerCase());
            const matchesGenre = this.selectedGenre === '' || movie.genre.includes(this.selectedGenre);
            const matchesYear = this.selectedYear === '' || movie.year.toString() === this.selectedYear;
            return matchesSearch && matchesGenre && matchesYear;
        });
    }

    getAllGenres() {
        const genres = new Set();
        this.movies.forEach(movie => movie.genre.forEach(g => genres.add(g)));
        return Array.from(genres).sort();
    }

    getAllYears() {
        const years = new Set();
        this.movies.forEach(movie => years.add(movie.year));
        return Array.from(years).sort((a, b) => b - a); // Descending
    }

    setSearchQuery(query) {
        this.searchQuery = query;
        this.notify();
    }

    setFilter(type, value) {
        if (type === 'genre') this.selectedGenre = value;
        if (type === 'year') this.selectedYear = value;
        this.notify();
    }

    setRating(movieId, rating) {
        this.userRatings[movieId] = rating;
        localStorage.setItem('userRatings', JSON.stringify(this.userRatings));
        this.notify();
    }

    getUserRating(movieId) {
        return this.userRatings[movieId] || 0;
    }

    getAverageRating(movieId) {
        const movie = this.movies.find(m => m.id === movieId);
        if (!movie) return 0;

        // Simulate average: Original rating weighted with 10k votes + user's single vote.
        // For visual purposes, we'll just weight the user vote heavily if it exists so they see an impact!
        const userRating = this.getUserRating(movieId);
        if (userRating > 0) {
            // Just a simple calculation to show the rating changed
            return ((movie.rating * 10) + userRating) / 11;
        }
        return movie.rating;
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notify() {
        this.listeners.forEach(listener => listener());
    }
}

export const appState = new State();
