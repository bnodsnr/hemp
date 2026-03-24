import { writable, derived } from 'svelte/store';
import type { Writable } from 'svelte/store';
import { env } from '$env/dynamic/public';

// Simple client-side auth store. Persisted in localStorage.
// This is intentionally lightweight: server-side protection requires cookies/session.

const accessToken: Writable<string | null> = writable(null);
const refreshToken: Writable<string | null> = writable(null);
const user = writable<any>(null);

const isLoggedIn = derived(accessToken, ($access) => !!$access);

function initAuth() {
	if (typeof localStorage === 'undefined') return;
	const a = localStorage.getItem('access') || localStorage.getItem('token');
	const r = localStorage.getItem('refresh');
	const u = localStorage.getItem('user');
	accessToken.set(a);
	refreshToken.set(r);
	if (u) {
		try {
			user.set(JSON.parse(u));
		} catch (e) {
			user.set(null);
		}
	}
}

function setAuth({ access, refresh, user: u }: { access: string; refresh?: string | null; user?: any }) {
	accessToken.set(access);
	if (refresh) refreshToken.set(refresh);
	if (u) user.set(u);
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem('access', access);
		if (refresh) localStorage.setItem('refresh', refresh);
		if (u) localStorage.setItem('user', JSON.stringify(u));
	}
}

function clearAuth() {
	accessToken.set(null);
	refreshToken.set(null);
	user.set(null);
	if (typeof localStorage !== 'undefined') {
		localStorage.removeItem('access');
		localStorage.removeItem('refresh');
		localStorage.removeItem('token');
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
		const accessTokenValue = localStorage.getItem('access') || localStorage.getItem('token');
		
		const response = await fetch(`${baseUrl}/api/auth/logout/`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				...(accessTokenValue && { 'Authorization': `Bearer ${accessTokenValue}` })
			}
		});

		// Clear auth regardless of API response success
		// (user should be logged out locally even if server logout fails)
		clearAuth();

		// Clear cookies
		if (typeof document !== 'undefined') {
			const clearCookie = (name: string) => {
				document.cookie = `${name}=; Path=/; Max-Age=0`;
			};
			clearCookie('access');
			clearCookie('refresh');
			clearCookie('user');
		}

		return response.ok;
	} catch (error) {
		console.error('[Auth] Logout error:', error);
		// Clear auth state even if fetch fails
		clearAuth();
		return false;
	}
}

export { accessToken, refreshToken, user, isLoggedIn, initAuth, setAuth, clearAuth, logout };
