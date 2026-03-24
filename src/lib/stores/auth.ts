import { writable, derived } from 'svelte/store';
import type { Writable } from 'svelte/store';
import { env } from '$env/dynamic/public';

// SECURITY WARNING: Authentication tokens should be stored in HttpOnly, Secure, SameSite cookies
// set by the server during login, NOT in localStorage or JavaScript variables.
// This store provides in-memory token access for the current session only.
// localStorage should only contain non-sensitive user info.

const accessToken: Writable<string | null> = writable(null);
const refreshToken: Writable<string | null> = writable(null);
const user = writable<any>(null);

const isLoggedIn = derived(accessToken, ($access) => !!$access);

function initAuth() {
	if (typeof localStorage === 'undefined') return;
	// Only restore user info, not tokens (tokens should be in httpOnly cookies)
	const u = localStorage.getItem('user');
	if (u) {
		try {
			user.set(JSON.parse(u));
		} catch (e) {
			user.set(null);
		}
	}
	// Tokens should be read from httpOnly cookies by the backend on each request
	// If you need to access tokens in-memory, they should come from a secure server response
}

function setAuth({ access, refresh, user: u }: { access: string; refresh?: string | null; user?: any }) {
	accessToken.set(access);
	if (refresh) refreshToken.set(refresh);
	if (u) user.set(u);
	
	// SECURITY: Only store non-sensitive user info in localStorage
	// Tokens should be stored in HttpOnly, Secure, SameSite cookies set by the backend
	if (typeof localStorage !== 'undefined' && u) {
		localStorage.setItem('user', JSON.stringify(u));
	}
}

function clearAuth() {
	accessToken.set(null);
	refreshToken.set(null);
	user.set(null);
	if (typeof localStorage !== 'undefined') {
		localStorage.removeItem('user');
	}
}

/**
 * Logout the current user
 * Calls the logout API endpoint and clears local auth state
 */
async function logout(): Promise<boolean> {
	try {
		const baseUrl = env.PUBLIC_BASE_URL || '';

		const response = await fetch(`${baseUrl}/api/auth/logout/`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include' // Include httpOnly cookies
		});

		// Clear auth regardless of API response success
		clearAuth();

		return response.ok;
	} catch (error) {
		console.error('[Auth] Logout error:', error);
		// Clear auth state even if fetch fails
		clearAuth();
		return false;
	}
}

export { accessToken, refreshToken, user, isLoggedIn, initAuth, setAuth, clearAuth, logout };
