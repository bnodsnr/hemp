<script lang="ts">
	import { fade } from 'svelte/transition';
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import { setAuth } from '$lib/stores/auth';
	import { goto } from '$app/navigation';
	import { PUBLIC_BASE_URL } from '$env/static/public';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);
	let isLoading = $state(false);
	let errorMessage = $state('');

	// Email validation helper
	function isValidEmail(email: string): boolean {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	async function handleLogin(event: Event) {
		event.preventDefault();
		isLoading = true;
		errorMessage = '';

		// Basic validation
		if (!email || !password) {
			errorMessage = 'Email and password are required';
			isLoading = false;
			return;
		}

		if (!isValidEmail(email)) {
			errorMessage = 'Please enter a valid email address';
			isLoading = false;
			return;
		}

		try {
			const res = await fetch(`${PUBLIC_BASE_URL}/api/customer/login/`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ identifier: email, password })
			});

			const data = await res.json().catch(() => null);
			if (!res.ok) {
				if (data && (data.detail || data.message)) {
					errorMessage = data.detail || data.message;
				} else {
					errorMessage = 'Invalid email or password';
				}
				return;
			}

			// Expected response: { access, refresh, user }
			const access = data?.tokens?.access || data?.tokens || null;
			const refresh = data?.tokens?.refresh || null;
			const user = data?.user || null;

			if (!access) {
				errorMessage = 'Login failed: no access token returned';
				return;
			}

			// Store tokens and user info securely.
			// WARNING: localStorage is vulnerable to XSS. Tokens should be stored in HttpOnly, Secure, SameSite cookies.
			// This should be done server-side during the login request. For now, only store non-sensitive user info.
			if (typeof localStorage !== 'undefined') {
				if (user) {
					// Only store public user info, NOT tokens
					localStorage.setItem('user', JSON.stringify(user));
				}
			}
			// Note: access and refresh tokens should only be stored in HttpOnly, Secure cookies set by the server

			// update client auth store
			setAuth({ access, refresh, user });

			// redirect to home or intended page
			goto('/');
		} catch (error) {
			console.error(error);
			errorMessage = 'Invalid email or password';
		} finally {
			isLoading = false;
		}
	}
</script>

<Topbar />
<main class="login-page">
	<div class="container">
		<div class="login-card" transition:fade>
			<h1>Login</h1>
			<p class="subtitle">Welcome back! Please enter your details.</p>

			{#if errorMessage}
				<div class="error-message">
					{errorMessage}
				</div>
			{/if}

			<form onsubmit={handleLogin}>
				<div class="form-group">
					<label for="email">Email</label>
					<input
						type="text"
						id="email"
						bind:value={email}
						placeholder="Enter your email"
						required
					/>
				</div>

				<div class="form-group">
					<label for="password">Password</label>
					<input
						type="password"
						id="password"
						bind:value={password}
						placeholder="Enter your password"
						required
					/>
				</div>

				<div class="form-options">
					<label class="remember-me">
						<input type="checkbox" bind:checked={rememberMe} />
						<span>Remember me</span>
					</label>
					<a href="/forgot-password" class="forgot-password">Forgot password?</a>
				</div>

				<button type="submit" class="login-button" disabled={isLoading}>
					{#if isLoading}
						<span class="loading-spinner"></span>
					{:else}
						Sign in
					{/if}
				</button>
			</form>

			<!-- <div class="divider">
				<span>OR</span>
			</div>

			<button class="google-button">
				<img src="/images/google-icon.svg" alt="Google" />
				Sign in with Google
			</button> -->

			<p class="signup-prompt">
				Don't have an account? <a href="/register">Sign up</a>
			</p>
		</div>
	</div>
</main>
<Footer />

<style>
	.login-page {
		min-height: calc(100vh - 120px);
		padding: 40px 0;
		background-color: #f9fafb;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 20px;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.login-card {
		background: white;
		padding: 32px;
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		width: 100%;
		max-width: 400px;
	}

	h1 {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 8px;
		text-align: center;
	}

	.subtitle {
		color: #6b7280;
		text-align: center;
		margin-bottom: 24px;
	}

	.form-group {
		margin-bottom: 20px;
	}

	label {
		display: block;
		font-size: 14px;
		font-weight: 500;
		margin-bottom: 8px;
		color: #374151;
	}

	input[type='email'],
	input[type='text'],
	input[type='password'] {
		width: 100%;
		padding: 10px 12px;
		border: 1px solid #d1d5db;
		border-radius: 4px;
		font-size: 16px;
		transition:
			border-color 0.2s,
			box-shadow 0.2s;
	}

	input[type='email']:focus,
	input[type='text']:focus,
	input[type='password']:focus {
		outline: none;
		border-color: #16a34a;
		box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
	}

	.form-options {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24px;
	}

	.remember-me {
		display: flex;
		align-items: center;
		gap: 8px;
		cursor: pointer;
	}

	.remember-me input[type='checkbox'] {
		width: 16px;
		height: 16px;
	}

	.forgot-password {
		color: #16a34a;
		text-decoration: none;
		font-size: 14px;
	}

	.forgot-password:hover {
		text-decoration: underline;
	}

	.login-button {
		width: 100%;
		padding: 12px;
		background-color: #16a34a;
		color: white;
		border: none;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 500;
		cursor: pointer;
		transition: background-color 0.2s;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
	}

	.login-button:hover {
		background-color: #15803d;
	}

	.login-button:disabled {
		background-color: #86efac;
		cursor: not-allowed;
	}

	.loading-spinner {
		width: 20px;
		height: 20px;
		border: 3px solid #ffffff;
		border-top: 3px solid transparent;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.error-message {
		background-color: #fef2f2;
		color: #dc2626;
		padding: 12px;
		border-radius: 4px;
		margin-bottom: 20px;
		text-align: center;
	}

	.divider {
		display: flex;
		align-items: center;
		margin: 24px 0;
		color: #6b7280;
	}

	.divider::before,
	.divider::after {
		content: '';
		flex: 1;
		height: 1px;
		background-color: #e5e7eb;
	}

	.divider span {
		padding: 0 16px;
		font-size: 14px;
	}

	.google-button {
		width: 100%;
		padding: 12px;
		background-color: white;
		color: #374151;
		border: 1px solid #d1d5db;
		border-radius: 4px;
		font-size: 16px;
		font-weight: 500;
		cursor: pointer;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
		transition: background-color 0.2s;
	}

	.google-button:hover {
		background-color: #f9fafb;
	}

	.google-button img {
		width: 20px;
		height: 20px;
	}

	.signup-prompt {
		margin-top: 24px;
		text-align: center;
		color: #6b7280;
		font-size: 14px;
	}

	.signup-prompt a {
		color: #16a34a;
		text-decoration: none;
		font-weight: 500;
	}

	.signup-prompt a:hover {
		text-decoration: underline;
	}

	@media (max-width: 640px) {
		.login-page {
			padding: 20px 0;
		}

		.login-card {
			padding: 24px;
		}
	}
</style>
