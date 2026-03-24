<script lang="ts">
	import { fade } from 'svelte/transition';
	import { enhance } from '$app/forms';
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';

	let name = $state('');
	let email = $state('');
	let mobile = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let isLoading = $state(false);
	let errorMessage = $state('');
	let fieldErrors = $state<Record<string, string>>({});

	// Email validation helper
	function isValidEmail(email: string): boolean {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	// Password strength validation
	function isStrongPassword(pwd: string): { valid: boolean; message: string } {
		if (pwd.length < 8) {
			return { valid: false, message: 'Password must be at least 8 characters long' };
		}
		if (!/[A-Z]/.test(pwd)) {
			return { valid: false, message: 'Password must contain at least one uppercase letter' };
		}
		if (!/[a-z]/.test(pwd)) {
			return { valid: false, message: 'Password must contain at least one lowercase letter' };
		}
		if (!/[0-9]/.test(pwd)) {
			return { valid: false, message: 'Password must contain at least one number' };
		}
		return { valid: true, message: '' };
	}

	const validateForm = () => {
		fieldErrors = {};

		if (!name || !email || !password || !confirmPassword) {
			if (!name) fieldErrors.name = 'Full name is required';
			if (!email) fieldErrors.email = 'Email is required';
			if (!password) fieldErrors.password = 'Password is required';
			if (!confirmPassword) fieldErrors.confirmPassword = 'Password confirmation is required';
			return false;
		}

		if (!isValidEmail(email)) {
			fieldErrors.email = 'Please enter a valid email address';
		}

		const passwordCheck = isStrongPassword(password);
		if (!passwordCheck.valid) {
			fieldErrors.password = passwordCheck.message;
		}

		if (password !== confirmPassword) {
			fieldErrors.confirmPassword = 'Passwords do not match';
		}

		return Object.keys(fieldErrors).length === 0;
	};

	const handleEnhance = ({ formData }: any) => {
		errorMessage = '';
		fieldErrors = {};

		if (!validateForm()) {
			return;
		}

		isLoading = true;

		return async ({ result }: any) => {
			isLoading = false;

			if (result.type === 'failure') {
				// Handle field-specific errors from server
				if (result.data?.errors) {
					// Sanitize error messages to prevent XSS
					const sanitizedErrors: Record<string, string> = {};
					for (const [key, value] of Object.entries(result.data.errors)) {
						if (typeof value === 'string') {
							// Remove any HTML tags
							sanitizedErrors[key] = value.replace(/<[^>]*>/g, '');
						}
					}
					fieldErrors = sanitizedErrors;
					// Join errors for general message if needed
					const errorMessages = Object.values(sanitizedErrors).filter(
						(msg) => typeof msg === 'string'
					);
					if (errorMessages.length > 0) {
						errorMessage = (errorMessages as string[]).join('; ');
					}
				} else {
					errorMessage = 'Registration failed. Please try again.';
				}
			} else if (result.type === 'redirect') {
				// Registration success: redirect
				window.location.href = result.location;
			}
		};
	};
</script>

<Topbar />
<main class="register-page">
	<div class="container">
		<div class="register-card" transition:fade>
			<h1>Create Account</h1>
			<p class="subtitle">Join us to start shopping!</p>

			{#if errorMessage}
				<div class="error-message">
					{errorMessage}
				</div>
			{/if}

			<form action="?/createUser" method="post" use:enhance={handleEnhance}>
				<div class="form-group">
					<label for="name">Full Name <span class="required">*</span></label>
					<input
						type="text"
						id="name"
						name="name"
						bind:value={name}
						placeholder="Enter your full name"
						required
						class:error={fieldErrors.name}
					/>
					{#if fieldErrors.name}
						<small class="error-text">{fieldErrors.name}</small>
					{/if}
				</div>

				<div class="form-group">
					<label for="email">Email Address <span class="required">*</span></label>
					<input
						type="email"
						id="email"
						name="email"
						bind:value={email}
						placeholder="Enter your email"
						required
						class:error={fieldErrors.email}
					/>
					{#if fieldErrors.email}
						<small class="error-text">{fieldErrors.email}</small>
					{/if}
				</div>

				<div class="form-group">
					<label for="mobile">Mobile Number <span class="required">*</span></label>
					<input
						type="tel"
						id="mobile"
						name="mobile"
						bind:value={mobile}
						placeholder="Enter your mobile number"
						required
						class:error={fieldErrors.mobile}
					/>
					{#if fieldErrors.mobile}
						<small class="error-text">{fieldErrors.mobile}</small>
					{:else}
						<small class="hint">Enter 10-digit mobile number without country code</small>
					{/if}
				</div>

				<div class="form-group">
					<label for="password">Password <span class="required">*</span></label>
					<input
						type="password"
						id="password"
						name="password"
						bind:value={password}
						placeholder="Create a password"
						minlength="8"
						required
						class:error={fieldErrors.password}
					/>
					{#if fieldErrors.password}
						<small class="error-text">{fieldErrors.password}</small>
					{:else}
						<small class="hint"
							>Minimum 8 characters, must include uppercase, lowercase, and number</small
						>
					{/if}
				</div>
				<div class="form-group">
					<label for="confirm-password">Confirm Password <span class="required">*</span></label>
					<input
						type="password"
						id="confirm-password"
						name="confirmPassword"
						bind:value={confirmPassword}
						placeholder="Confirm your password"
						required
						class:error={fieldErrors.confirmPassword}
					/>
					{#if fieldErrors.confirmPassword}
						<small class="error-text">{fieldErrors.confirmPassword}</small>
					{/if}
				</div>

				<button type="submit" class="register-button" disabled={isLoading}>
					{#if isLoading}
						<span class="loading-spinner"></span>
					{:else}
						Create Account
					{/if}
				</button>
			</form>

			<p class="login-prompt">
				Already have an account? <a href="/login">Login</a>
			</p>
		</div>
	</div>
</main>
<Footer />

<style>
	.register-page {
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

	.register-card {
		background: white;
		padding: 32px;
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		width: 100%;
		max-width: 450px;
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

	.required {
		color: #dc2626;
	}

	input[type='text'],
	input[type='email'],
	input[type='tel'],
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

	input[type='text']:focus,
	input[type='email']:focus,
	input[type='tel']:focus,
	input[type='password']:focus {
		outline: none;
		border-color: #16a34a;
		box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
	}

	input.error {
		border-color: #dc2626;
	}

	input.error:focus {
		border-color: #dc2626;
		box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
	}

	.error-text {
		display: block;
		margin-top: 4px;
		font-size: 12px;
		color: #dc2626;
		font-weight: 500;
	}

	.hint {
		display: block;
		margin-top: 4px;
		font-size: 12px;
		color: #6b7280;
	}

	.register-button {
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
		margin-top: 24px;
	}

	.register-button:hover {
		background-color: #15803d;
	}

	.register-button:disabled {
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

	.login-prompt {
		margin-top: 24px;
		text-align: center;
		color: #6b7280;
		font-size: 14px;
	}

	.login-prompt a {
		color: #16a34a;
		text-decoration: none;
		font-weight: 500;
	}

	.login-prompt a:hover {
		text-decoration: underline;
	}

	@media (max-width: 640px) {
		.register-page {
			padding: 20px 0;
		}

		.register-card {
			padding: 24px;
		}

		input[type='text'],
		input[type='email'],
		input[type='tel'],
		input[type='password'] {
			font-size: 16px; /* Prevents zoom on mobile */
		}
	}
</style>
