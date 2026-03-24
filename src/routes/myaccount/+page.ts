import { redirect } from '@sveltejs/kit';

export async function load() {
	if (typeof window !== 'undefined') {
		const token = localStorage.getItem('access') || localStorage.getItem('token');
		if (!token) throw redirect(307, '/login');
	}
	return {};
}
