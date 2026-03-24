import { PUBLIC_BASE_URL } from '$env/static/public';
import type { Actions } from './$types';
import { fail, redirect } from '@sveltejs/kit';

export const actions: Actions = {
    createUser: async ({ request, fetch }) => {
        const form = await request.formData();
      
        const name = String(form.get('name') ?? '').trim();
        const email = String(form.get('email') ?? '').trim();
        const mobile = String(form.get('mobile') ?? '').trim();
        const password = String(form.get('password') ?? '');
        const confirmPassword = String(form.get('confirmPassword') ?? '');

        //basic validation
        const errors: Record<string, string> = {};
        if (!email) errors.email = 'Email is required';
        if (!password) errors.password = 'Password is required';
        if (password && password.length < 8) errors.password = 'Password must be at least 8 characters';
        if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
        if (mobile && !/^\+?\d{10,15}$/.test(mobile)) errors.mobile = 'Invalid phone number';

        if (Object.keys(errors).length) {
            return fail(400, { success: false, errors, values: { name, email, mobile } });
        }

        // call backend register API (adjust path if different)
        const res = await fetch(`${PUBLIC_BASE_URL}/api/auth/register/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone: mobile, password })
        });

        let payload;
        try {
            payload = await res.json();
        } catch {
            return fail(500, { success: false, errors: { server: 'Invalid server response' } });
        }

        if (!res.ok) {
            // propagate validation/server errors from backend
            const backendErrors = payload?.errors ?? payload?.detail ?? payload?.message ?? payload;
            return fail(res.status, { success: false, errors: backendErrors, values: { name, email, mobile } });
        }

        // registration successful — redirect to login (or change target)
        throw redirect(303, '/login');
    }
};