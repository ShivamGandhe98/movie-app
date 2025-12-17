// src/lib/api/tmdb.js
/**
 * TMDb API Service
 * Handles all API calls to The Movie Database (TMDb)
 * Provides functions to fetch movies, search, get details, and fetch genres
 */

import { env } from '$env/dynamic/public';

const API_KEY = env.VITE_TMDB_API_KEY || '80431ad1e67b3fc972d552a1c1edb94d';
const BASE_URL = env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

/**
 * Fetch popular movies with optional filters
 * @param {number} page - Page number for pagination
 * @param {Object} filters - Filter options (genre, year, rating)
 * @returns {Promise<Object>} - Response with movies array and pagination info
 */
export async function fetchPopularMovies(page = 1, filters = {}) {
	try {
		let url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&page=${page}&sort_by=popularity.desc`;
		
		// Apply filters
		if (filters.genre) {
			url += `&with_genres=${filters.genre}`;
		}
		
		if (filters.year) {
			url += `&primary_release_year=${filters.year}`;
		}
		
		if (filters.rating) {
			url += `&vote_average.gte=${filters.rating}`;
		}

		const response = await fetch(url);
		
		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}
		
		const data = await response.json();
		return data;
	} catch (error) {
		console.error('Error fetching popular movies:', error);
		throw error;
	}
}

/**
 * Search for movies by query
 * @param {string} query - Search query
 * @param {number} page - Page number for pagination
 * @returns {Promise<Object>} - Response with movies array and pagination info
 */
export async function searchMovies(query, page = 1) {
	try {
		const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`;
		
		const response = await fetch(url);
		
		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}
		
		const data = await response.json();
		return data;
	} catch (error) {
		console.error('Error searching movies:', error);
		throw error;
	}
}

/**
 * Fetch detailed information about a specific movie
 * @param {number} movieId - Movie ID
 * @returns {Promise<Object>} - Detailed movie object
 */
export async function fetchMovieDetails(movieId) {
	try {
		const url = `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos`;
		
		const response = await fetch(url);
		
		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}
		
		const data = await response.json();
		return data;
	} catch (error) {
		console.error('Error fetching movie details:', error);
		throw error;
	}
}

/**
 * Fetch all available genres
 * @returns {Promise<Array>} - Array of genre objects
 */
export async function fetchGenres() {
	try {
		const url = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`;
		
		const response = await fetch(url);
		
		if (!response.ok) {
			throw new Error(`API Error: ${response.status}`);
		}
		
		const data = await response.json();
		return data.genres;
	} catch (error) {
		console.error('Error fetching genres:', error);
		throw error;
	}
}

/**
 * Get the full URL for a movie poster image
 * @param {string} path - Poster path from API
 * @param {string} size - Image size (w200, w300, w500, original)
 * @returns {string} - Full image URL
 */
export function getImageUrl(path, size = 'w500') {
	if (!path) return '/placeholder-movie.png';
	return `${IMAGE_BASE_URL}/${size}${path}`;
}
