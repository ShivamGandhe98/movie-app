// src/lib/stores/watchlist.js
/**
 * Watchlist Store
 * Manages the user's movie watchlist with localStorage persistence
 * Allows adding and removing movies from the watchlist
 */

import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/**
 * Create watchlist store with localStorage persistence
 */
function createWatchlistStore() {
	// Initialize watchlist from localStorage
	let initialWatchlist = [];
	
	if (browser) {
		const storedWatchlist = localStorage.getItem('watchlist');
		if (storedWatchlist) {
			try {
				initialWatchlist = JSON.parse(storedWatchlist);
			} catch (e) {
				console.error('Error parsing watchlist:', e);
			}
		}
	}

	const { subscribe, set, update } = writable(initialWatchlist);

	return {
		subscribe,
		
		/**
		 * Add a movie to the watchlist
		 * @param {Object} movie - Movie object to add
		 */
		addMovie: (movie) => {
			update(list => {
				// Check if movie already exists
				if (list.find(m => m.id === movie.id)) {
					return list;
				}
				
				const newList = [...list, movie];
				
				if (browser) {
					localStorage.setItem('watchlist', JSON.stringify(newList));
				}
				
				return newList;
			});
		},

		/**
		 * Remove a movie from the watchlist
		 * @param {number} movieId - ID of the movie to remove
		 */
		removeMovie: (movieId) => {
			update(list => {
				const newList = list.filter(m => m.id !== movieId);
				
				if (browser) {
					localStorage.setItem('watchlist', JSON.stringify(newList));
				}
				
				return newList;
			});
		},

		/**
		 * Check if a movie is in the watchlist
		 * @param {number} movieId - ID of the movie to check
		 * @param {Array} currentList - Current watchlist array
		 * @returns {boolean} - True if movie is in watchlist
		 */
		isInWatchlist: (movieId, currentList) => {
			return currentList.some(m => m.id === movieId);
		},

		/**
		 * Clear the entire watchlist
		 */
		clear: () => {
			set([]);
			if (browser) {
				localStorage.setItem('watchlist', JSON.stringify([]));
			}
		}
	};
}

export const watchlistStore = createWatchlistStore();
