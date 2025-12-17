<!-- src/routes/login/+page.svelte -->
<!--
	Login Page
	Allows users to log in to their account
	Demonstrates form handling and store usage
-->
<script>
	import { authStore } from '$lib/stores/auth.js';
	import { goto } from '$app/navigation';
	
	// Form state with two-way binding
	let email = '';
	let password = '';
	let error = '';
	let loading = false;
	
	/**
	 * Handle login form submission
	 */
	async function handleLogin(event) {
		event.preventDefault();
		error = '';
		loading = true;
		
		// Basic validation
		if (!email || !password) {
			error = 'Please fill in all fields';
			loading = false;
			return;
		}
		
		// Attempt login
		const success = authStore.login(email, password);
		
		loading = false;
		
		if (success) {
			goto('/');
		} else {
			error = 'Invalid email or password';
		}
	}
</script>

<svelte:head>
	<title>Login - MovieHub</title>
</svelte:head>

<div class="login-page">
	<div class="login-container">
		<h1>Welcome Back</h1>
		<p class="subtitle">Log in to access your watchlist</p>
		
		<form on:submit={handleLogin}>
			{#if error}
				<div class="error-message">
					{error}
				</div>
			{/if}
			
			<div class="form-group">
				<label for="email">Email</label>
				<input
					id="email"
					type="email"
					bind:value={email}
					placeholder="Enter your email"
					required
				/>
			</div>
			
			<div class="form-group">
				<label for="password">Password</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					placeholder="Enter your password"
					required
				/>
			</div>
			
			<button type="submit" class="btn-submit" disabled={loading}>
				{loading ? 'Logging in...' : 'Log In'}
			</button>
		</form>
		
		<div class="signup-link">
			<p>Don't have an account? <a href="/signup">Sign up here</a></p>
		</div>
	</div>
</div>

<style>
	.login-page {
		min-height: 80vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
	}

	.login-container {
		background: white;
		padding: 40px;
		border-radius: 8px;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
		width: 100%;
		max-width: 400px;
	}

	h1 {
		text-align: center;
		margin: 0 0 8px 0;
		font-size: 32px;
		color: #1a1a1a;
	}

	.subtitle {
		text-align: center;
		color: #666;
		margin: 0 0 32px 0;
	}

	.error-message {
		background: #fee;
		border: 1px solid #fcc;
		color: #c33;
		padding: 12px;
		border-radius: 4px;
		margin-bottom: 20px;
		text-align: center;
	}

	.form-group {
		margin-bottom: 20px;
	}

	.form-group label {
		display: block;
		margin-bottom: 8px;
		font-weight: 500;
		color: #333;
	}

	.form-group input {
		width: 100%;
		padding: 12px;
		border: 1px solid #ddd;
		border-radius: 4px;
		font-size: 16px;
		transition: border-color 0.2s;
	}

	.form-group input:focus {
		outline: none;
		border-color: #667eea;
		box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
	}

	.btn-submit {
		width: 100%;
		padding: 14px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
	}

	.btn-submit:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
	}

	.btn-submit:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.signup-link {
		margin-top: 24px;
		text-align: center;
		color: #666;
	}

	.signup-link a {
		color: #667eea;
		text-decoration: none;
		font-weight: 600;
	}

	.signup-link a:hover {
		text-decoration: underline;
	}
</style>
