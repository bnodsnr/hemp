import { redirect } from '@sveltejs/kit';
import { isLoggedIn } from '$lib/stores/auth';

export async function load() {
	// client-only check: read from localStorage via helper in auth store
	if (typeof window !== 'undefined') {
		const token = localStorage.getItem('access') || localStorage.getItem('token');
		if (!token) throw redirect(307, '/login');
	}
	return {};
}
