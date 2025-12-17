<!-- src/routes/+page.svelte -->
<!--
	Home Page
	Displays popular movies with search and filter functionality
	Demonstrates async/await, stores, and component composition
-->
<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import MovieCard from '$lib/components/MovieCard.svelte';
	import SearchBar from '$lib/components/SearchBar.svelte';
	import FilterPanel from '$lib/components/FilterPanel.svelte';
	import { fetchPopularMovies, searchMovies } from '$lib/api/tmdb.js';
	import { watchlistStore } from '$lib/stores/watchlist.js';
	import { authStore } from '$lib/stores/auth.js';
	
	// State variables
	let movies = [];
	let loading = false;
	let error = null;
	let searchQuery = '';
	let currentPage = 1;
	let totalPages = 1;
	
	// Filter state with two-way binding
	let selectedGenre = '';
	let selectedYear = '';
	let selectedRating = '';
	
	// Subscribe to stores
	$: isAuthenticated = $authStore.isAuthenticated;
	$: watchlist = $watchlistStore;
	
	/**
	 * Load movies on component mount and when filters change
	 */
	onMount(() => {
		loadMovies();
	});
	
	/**
	 * Fetch movies based on current state (search or filtered)
	 */
	async function loadMovies() {
		loading = true;
		error = null;
		
		try {
			let response;
			
			if (searchQuery) {
				// Search mode
				response = await searchMovies(searchQuery, currentPage);
			} else {
				// Browse mode with filters
				const filters = {
					genre: selectedGenre,
					year: selectedYear,
					rating: selectedRating
				};
				response = await fetchPopularMovies(currentPage, filters);
			}
			
			movies = response.results;
			totalPages = response.total_pages;
		} catch (err) {
			error = 'Failed to load movies. Please check your API key and try again.';
			console.error(err);
		} finally {
			loading = false;
		}
	}
	
	/**
	 * Handle search submission
	 */
	function handleSearch(event) {
		searchQuery = event.detail;
		currentPage = 1;
		loadMovies();
	}
	
	/**
	 * Handle filter changes
	 */
	function handleFilter(event) {
		const filters = event.detail;
		selectedGenre = filters.genre;
		selectedYear = filters.year;
		selectedRating = filters.rating;
		searchQuery = ''; // Clear search when filtering
		currentPage = 1;
		loadMovies();
	}
	
	/**
	 * Navigate to movie details page
	 */
	function viewMovieDetails(movieId) {
		goto(`/movie/${movieId}`);
	}
	
	/**
	 * Add movie to watchlist
	 */
	function addToWatchlist(movie) {
		if (!isAuthenticated) {
			goto('/login');
			return;
		}
		watchlistStore.addMovie(movie);
	}
	
	/**
	 * Remove movie from watchlist
	 */
	function removeFromWatchlist(movieId) {
		watchlistStore.removeMovie(movieId);
	}
	
	/**
	 * Check if movie is in watchlist
	 */
	function isInWatchlist(movieId) {
		return watchlistStore.isInWatchlist(movieId, watchlist);
	}
	
	/**
	 * Pagination handlers
	 */
	function nextPage() {
		if (currentPage < totalPages) {
			currentPage++;
			loadMovies();
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}
	
	function prevPage() {
		if (currentPage > 1) {
			currentPage--;
			loadMovies();
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	}
</script>

<svelte:head>
	<title>MovieHub - Discover Movies</title>
</svelte:head>

<div class="home-page">
	<section class="hero">
		<h1>Discover Movies</h1>
		<p>Search and explore thousands of movies</p>
		
		<div class="search-container">
			<SearchBar bind:value={searchQuery} on:search={handleSearch} />
		</div>
	</section>
	
	{#if !searchQuery}
		<FilterPanel
			bind:selectedGenre
			bind:selectedYear
			bind:selectedRating
			on:filter={handleFilter}
		/>
	{/if}
	
	{#if loading}
		<div class="loading">
			<div class="spinner"></div>
			<p>Loading movies...</p>
		</div>
	{:else if error}
		<div class="error">
			<p>{error}</p>
		</div>
	{:else if movies.length === 0}
		<div class="no-results">
			<p>No movies found. Try adjusting your search or filters.</p>
		</div>
	{:else}
		<div class="movies-grid">
			{#each movies as movie (movie.id)}
				<MovieCard {movie}>
					<div slot="actions" class="card-actions">
						<button 
							class="btn-view" 
							on:click={() => viewMovieDetails(movie.id)}
						>
							View Details
						</button>
						
						{#if isInWatchlist(movie.id)}
							<button 
								class="btn-watchlist active" 
								on:click|stopPropagation={() => removeFromWatchlist(movie.id)}
								title="Remove from watchlist"
							>
								✓ In Watchlist
							</button>
						{:else}
							<button 
								class="btn-watchlist" 
								on:click|stopPropagation={() => addToWatchlist(movie)}
								title="Add to watchlist"
							>
								+ Watchlist
							</button>
						{/if}
					</div>
				</MovieCard>
			{/each}
		</div>
		
		<div class="pagination">
			<button 
				class="btn-pagination" 
				on:click={prevPage} 
				disabled={currentPage === 1}
			>
				← Previous
			</button>
			
			<span class="page-info">
				Page {currentPage} of {totalPages}
			</span>
			
			<button 
				class="btn-pagination" 
				on:click={nextPage} 
				disabled={currentPage === totalPages}
			>
				Next →
			</button>
		</div>
	{/if}
</div>

<style>
	.home-page {
		max-width: 1200px;
		margin: 0 auto;
	}

	.hero {
		text-align: center;
		margin-bottom: 40px;
	}

	.hero h1 {
		font-size: 48px;
		margin: 0 0 12px 0;
		color: #1a1a1a;
	}

	.hero p {
		font-size: 20px;
		color: #666;
		margin: 0 0 32px 0;
	}

	.search-container {
		max-width: 600px;
		margin: 0 auto;
	}

	.movies-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 24px;
		margin-bottom: 32px;
	}

	.card-actions {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.btn-view,
	.btn-watchlist {
		padding: 8px 16px;
		border: none;
		border-radius: 4px;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-view {
		background: #007bff;
		color: white;
	}

	.btn-view:hover {
		background: #0056b3;
		transform: translateY(-2px);
	}

	.btn-watchlist {
		background: white;
		color: #28a745;
		border: 2px solid #28a745;
	}

	.btn-watchlist:hover {
		background: #28a745;
		color: white;
	}

	.btn-watchlist.active {
		background: #28a745;
		color: white;
	}

	.loading,
	.error,
	.no-results {
		text-align: center;
		padding: 60px 20px;
	}

	.spinner {
		width: 50px;
		height: 50px;
		border: 4px solid #f3f3f3;
		border-top: 4px solid #667eea;
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin: 0 auto 20px;
	}

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	.error {
		color: #dc3545;
	}

	.pagination {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 20px;
		margin: 40px 0;
	}

	.btn-pagination {
		padding: 10px 20px;
		background: #667eea;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-pagination:hover:not(:disabled) {
		background: #5568d3;
		transform: translateY(-2px);
	}

	.btn-pagination:disabled {
		background: #ccc;
		cursor: not-allowed;
		opacity: 0.6;
	}

	.page-info {
		font-size: 16px;
		color: #666;
	}

	/* Mobile responsiveness */
	@media (max-width: 768px) {
		.hero h1 {
			font-size: 32px;
		}

		.hero p {
			font-size: 16px;
		}

		.movies-grid {
			grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
			gap: 16px;
		}
	}
</style>
