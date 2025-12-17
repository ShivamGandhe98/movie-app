<!-- src/routes/movie/[id]/+page.svelte -->
<!--
	Movie Details Page
	Displays detailed information about a specific movie
	Demonstrates async/await and dynamic routing
-->
<script>
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { fetchMovieDetails, getImageUrl } from '$lib/api/tmdb.js';
	import { watchlistStore } from '$lib/stores/watchlist.js';
	import { authStore } from '$lib/stores/auth.js';
	
	// Get movie ID from route params
	$: movieId = $page.params.id;
	
	let movie = null;
	let loading = true;
	let error = null;
	
	// Subscribe to stores
	$: isAuthenticated = $authStore.isAuthenticated;
	$: watchlist = $watchlistStore;
	$: isInWatchlist = movie && watchlistStore.isInWatchlist(movie.id, watchlist);
	
	/**
	 * Load movie details when component mounts or movieId changes
	 */
	onMount(() => {
		loadMovieDetails();
	});
	
	$: if (movieId) {
		loadMovieDetails();
	}
	
	/**
	 * Fetch detailed movie information
	 */
	async function loadMovieDetails() {
		loading = true;
		error = null;
		
		try {
			movie = await fetchMovieDetails(movieId);
		} catch (err) {
			error = 'Failed to load movie details. Please try again.';
			console.error(err);
		} finally {
			loading = false;
		}
	}
	
	/**
	 * Toggle movie in watchlist
	 */
	function toggleWatchlist() {
		if (!isAuthenticated) {
			goto('/login');
			return;
		}
		
		if (isInWatchlist) {
			watchlistStore.removeMovie(movie.id);
		} else {
			watchlistStore.addMovie({
				id: movie.id,
				title: movie.title,
				poster_path: movie.poster_path,
				release_date: movie.release_date,
				vote_average: movie.vote_average
			});
		}
	}
	
	/**
	 * Format runtime to hours and minutes
	 */
	function formatRuntime(minutes) {
		if (!minutes) return 'N/A';
		const hours = Math.floor(minutes / 60);
		const mins = minutes % 60;
		return `${hours}h ${mins}m`;
	}
	
	/**
	 * Format currency
	 */
	function formatCurrency(amount) {
		if (!amount) return 'N/A';
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 0
		}).format(amount);
	}
</script>

<svelte:head>
	<title>{movie ? `${movie.title} - MovieHub` : 'Loading...'}</title>
</svelte:head>

