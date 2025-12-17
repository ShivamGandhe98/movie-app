<!-- src/routes/watchlist/+page.svelte -->
<!--
	Watchlist Page
	Displays the user's saved movies
	Demonstrates store usage and conditional rendering
-->
<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { authStore } from '$lib/stores/auth.js';
	import { watchlistStore } from '$lib/stores/watchlist.js';
	import MovieCard from '$lib/components/MovieCard.svelte';
	
	$: isAuthenticated = $authStore.isAuthenticated;
	$: watchlist = $watchlistStore;
	
	/**
	 * Check authentication on mount
	 */
	onMount(() => {
		if (!isAuthenticated) {
			goto('/login');
		}
	});
	
	/**
	 * Navigate to movie details
	 */
	function viewMovieDetails(movieId) {
		goto(`/movie/${movieId}`);
	}
	
	/**
	 * Remove movie from watchlist
	 */
	function removeFromWatchlist(movieId) {
		watchlistStore.removeMovie(movieId);
	}
	
	/**
	 * Clear entire watchlist
	 */
	function clearWatchlist() {
		if (confirm('Are you sure you want to clear your entire watchlist?')) {
			watchlistStore.clear();
		}
	}
</script>

<svelte:head>
	<title>My Watchlist - MovieHub</title>
</svelte:head>

<div class="watchlist-page">
	<div class="page-header">
		<h1>My Watchlist</h1>
		<p class="subtitle">
			{watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'} saved
		</p>
		
		{#if watchlist.length > 0}
			<button class="btn-clear" on:click={clearWatchlist}>
				Clear Watchlist
			</button>
		{/if}
	</div>
	
	{#if !isAuthenticated}
		<div class="auth-message">
			<p>Please <a href="/login">log in</a> to view your watchlist.</p>
		</div>
	{:else if watchlist.length === 0}
		<div class="empty-state">
			<div class="empty-icon">🎬</div>
			<h2>Your watchlist is empty</h2>
			<p>Start adding movies to your watchlist to see them here!</p>
			<a href="/" class="btn-browse">Browse Movies</a>
		</div>
	{:else}
		<div class="movies-grid">
			{#each watchlist as movie (movie.id)}
				<MovieCard {movie}>
					<div slot="actions" class="card-actions">
						<button 
							class="btn-view" 
							on:click={() => viewMovieDetails(movie.id)}
						>
							View Details
						</button>
						<button 
							class="btn-remove" 
							on:click={() => removeFromWatchlist(movie.id)}
						>
							Remove
						</button>
					</div>
				</MovieCard>
			{/each}
		</div>
	{/if}
</div>

<style>
	.watchlist-page {
		max-width: 1200px;
		margin: 0 auto;
	}

	.page-header {
		text-align: center;
		margin-bottom: 40px;
	}

	.page-header h1 {
		font-size: 48px;
		margin: 0 0 8px 0;
		color: #1a1a1a;
	}

	.subtitle {
		font-size: 18px;
		color: #666;
		margin: 0 0 20px 0;
	}

	.btn-clear {
		padding: 10px 20px;
		background: #dc3545;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-clear:hover {
		background: #c82333;
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(220, 53, 69, 0.4);
	}

	.auth-message {
		text-align: center;
		padding: 60px 20px;
		font-size: 18px;
	}

	.auth-message a {
		color: #667eea;
		text-decoration: none;
		font-weight: 600;
	}

	.auth-message a:hover {
		text-decoration: underline;
	}

	.empty-state {
		text-align: center;
		padding: 80px 20px;
	}

	.empty-icon {
		font-size: 80px;
		margin-bottom: 20px;
	}

	.empty-state h2 {
		font-size: 32px;
		margin: 0 0 12px 0;
		color: #1a1a1a;
	}

	.empty-state p {
		font-size: 18px;
		color: #666;
		margin: 0 0 32px 0;
	}

	.btn-browse {
		display: inline-block;
		padding: 14px 32px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		text-decoration: none;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 600;
		transition: all 0.2s;
	}

	.btn-browse:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
	}

	.movies-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 24px;
	}

	.card-actions {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.btn-view,
	.btn-remove {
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

	.btn-remove {
		background: white;
		color: #dc3545;
		border: 2px solid #dc3545;
	}

	.btn-remove:hover {
		background: #dc3545;
		color: white;
	}

	/* Mobile responsiveness */
	@media (max-width: 768px) {
		.page-header h1 {
			font-size: 32px;
		}

		.movies-grid {
			grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
			gap: 16px;
		}
	}
</style>
