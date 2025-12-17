<!-- src/routes/signup/+page.svelte -->
<!--
	Sign Up Page
	Allows new users to create an account
	Demonstrates form handling, validation, and store usage
-->
<script>
	import { authStore } from '$lib/stores/auth.js';
	import { goto } from '$app/navigation';
	
	// Form state with two-way binding
	let name = '';
	let email = '';
	let password = '';
	let confirmPassword = '';
	let error = '';
	let loading = false;
	
	/**
	 * Handle signup form submission
	 */
	async function handleSignup(event) {
		event.preventDefault();
		error = '';
		loading = true;
		
		// Validation
		if (!name || !email || !password || !confirmPassword) {
			error = 'Please fill in all fields';
			loading = false;
			return;
		}
		
		if (password.length < 6) {
			error = 'Password must be at least 6 characters';
			loading = false;
			return;
		}
		
		if (password !== confirmPassword) {
			error = 'Passwords do not match';
			loading = false;
			return;
		}
		
		// Attempt signup
		const result = authStore.signup(name, email, password);
		
		loading = false;
		
		if (result.success) {
			goto('/');
		} else {
			error = result.message;
		}
	}
</script>

<svelte:head>
	<title>Sign Up - MovieHub</title>
</svelte:head>

<div class="signup-page">
	<div class="signup-container">
		<h1>Create Account</h1>
		<p class="subtitle">Join MovieHub to manage your watchlist</p>
		
		<form on:submit={handleSignup}>
			{#if error}
				<div class="error-message">
					{error}
				</div>
			{/if}
			
			<div class="form-group">
				<label for="name">Full Name</label>
				<input
					id="name"
					type="text"
					bind:value={name}
					placeholder="Enter your full name"
					required
				/>
			</div>
			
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
					placeholder="Create a password (min. 6 characters)"
					required
				/>
			</div>
			
			<div class="form-group">
				<label for="confirmPassword">Confirm Password</label>
				<input
					id="confirmPassword"
					type="password"
					bind:value={confirmPassword}
					placeholder="Confirm your password"
					required
				/>
			</div>
			
			<button type="submit" class="btn-submit" disabled={loading}>
				{loading ? 'Creating Account...' : 'Sign Up'}
			</button>
		</form>
		
		<div class="login-link">
			<p>Already have an account? <a href="/login">Log in here</a></p>
		</div>
	</div>
</div>

<style>
	.signup-page {
		min-height: 80vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 20px;
	}

	.signup-container {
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

	.login-link {
		margin-top: 24px;
		text-align: center;
		color: #666;
	}

	.login-link a {
		color: #667eea;
		text-decoration: none;
		font-weight: 600;
	}

	.login-link a:hover {
		text-decoration: underline;
	}
</style>
