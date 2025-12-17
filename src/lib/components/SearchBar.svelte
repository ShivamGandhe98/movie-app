<!-- src/lib/components/SearchBar.svelte -->
<!--
	SearchBar Component
	Provides a search input with real-time binding
	Demonstrates Svelte's two-way binding feature
-->
<script>
	import { createEventDispatcher } from 'svelte';
	
	// Two-way binding for search value
	export let value = '';
	
	const dispatch = createEventDispatcher();
	
	/**
	 * Handle search submission
	 */
	function handleSubmit() {
		if (value.trim()) {
			dispatch('search', value.trim());
		}
	}
	
	/**
	 * Handle input changes
	 */
	function handleInput() {
		// Dispatch on input for real-time search
		dispatch('input', value);
	}
</script>

<form class="search-bar" on:submit|preventDefault={handleSubmit}>
	<div class="search-input-wrapper">
		<input
			type="text"
			bind:value
			on:input={handleInput}
			placeholder="Search for movies..."
			class="search-input"
			aria-label="Search movies"
		/>
		<button type="submit" class="search-button" aria-label="Search">
			🔍
		</button>
	</div>
</form>

<style>
	.search-bar {
		width: 100%;
		max-width: 600px;
		margin: 0 auto;
	}

	.search-input-wrapper {
		position: relative;
		display: flex;
		align-items: center;
		background: white;
		border-radius: 24px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		overflow: hidden;
	}

	.search-input {
		flex: 1;
		padding: 12px 20px;
		border: none;
		font-size: 16px;
		outline: none;
		background: transparent;
	}

	.search-input::placeholder {
		color: #999;
	}

	.search-button {
		padding: 12px 20px;
		border: none;
		background: transparent;
		font-size: 20px;
		cursor: pointer;
		transition: transform 0.2s;
	}

	.search-button:hover {
		transform: scale(1.1);
	}

	.search-button:active {
		transform: scale(0.95);
	}
</style>