<div class="movie-details">
	{#if loading}
		<div class="loading">
			<div class="spinner"></div>
			<p>Loading movie details...</p>
		</div>
	{:else if error}
		<div class="error">
			<p>{error}</p>
			<button class="btn-back" on:click={() => goto('/')}>
				← Back to Home
			</button>
		</div>
	{:else if movie}
		<div class="back-button">
			<button on:click={() => goto('/')}>← Back to Movies</button>
		</div>
		
		<div class="movie-header" style="background-image: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url({getImageUrl(movie.backdrop_path, 'original')})">
			<div class="header-content">
				<div class="poster">
					<img src={getImageUrl(movie.poster_path, 'w500')} alt={movie.title} />
				</div>
				
				<div class="header-info">
					<h1>{movie.title}</h1>
					
					{#if movie.tagline}
						<p class="tagline">{movie.tagline}</p>
					{/if}
					
					<div class="meta-info">
						<span class="rating">
							⭐ {movie.vote_average.toFixed(1)}/10
						</span>
						<span class="separator">•</span>
						<span>{new Date(movie.release_date).getFullYear()}</span>
						<span class="separator">•</span>
						<span>{formatRuntime(movie.runtime)}</span>
					</div>
					
					<div class="genres">
						{#each movie.genres as genre}
							<span class="genre-tag">{genre.name}</span>
						{/each}
					</div>
					
					<button 
						class="btn-watchlist-large" 
						class:active={isInWatchlist}
						on:click={toggleWatchlist}
					>
						{isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
					</button>
				</div>
			</div>
		</div>
		
		<div class="movie-body">
			<section class="overview-section">
				<h2>Overview</h2>
				<p>{movie.overview}</p>
			</section>
			
			<div class="info-grid">
				<div class="info-card">
					<h3>Status</h3>
					<p>{movie.status}</p>
				</div>
				
				<div class="info-card">
					<h3>Original Language</h3>
					<p>{movie.original_language.toUpperCase()}</p>
				</div>
				
				<div class="info-card">
					<h3>Budget</h3>
					<p>{formatCurrency(movie.budget)}</p>
				</div>
				
				<div class="info-card">
					<h3>Revenue</h3>
					<p>{formatCurrency(movie.revenue)}</p>
				</div>
			</div>
			
			{#if movie.credits && movie.credits.cast && movie.credits.cast.length > 0}
				<section class="cast-section">
					<h2>Top Cast</h2>
					<div class="cast-grid">
						{#each movie.credits.cast.slice(0, 6) as actor}
							<div class="cast-card">
								<img 
									src={getImageUrl(actor.profile_path, 'w200')} 
									alt={actor.name}
								/>
								<h4>{actor.name}</h4>
								<p>{actor.character}</p>
							</div>
						{/each}
					</div>
				</section>
			{/if}
			
			{#if movie.videos && movie.videos.results && movie.videos.results.length > 0}
				{@const trailer = movie.videos.results.find(v => v.type === 'Trailer' && v.site === 'YouTube')}
				{#if trailer}
					<section class="trailer-section">
						<h2>Trailer</h2>
						<div class="trailer-container">
							<iframe
								src={`https://www.youtube.com/embed/${trailer.key}`}
								title="Movie Trailer"
								frameborder="0"
								allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
								allowfullscreen
							></iframe>
						</div>
					</section>
				{/if}
			{/if}
		</div>
	{/if}
</div>

<style>
	.movie-details {
		min-height: 100vh;
	}

	.back-button {
		margin-bottom: 20px;
	}

	.back-button button {
		padding: 10px 20px;
		background: #667eea;
		color: white;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 16px;
		transition: all 0.2s;
	}

	.back-button button:hover {
		background: #5568d3;
	}

	.movie-header {
		background-size: cover;
		background-position: center;
		padding: 60px 20px;
		border-radius: 8px;
		margin-bottom: 40px;
	}

	.header-content {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		gap: 40px;
		align-items: flex-start;
	}

	.poster img {
		width: 300px;
		border-radius: 8px;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
	}

	.header-info {
		flex: 1;
		color: white;
	}

	.header-info h1 {
		font-size: 48px;
		margin: 0 0 8px 0;
	}

	.tagline {
		font-size: 20px;
		font-style: italic;
		opacity: 0.9;
		margin: 0 0 20px 0;
	}

	.meta-info {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 18px;
		margin-bottom: 20px;
	}

	.rating {
		background: rgba(255, 255, 255, 0.2);
		padding: 4px 12px;
		border-radius: 4px;
	}

	.separator {
		opacity: 0.5;
	}

	.genres {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 24px;
	}

	.genre-tag {
		background: rgba(255, 255, 255, 0.2);
		padding: 6px 16px;
		border-radius: 20px;
		font-size: 14px;
	}

	.btn-watchlist-large {
		padding: 14px 32px;
		background: #28a745;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 18px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-watchlist-large:hover {
		background: #218838;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(40, 167, 69, 0.4);
	}

	.btn-watchlist-large.active {
		background: #dc3545;
	}

	.btn-watchlist-large.active:hover {
		background: #c82333;
	}

	.movie-body {
		max-width: 1200px;
		margin: 0 auto;
	}

	.overview-section {
		margin-bottom: 40px;
	}

	.overview-section h2 {
		font-size: 32px;
		margin-bottom: 16px;
	}

	.overview-section p {
		font-size: 18px;
		line-height: 1.6;
		color: #333;
	}

	.info-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 20px;
		margin-bottom: 40px;
	}

	.info-card {
		background: white;
		padding: 20px;
		border-radius: 8px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.info-card h3 {
		font-size: 14px;
		text-transform: uppercase;
		color: #666;
		margin: 0 0 8px 0;
	}

	.info-card p {
		font-size: 20px;
		font-weight: 600;
		margin: 0;
	}

	.cast-section,
	.trailer-section {
		margin-bottom: 40px;
	}

	.cast-section h2,
	.trailer-section h2 {
		font-size: 32px;
		margin-bottom: 20px;
	}

	.cast-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 20px;
	}

	.cast-card {
		background: white;
		border-radius: 8px;
		overflow: hidden;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		text-align: center;
	}

	.cast-card img {
		width: 100%;
		height: 200px;
		object-fit: cover;
	}

	.cast-card h4 {
		margin: 12px 8px 4px;
		font-size: 16px;
	}

	.cast-card p {
		margin: 0 8px 12px;
		font-size: 14px;
		color: #666;
	}

	.trailer-container {
		position: relative;
		padding-bottom: 56.25%; /* 16:9 aspect ratio */
		height: 0;
		overflow: hidden;
		border-radius: 8px;
	}

	.trailer-container iframe {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
	}

	.loading,
	.error {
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

	.btn-back {
		margin-top: 20px;
		padding: 10px 20px;
		background: #667eea;
		color: white;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 16px;
	}

	/* Mobile responsiveness */
	@media (max-width: 768px) {
		.header-content {
			flex-direction: column;
			align-items: center;
			text-align: center;
		}

		.poster img {
			width: 200px;
		}

		.header-info h1 {
			font-size: 32px;
		}

		.meta-info {
			flex-wrap: wrap;
			justify-content: center;
		}

		.genres {
			justify-content: center;
		}
	}
</style>
