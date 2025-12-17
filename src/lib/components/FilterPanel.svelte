<!-- src/lib/components/FilterPanel.svelte -->
<!--
	FilterPanel Component
	Provides filtering options for movies by genre, year, and rating
	Demonstrates two-way binding with multiple form controls
-->
<script>
	import { createEventDispatcher, onMount } from 'svelte';
	import { fetchGenres } from '$lib/api/tmdb.js';
	
	const dispatch = createEventDispatcher();
	
	// Filter values with two-way binding
	export let selectedGenre = '';
	export let selectedYear = '';
	export let selectedRating = '';
	
	let genres = [];
	let isExpanded = false;
	
	// Generate year options (last 30 years)
	const currentYear = new Date().getFullYear();
	const years = Array.from({ length: 30 }, (_, i) => currentYear - i);
	
	// Rating options
	const ratings = [
		{ value: '', label: 'All Ratings' },
		{ value: '7', label: '7+ ⭐' },
		{ value: '8', label: '8+ ⭐⭐' },
		{ value: '9', label: '9+ ⭐⭐⭐' }
	];
	
	/**
	 * Fetch available genres on component mount
	 */
	onMount(async () => {
		try {
			genres = await fetchGenres();
		} catch (error) {
			console.error('Failed to fetch genres:', error);
		}
	});
	
	/**
	 * Apply filters and notify parent component
	 */
	function applyFilters() {
		dispatch('filter', {
			genre: selectedGenre,
			year: selectedYear,
			rating: selectedRating
		});
	}
	
	/**
	 * Clear all filters
	 */
	function clearFilters() {
		selectedGenre = '';
		selectedYear = '';
		selectedRating = '';
		applyFilters();
	}
	
	/**
	 * Toggle filter panel expansion on mobile
	 */
	function toggleExpanded() {
		isExpanded = !isExpanded;
	}
</script>

<div class="filter-panel" class:expanded={isExpanded}>
	<button class="toggle-filters" on:click={toggleExpanded}>
		{isExpanded ? '▲' : '▼'} Filters
	</button>
	
	<div class="filter-content">
		<div class="filter-group">
			<label for="genre">Genre</label>
			<select 
				id="genre" 
				bind:value={selectedGenre} 
				on:change={applyFilters}
			>
				<option value="">All Genres</option>
				{#each genres as genre}
					<option value={genre.id}>{genre.name}</option>
				{/each}
			</select>
		</div>
		
		<div class="filter-group">
			<label for="year">Year</label>
			<select 
				id="year" 
				bind:value={selectedYear} 
				on:change={applyFilters}
			>
				<option value="">All Years</option>
				{#each years as year}
					<option value={year}>{year}</option>
				{/each}
			</select>
		</div>
		
		<div class="filter-group">
			<label for="rating">Rating</label>
			<select 
				id="rating" 
				bind:value={selectedRating} 
				on:change={applyFilters}
			>
				{#each ratings as rating}
					<option value={rating.value}>{rating.label}</option>
				{/each}
			</select>
		</div>
		
		<div class="filter-actions">
			<button class="clear-button" on:click={clearFilters}>
				Clear Filters
			</button>
		</div>
	</div>
</div>

<style>
	.filter-panel {
		background: white;
		border-radius: 8px;
		padding: 16px;
		margin-bottom: 24px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.toggle-filters {
		display: none;
		width: 100%;
		padding: 12px;
		background: #007bff;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
		cursor: pointer;
		margin-bottom: 12px;
	}

	.filter-content {
		display: flex;
		gap: 16px;
		align-items: flex-end;
		flex-wrap: wrap;
	}

	.filter-group {
		flex: 1;
		min-width: 150px;
	}

	.filter-group label {
		display: block;
		margin-bottom: 4px;
		font-weight: 500;
		color: #333;
		font-size: 14px;
	}

	.filter-group select {
		width: 100%;
		padding: 8px 12px;
		border: 1px solid #ddd;
		border-radius: 4px;
		font-size: 14px;
		background: white;
		cursor: pointer;
	}

	.filter-group select:focus {
		outline: none;
		border-color: #007bff;
		box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
	}

	.filter-actions {
		flex-shrink: 0;
	}

	.clear-button {
		padding: 8px 16px;
		background: #6c757d;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 14px;
		cursor: pointer;
		transition: background 0.2s;
	}

	.clear-button:hover {
		background: #5a6268;
	}

	/* Mobile responsiveness */
	@media (max-width: 768px) {
		.toggle-filters {
			display: block;
		}

		.filter-content {
			display: none;
		}

		.filter-panel.expanded .filter-content {
			display: flex;
			flex-direction: column;
		}

		.filter-panel.expanded .filter-group {
			width: 100%;
		}

		.filter-actions {
			width: 100%;
		}

		.clear-button {
			width: 100%;
		}
	}
</style>
