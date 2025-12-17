<!-- src/lib/components/MovieCard.svelte -->
<!--
	MovieCard Component
	Displays a movie card with poster, title, rating, and optional actions
	Uses slots for flexible content insertion
-->
<script>
	import { getImageUrl } from '$lib/api/tmdb.js';
	
	// Props
	export let movie;
	export let showRating = true;
</script>

<div class="movie-card">
	<div class="movie-poster">
		<img 
			src={getImageUrl(movie.poster_path, 'w300')} 
			alt={movie.title}
			loading="lazy"
		/>
		
		{#if showRating && movie.vote_average}
			<div class="rating">
				<span class="star">⭐</span>
				<span class="rating-value">{movie.vote_average.toFixed(1)}</span>
			</div>
		{/if}
	</div>
	
	<div class="movie-info">
		<h3 class="movie-title">{movie.title}</h3>
		
		{#if movie.release_date}
			<p class="release-year">
				{new Date(movie.release_date).getFullYear()}
			</p>
		{/if}
		
		<!-- Slot for additional content (e.g., buttons, extra info) -->
		<div class="movie-actions">
			<slot name="actions" />
		</div>
	</div>
</div>

<style>
	.movie-card {
		background: white;
		border-radius: 8px;
		overflow: hidden;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		transition: transform 0.2s, box-shadow 0.2s;
		cursor: pointer;
		height: 100%;
		display: flex;
		flex-direction: column;
	}

	.movie-card:hover {
		transform: translateY(-4px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	}

	.movie-poster {
		position: relative;
		width: 100%;
		padding-top: 150%; /* 2:3 aspect ratio */
		overflow: hidden;
		background: #f0f0f0;
	}

	.movie-poster img {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.rating {
		position: absolute;
		top: 8px;
		right: 8px;
		background: rgba(0, 0, 0, 0.75);
		color: white;
		padding: 4px 8px;
		border-radius: 4px;
		display: flex;
		align-items: center;
		gap: 4px;
		font-size: 14px;
		font-weight: bold;
	}

	.star {
		font-size: 16px;
	}

	.movie-info {
		padding: 12px;
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.movie-title {
		margin: 0 0 4px 0;
		font-size: 16px;
		font-weight: 600;
		color: #1a1a1a;
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.release-year {
		margin: 0 0 8px 0;
		font-size: 14px;
		color: #666;
	}

	.movie-actions {
		margin-top: auto;
	}
</style>
