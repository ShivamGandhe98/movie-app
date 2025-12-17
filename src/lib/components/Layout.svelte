<!-- src/lib/components/Layout.svelte -->
<!--
	Layout Component
	Main layout wrapper with navigation and authentication controls
	Uses slots to render page content
-->
<script>
	import { authStore } from '$lib/stores/auth.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	
	$: isAuthenticated = $authStore.isAuthenticated;
	$: user = $authStore.user;
	$: currentPath = $page.url.pathname;
	
	/**
	 * Handle user logout
	 */
	function handleLogout() {
		authStore.logout();
		goto('/');
	}
</script>

<div class="app-container">
	<header class="header">
		<nav class="nav">
			<div class="nav-brand">
				<a href="/">🎬 MovieHub</a>
			</div>
			
			<ul class="nav-links">
				<li>
					<a href="/" class:active={currentPath === '/'}>
						Home
					</a>
				</li>
				
				{#if isAuthenticated}
					<li>
						<a href="/watchlist" class:active={currentPath === '/watchlist'}>
							Watchlist
						</a>
					</li>
				{/if}
			</ul>
			
			<div class="nav-auth">
				{#if isAuthenticated}
					<span class="user-name">👤 {user?.name || user?.email}</span>
					<button class="btn btn-secondary" on:click={handleLogout}>
						Logout
					</button>
				{:else}
					<a href="/login" class="btn btn-primary">Login</a>
					<a href="/signup" class="btn btn-secondary">Sign Up</a>
				{/if}
			</div>
		</nav>
	</header>
	
	<main class="main-content">
		<!-- Slot for page content -->
		<slot />
	</main>
	
	<footer class="footer">
		<p>&copy; 2024 MovieHub. Powered by <a href="https://www.themoviedb.org/" target="_blank">TMDb</a></p>
	</footer>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
		background: #f5f5f5;
	}

	:global(*) {
		box-sizing: border-box;
	}

	.app-container {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		padding: 0 20px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		position: sticky;
		top: 0;
		z-index: 100;
	}

	.nav {
		max-width: 1200px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		gap: 24px;
		padding: 16px 0;
	}

	.nav-brand a {
		font-size: 24px;
		font-weight: bold;
		color: white;
		text-decoration: none;
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.nav-links {
		display: flex;
		list-style: none;
		margin: 0;
		padding: 0;
		gap: 24px;
		flex: 1;
	}

	.nav-links a {
		color: white;
		text-decoration: none;
		font-weight: 500;
		padding: 8px 12px;
		border-radius: 4px;
		transition: background 0.2s;
	}

	.nav-links a:hover,
	.nav-links a.active {
		background: rgba(255, 255, 255, 0.2);
	}

	.nav-auth {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.user-name {
		font-size: 14px;
		padding: 8px 12px;
		background: rgba(255, 255, 255, 0.2);
		border-radius: 20px;
	}

	.btn {
		padding: 8px 16px;
		border-radius: 4px;
		text-decoration: none;
		font-weight: 500;
		transition: all 0.2s;
		border: none;
		cursor: pointer;
		font-size: 14px;
	}

	.btn-primary {
		background: white;
		color: #667eea;
	}

	.btn-primary:hover {
		background: #f0f0f0;
		transform: translateY(-2px);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
	}

	.btn-secondary {
		background: rgba(255, 255, 255, 0.2);
		color: white;
		border: 1px solid white;
	}

	.btn-secondary:hover {
		background: rgba(255, 255, 255, 0.3);
	}

	.main-content {
		flex: 1;
		max-width: 1200px;
		width: 100%;
		margin: 0 auto;
		padding: 32px 20px;
	}

	.footer {
		background: #2c3e50;
		color: white;
		text-align: center;
		padding: 20px;
		margin-top: auto;
	}

	.footer a {
		color: #3498db;
		text-decoration: none;
	}

	.footer a:hover {
		text-decoration: underline;
	}

	/* Mobile responsiveness */
	@media (max-width: 768px) {
		.nav {
			flex-wrap: wrap;
		}

		.nav-brand {
			flex: 1;
		}

		.nav-auth {
			order: 2;
		}

		.nav-links {
			order: 3;
			width: 100%;
			margin-top: 12px;
			padding-top: 12px;
			border-top: 1px solid rgba(255, 255, 255, 0.2);
		}

		.user-name {
			display: none;
		}
	}
</style>
