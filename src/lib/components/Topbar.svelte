<script lang="ts">
	import { onMount } from 'svelte';
	import BrandLogo from './BrandLogo.svelte';
	import { fade, scale } from 'svelte/transition';
	import { cartCount } from '$lib/stores/cart';
	import { base } from '$app/paths';
	import { initAuth, user, isLoggedIn, clearAuth } from '$lib/stores/auth';
	import { PUBLIC_BASE_URL } from '$env/static/public';
	import { showSuccess } from '$lib/stores/toast';

	import { getSettings } from '$lib/api';
	import type { SettingsData } from '$lib/api';

	let settings: SettingsData[] = [];
	let settingsData: Partial<SettingsData> = $state({});
	let logo: string | undefined = $state(undefined);

	async function loadSettings() {
		try {
			settings = await getSettings();
			if (Array.isArray(settings) && settings.length > 0) {
				settingsData = settings[0] || {};
				logo = (settingsData as SettingsData).logo || undefined;
			}
		} catch (e) {
			console.error('Failed to load settings:', e);
		}
	}

	// let { settingsData } = $props();
	// const logo = settingsData.logo;
	let serverCartCount = $state(0);
	let displayCartCount = $derived($isLoggedIn ? serverCartCount : $cartCount);

	onMount(async () => {
		initAuth();
		// load settings for topbar (logo, phone, etc.)
		await loadSettings();
		if ($isLoggedIn) {
			fetchCartCount();
		}
	});

	// Watch for login state changes and fetch cart count
	$effect(() => {
		if ($isLoggedIn) fetchCartCount();
	});

	async function fetchCartCount() {
		try {
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;
			if (!token) return;

			const url = `${PUBLIC_BASE_URL || ''}/api/cart/count/`;
			const headers: Record<string, string> = { 'Content-Type': 'application/json' };
			headers['Authorization'] = `Bearer ${token}`;

			const res = await fetch(url, { method: 'GET', headers });
			if (res.ok) {
				const data = await res.json();
				console.log(data);
				if (data.success) {
					serverCartCount = data.active_count || 0;
				}
			}
		} catch (error) {
			console.error('Failed to fetch cart count from API:', error);
		}
	}
	let isAccountMenuOpen = $state(false);
	let isCategoryMenuOpen = $state(false);
	let isMobileDrawerOpen = $state(false);
	let isLoggingOut = false;
	let dropdownRef: HTMLDivElement | undefined = $state(undefined);
	let categoryMenuRef: HTMLDivElement | undefined = $state(undefined);
	let mobileDrawerRef: HTMLDivElement | undefined = $state(undefined);

	// Close dropdown when clicking outside
	function handleClickOutside(event: MouseEvent) {
		if (dropdownRef && !dropdownRef.contains(event.target as Node)) {
			isAccountMenuOpen = false;
		}
		if (categoryMenuRef && !categoryMenuRef.contains(event.target as Node)) {
			isCategoryMenuOpen = false;
		}
		if (mobileDrawerRef && !mobileDrawerRef.contains(event.target as Node)) {
			const menuBtn = document.querySelector('.mobile-menu-toggle');
			if (menuBtn && !menuBtn.contains(event.target as Node)) {
				isMobileDrawerOpen = false;
			}
		}
	}

	// Close mobile drawer when route changes
	$effect(() => {
		if (typeof window !== 'undefined') {
			const handleRouteChange = () => {
				isMobileDrawerOpen = false;
			};
			window.addEventListener('popstate', handleRouteChange);
			return () => window.removeEventListener('popstate', handleRouteChange);
		}
	});

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.addEventListener('click', handleClickOutside);
			return () => document.removeEventListener('click', handleClickOutside);
		}
	});

	async function logout(event?: Event) {
		if (event) event.preventDefault();
		if (isLoggingOut) return;
		isLoggingOut = true;
		try {
			// read refresh token from localStorage or cookie
			const refresh =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('refresh') || localStorage.getItem('token')
					: null;
			const body = refresh ? { refresh } : {};
			const url = `${PUBLIC_BASE_URL || ''}/api/auth/logout/`;
			console.log('[Logout] POST', url, body);
			// call backend logout endpoint
			const res = await fetch(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body)
			});
			// attempt to parse response (not required to succeed)
			let data = null;
			try {
				data = await res.json();
			} catch (e) {
				/* ignore */
			}
			console.log('[Logout] response', res.status, data);
		} catch (e) {
			console.error('[Logout] error', e);
		} finally {
			// Clear client auth state regardless of backend result
			clearAuth();
			// Clear cookies we may have set
			try {
				document.cookie = 'access=; Path=/; Max-Age=0; SameSite=Lax';
				document.cookie = 'refresh=; Path=/; Max-Age=0; SameSite=Lax';
				document.cookie = 'user=; Path=/; Max-Age=0; SameSite=Lax';
			} catch (e) {
				// ignore in non-browser environments
			}
			// Show logout success message
			showSuccess('You are logged out', 2000);
			isLoggingOut = false;
			// redirect to home after a brief delay to show toast
			setTimeout(() => {
				try {
					location.href = '/';
				} catch (e) {
					/* noop */
				}
			}, 500);
		}
	}
</script>

<!-- Green Topbar -->
<div class="topbar">
	<div class="topbar-content">
		<div class="left-section">
			<span>Free shipping on orders over NPR 500</span>
			<span class="separator">|</span>
			<button class="track-link">Track your order</button>
		</div>
		<div class="right-section">
			<span>Need help? Call: {settingsData.phone_number || '1-800-9000'}</span>
		</div>
	</div>
</div>

<!-- Header Section -->
<div class="header">
	<div class="header-content">
		<div class="logo-section">
			<BrandLogo {logo} />
		</div>
		<div class="search-section">
			<div class="search-container">
				<input type="text" placeholder="Search for products..." class="search-input" />
				<button class="search-btn" aria-label="Search">
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="11" cy="11" r="8"></circle>
						<path d="m21 21-4.35-4.35"></path>
					</svg>
				</button>
			</div>
		</div>
		<div class="icons-section">
			<!-- Categories Menu Toggle - Desktop -->
			<!-- <div
				class="category-menu-toggle"
				role="menu"
				tabindex="0"
				bind:this={categoryMenuRef}
				onmouseenter={() => (isCategoryMenuOpen = true)}
				onmouseleave={() => (isCategoryMenuOpen = false)}
			>
				<button
					class="icon-btn hamburger-btn"
					aria-label="Categories menu"
					aria-expanded={isCategoryMenuOpen}
					onclick={() => (isCategoryMenuOpen = !isCategoryMenuOpen)}
					title="Browse Categories"
				>
					<svg
						width="22"
						height="22"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<line x1="8" y1="6" x2="21" y2="6"></line>
						<line x1="8" y1="12" x2="21" y2="12"></line>
						<line x1="8" y1="18" x2="21" y2="18"></line>
						<line x1="3" y1="6" x2="3.01" y2="6"></line>
						<line x1="3" y1="12" x2="3.01" y2="12"></line>
						<line x1="3" y1="18" x2="3.01" y2="18"></line>
					</svg>
					<span class="menu-label">Categories</span>
				</button>
				{#if isCategoryMenuOpen}
					<div class="category-dropdown-menu" transition:fade={{ duration: 150 }}>
						<a href="{base}/categories" class="category-dropdown-item">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<circle cx="9" cy="5" r="1"></circle>
								<circle cx="9" cy="19" r="1"></circle>
								<circle cx="20" cy="7" r="1"></circle>
								<circle cx="20" cy="17" r="1"></circle>
								<path d="M9 6v12M20 8v10"></path>
							</svg>
							All Categories
						</a>
						<hr class="dropdown-divider" />
						<a href="{base}/products?category=clothing" class="category-dropdown-item">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path d="M6 4h12v5l-1 12H7l-1-12V4z"></path>
								<line x1="10" y1="16" x2="10" y2="20"></line>
								<line x1="14" y1="16" x2="14" y2="20"></line>
							</svg>
							Clothing
						</a>
						<a href="{base}/products?category=accessories" class="category-dropdown-item">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<circle cx="12" cy="8" r="4"></circle>
								<path d="M6 14c0-3 3-5 6-5s6 2 6 5v4H6z"></path>
							</svg>
							Accessories
						</a>
						<a href="{base}/flash-sales" class="category-dropdown-item highlight">
							<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
								<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"></path>
							</svg>
							<span>Flash Sales</span>
						</a>
					</div>
				{/if}
			</div> -->

			<a
				href="{base}/flash-sales"
				class="icon-btn flash-sales-btn"
				aria-label="Flash Sales"
				title="Check Flash Sales"
			>
				<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
					<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"></path>
				</svg>
				<span class="flash-badge">Sale</span>
			</a>
			<button class="icon-btn" aria-label="Wishlist">
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path
						d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
					></path>
				</svg>
			</button>
			<a href="{base}/cart" class="icon-btn cart-btn" aria-label="Shopping cart">
				<svg
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<circle cx="8" cy="21" r="1"></circle>
					<circle cx="19" cy="21" r="1"></circle>
					<path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
					></path>
				</svg>
				{#if displayCartCount > 0}
					<span class="cart-count" transition:scale={{ duration: 200 }}>
						{displayCartCount > 99 ? '99+' : displayCartCount}
					</span>
				{/if}
			</a>
			{#if $isLoggedIn}
				<div
					class="account-dropdown"
					role="menu"
					tabindex="0"
					aria-roledescription="User account menu"
					bind:this={dropdownRef}
					onmouseenter={() => (isAccountMenuOpen = true)}
					onmouseleave={() => (isAccountMenuOpen = false)}
				>
					<button
						class="icon-btn"
						aria-label="User account"
						onclick={() => (isAccountMenuOpen = !isAccountMenuOpen)}
					>
						<svg
							width="20"
							height="20"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
							<circle cx="12" cy="7" r="4"></circle>
						</svg>
					</button>

					{#if isAccountMenuOpen}
						<div class="dropdown-menu" transition:fade={{ duration: 100 }}>
							<a href="/myaccount" class="dropdown-item">
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
									<circle cx="12" cy="7" r="4" />
								</svg>
								My Account
							</a>
							<a href="/myaccount?tab=orders" class="dropdown-item">
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
								</svg>
								My Orders
							</a>
							<a href="/returns" class="dropdown-item">
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M3 7v6h6" />
									<path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
								</svg>
								Returns & Cancellation
							</a>
							<button class="dropdown-item logout-btn" onclick={() => logout()}>
								<svg
									width="16"
									height="16"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									stroke-width="2"
								>
									<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
									<polyline points="16 17 21 12 16 7" />
									<line x1="21" y1="12" x2="9" y2="12" />
								</svg>
								Log Out
							</button>
						</div>
					{/if}
				</div>
			{:else}
				<a href="/login" class="icon-btn" aria-label="Sign in">
					<!-- login icon -->
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
						<path d="M10 17l5-5-5-5"></path>
						<path d="M15 12H3"></path>
					</svg>
				</a>
			{/if}
		</div>

		<!-- Mobile Menu Button -->
		<button
			class="mobile-menu-toggle"
			aria-label="Open menu"
			aria-expanded={isMobileDrawerOpen}
			onclick={() => (isMobileDrawerOpen = !isMobileDrawerOpen)}
			title="Menu"
		>
			<svg
				width="24"
				height="24"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
			>
				<line x1="3" y1="6" x2="21" y2="6"></line>
				<line x1="3" y1="12" x2="21" y2="12"></line>
				<line x1="3" y1="18" x2="21" y2="18"></line>
			</svg>
		</button>
	</div>

	<!-- Mobile Drawer Menu -->
	{#if isMobileDrawerOpen}
		<div
			class="mobile-drawer-overlay"
			role="button"
			tabindex="0"
			transition:fade={{ duration: 200 }}
			onclick={() => (isMobileDrawerOpen = false)}
			onkeydown={(e) => e.key === 'Escape' && (isMobileDrawerOpen = false)}
		></div>
		<div
			class="mobile-drawer"
			bind:this={mobileDrawerRef}
			transition:scale={{ duration: 200, start: 0.95 }}
		>
			<!-- Mobile Drawer Header -->
			<div class="mobile-drawer-header">
				<h2 class="mobile-drawer-title">Menu</h2>
				<button
					class="mobile-close-btn"
					aria-label="Close menu"
					onclick={() => (isMobileDrawerOpen = false)}
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<line x1="18" y1="6" x2="6" y2="18"></line>
						<line x1="6" y1="6" x2="18" y2="18"></line>
					</svg>
				</button>
			</div>

			<!-- Search Bar in Mobile Drawer -->
			<div class="mobile-search-section">
				<div class="mobile-search-container">
					<input type="text" placeholder="Search products..." class="mobile-search-input" />
					<button class="mobile-search-btn" aria-label="Search">
						<svg
							width="16"
							height="16"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<circle cx="11" cy="11" r="8"></circle>
							<path d="m21 21-4.35-4.35"></path>
						</svg>
					</button>
				</div>
			</div>

			<!-- Browse Categories Section -->
			<div class="mobile-menu-section">
				<div class="mobile-section-title">Browse Categories</div>
				<a
					href="{base}/categories"
					class="mobile-menu-item"
					onclick={() => (isMobileDrawerOpen = false)}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="9" cy="5" r="1"></circle>
						<circle cx="9" cy="19" r="1"></circle>
						<circle cx="20" cy="7" r="1"></circle>
						<circle cx="20" cy="17" r="1"></circle>
						<path d="M9 6v12M20 8v10"></path>
					</svg>
					All Categories
				</a>
				<a
					href="{base}/products?category=clothing"
					class="mobile-menu-item"
					onclick={() => (isMobileDrawerOpen = false)}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path d="M6 4h12v5l-1 12H7l-1-12V4z"></path>
						<line x1="10" y1="16" x2="10" y2="20"></line>
						<line x1="14" y1="16" x2="14" y2="20"></line>
					</svg>
					Clothing
				</a>
				<a
					href="{base}/products?category=accessories"
					class="mobile-menu-item"
					onclick={() => (isMobileDrawerOpen = false)}
				>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="12" cy="8" r="4"></circle>
						<path d="M6 14c0-3 3-5 6-5s6 2 6 5v4H6z"></path>
					</svg>
					Accessories
				</a>
			</div>

			<!-- Flash Sales Button -->
			<a
				href="{base}/flash-sales"
				class="mobile-flash-sales-btn"
				onclick={() => (isMobileDrawerOpen = false)}
			>
				<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
					<path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z"></path>
				</svg>
				Flash Sales
			</a>

			<!-- Quick Links Section -->
			<div class="mobile-menu-section">
				<div class="mobile-section-title">Quick Links</div>
				<button class="mobile-menu-item" onclick={() => (isMobileDrawerOpen = false)}>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<path
							d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
						></path>
					</svg>
					My Wishlist
				</button>
				<a href="{base}/cart" class="mobile-menu-item" onclick={() => (isMobileDrawerOpen = false)}>
					<svg
						width="18"
						height="18"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
					>
						<circle cx="8" cy="21" r="1"></circle>
						<circle cx="19" cy="21" r="1"></circle>
						<path
							d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
						></path>
					</svg>
					Shopping Cart {displayCartCount > 0
						? `(${displayCartCount > 99 ? '99+' : displayCartCount})`
						: ''}
				</a>
			</div>

			<!-- Account Section -->
			{#if $isLoggedIn}
				<div class="mobile-menu-section">
					<div class="mobile-section-title">Account</div>
					<a
						href="/myaccount"
						class="mobile-menu-item"
						onclick={() => (isMobileDrawerOpen = false)}
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
							<circle cx="12" cy="7" r="4"></circle>
						</svg>
						My Account
					</a>
					<a
						href="/myaccount?tab=orders"
						class="mobile-menu-item"
						onclick={() => (isMobileDrawerOpen = false)}
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
						</svg>
						My Orders
					</a>
					<a href="/returns" class="mobile-menu-item" onclick={() => (isMobileDrawerOpen = false)}>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M3 7v6h6"></path>
							<path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"></path>
						</svg>
						Returns & Cancellation
					</a>
					<button
						class="mobile-menu-item mobile-logout"
						onclick={() => {
							logout();
							isMobileDrawerOpen = false;
						}}
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
							<polyline points="16 17 21 12 16 7"></polyline>
							<line x1="21" y1="12" x2="9" y2="12"></line>
						</svg>
						Log Out
					</button>
				</div>
			{:else}
				<div class="mobile-menu-section">
					<a
						href="{base}/login"
						class="mobile-menu-item mobile-login"
						onclick={() => (isMobileDrawerOpen = false)}
					>
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
						>
							<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
							<polyline points="10 17 15 12 10 7"></polyline>
							<line x1="15" y1="12" x2="3" y2="12"></line>
						</svg>
						Log In
					</a>
				</div>
			{/if}
		</div>
	{/if}
</div>

<style>
	/* Green Topbar Styles */
	.topbar {
		background-color: #0b5d1e;
		color: white;
		padding: 10px 0;
		font-size: 13px;
		position: relative;
		z-index: 10;
	}

	.topbar-content {
		max-width: 1400px;
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 24px;
	}

	.left-section {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.separator {
		color: white;
		margin: 0 4px;
	}

	.track-link {
		color: white;
		text-decoration: none;
		background: none;
		border: none;
		cursor: pointer;
		font-size: inherit;
		font-family: inherit;
	}

	.track-link:hover {
		text-decoration: underline;
	}

	.right-section {
		color: white;
	}

	/* Header Styles */
	.header {
		background: #f4fbf6;
		border-bottom: 1px solid #e3efe7;
		padding: 20px 0;
		position: relative;
		z-index: 10;
	}

	.header-content {
		max-width: 1400px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		padding: 0 24px;
		justify-content: space-between;
	}

	.logo-section {
		flex-shrink: 0;
		min-width: 200px;
	}

	.search-section {
		flex: 1;
		max-width: 600px;
		margin: 0 auto;
		display: flex;
		justify-content: center;
	}

	.search-container {
		position: relative;
		display: flex;
		align-items: center;
		width: 100%;
		max-width: 600px;
	}

	.search-input {
		width: 100%;
		padding: 12px 18px;
		padding-right: 50px;
		border: 2px solid #0b5d1e;
		border-radius: 8px;
		font-size: 14px;
		outline: none;
		/* background-color: #fff; */
	}

	.search-input:focus {
		border-color: #0b5d1e;
		box-shadow: 0 0 0 1px #0b5d1e;
	}

	.search-input::placeholder {
		color: #0b5d1e;
	}

	.search-btn {
		position: absolute;
		right: 8px;
		background: none;
		border: none;
		padding: 8px;
		cursor: pointer;
		color: #09240f;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.search-btn:hover {
		color: #0b5d1e;
	}

	.icons-section {
		display: flex;
		align-items: center;
		gap: 15px;
		flex-shrink: 0;
		justify-content: flex-end;
	}

	/* Hamburger Menu Styles */
	.category-menu-toggle {
		position: relative;
		border-radius: 8px;
		transition: all 0.2s ease;
	}

	.hamburger-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 10px 14px;
		border-radius: 8px;
		background: linear-gradient(135deg, rgba(11, 93, 23, 0.08) 0%, rgba(11, 93, 23, 0.04) 100%);
		border: 1px solid rgba(11, 93, 23, 0.1);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		font-weight: 600;
		font-size: 12px;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: #0b5d1e;
		cursor: pointer;
		white-space: nowrap;
	}

	.hamburger-btn:hover {
		background: linear-gradient(135deg, rgba(11, 93, 23, 0.15) 0%, rgba(11, 93, 23, 0.08) 100%);
		border-color: rgba(11, 93, 23, 0.2);
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(11, 93, 23, 0.1);
	}

	.hamburger-btn:active {
		transform: translateY(0);
		box-shadow: 0 2px 6px rgba(11, 93, 23, 0.08);
	}

	.hamburger-btn svg {
		stroke-width: 2.5;
		transition: transform 0.3s ease;
	}

	.hamburger-btn:hover svg {
		transform: scale(1.1);
	}

	.menu-label {
		display: none;
	}

	@media (min-width: 768px) {
		.menu-label {
			display: inline;
		}
	}

	.category-dropdown-menu {
		position: absolute;
		top: calc(100% + 6px);
		left: 0;
		background: white;
		border-radius: 12px;
		box-shadow: 0 10px 40px rgba(11, 93, 23, 0.15);
		min-width: 220px;
		padding: 8px;
		z-index: 9998;
		border: 1px solid rgba(11, 93, 23, 0.08);
		backdrop-filter: blur(10px);
		animation: slideDown 0.2s ease-out;
	}

	@keyframes slideDown {
		from {
			opacity: 0;
			transform: translateY(-8px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	.category-dropdown-item {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 14px;
		color: #0b5d1e;
		text-decoration: none;
		border-radius: 8px;
		transition: all 0.2s ease;
		font-size: 14px;
		font-weight: 500;
		cursor: pointer;
	}

	.category-dropdown-item:hover {
		background-color: #f0f7f2;
		color: #0a3f17;
		padding-left: 18px;
	}

	.category-dropdown-item.highlight {
		background: linear-gradient(135deg, #ff6b35 0%, #ff4757 100%);
		color: white;
		font-weight: 600;
		margin-top: 4px;
	}

	.category-dropdown-item.highlight:hover {
		background: linear-gradient(135deg, #ff7d4d 0%, #ff5a69 100%);
		box-shadow: 0 4px 12px rgba(255, 71, 87, 0.3);
		transform: translateX(2px);
	}

	.category-dropdown-item svg {
		flex-shrink: 0;
		stroke-width: 2;
	}

	.category-dropdown-item.highlight svg {
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
	}

	.dropdown-divider {
		margin: 4px 0;
		border: none;
		border-top: 1px solid rgba(11, 93, 23, 0.08);
	}

	/* Enhanced Flash Sales Icon */
	.flash-sales-btn {
		background: linear-gradient(135deg, #ff6b35 0%, #ff4757 100%);
		border-radius: 10px;
		color: white;
		position: relative;
		overflow: hidden;
		padding: 10px 12px;
		border: none;
		font-weight: 600;
		letter-spacing: 0.5px;
		box-shadow: 0 4px 15px rgba(255, 71, 87, 0.3);
		animation: flashGlow 1.5s ease-in-out infinite;
	}

	.flash-sales-btn::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(
			45deg,
			transparent 0%,
			rgba(255, 255, 255, 0.3) 45%,
			rgba(255, 255, 255, 0.5) 50%,
			rgba(255, 255, 255, 0.3) 55%,
			transparent 100%
		);
		animation: shimmer 2s infinite;
	}

	.flash-sales-btn::after {
		content: '';
		position: absolute;
		inset: -2px;
		background: linear-gradient(135deg, #ff6b35, #ff4757, #ff6b35);
		border-radius: 10px;
		z-index: -1;
		opacity: 0;
		animation: borderPulse 1.5s ease-in-out infinite;
	}

	.flash-sales-btn svg {
		position: relative;
		z-index: 1;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
		animation: lightningPulse 0.8s ease-in-out infinite;
	}

	.flash-badge {
		position: absolute;
		top: -10px;
		right: -10px;
		background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
		color: #ff4757;
		font-size: 10px;
		font-weight: 900;
		padding: 3px 8px;
		border-radius: 10px;
		letter-spacing: 1px;
		box-shadow:
			0 4px 12px rgba(255, 215, 0, 0.5),
			inset 0 1px 2px rgba(255, 255, 255, 0.8);
		animation: badgeFloat 1.5s ease-in-out infinite;
		border: 2px solid white;
		text-transform: uppercase;
		font-style: italic;
		z-index: 2;
	}

	.flash-sales-btn:hover {
		background: linear-gradient(135deg, #ff7d4d 0%, #ff5a69 100%);
		transform: translateY(-3px) scale(1.05);
		box-shadow:
			0 8px 25px rgba(255, 71, 87, 0.5),
			0 0 20px rgba(255, 71, 87, 0.4);
	}

	.flash-sales-btn:active {
		transform: translateY(-1px) scale(1.02);
	}

	@keyframes flashGlow {
		0%,
		100% {
			box-shadow: 0 4px 15px rgba(255, 71, 87, 0.3);
		}
		50% {
			box-shadow: 0 8px 30px rgba(255, 71, 87, 0.6);
		}
	}

	@keyframes lightningPulse {
		0%,
		100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.15);
		}
	}

	@keyframes shimmer {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}

	@keyframes borderPulse {
		0%,
		100% {
			opacity: 0;
			transform: scale(0.95);
		}
		50% {
			opacity: 0.6;
			transform: scale(1.05);
		}
	}

	@keyframes badgeFloat {
		0%,
		100% {
			transform: translateY(0) scale(1);
			opacity: 1;
		}
		50% {
			transform: translateY(-6px) scale(1.15);
			opacity: 0.9;
		}
	}

	.icon-btn {
		background: none;
		border: none;
		padding: 8px;
		cursor: pointer;
		color: #0b5d1e;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
		text-decoration: none;
		transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
		border-radius: 6px;
	}

	.icon-btn:hover:not(.hamburger-btn):not(.flash-sales-btn) {
		color: #0a3f17;
		background-color: rgba(11, 93, 23, 0.05);
		transform: translateY(-2px);
	}

	.icon-btn:active {
		transform: translateY(0);
	}

	.cart-btn {
		position: relative;
		padding: 8px;
	}

	.cart-btn:hover {
		background: linear-gradient(135deg, rgba(11, 93, 23, 0.08) 0%, rgba(11, 93, 23, 0.04) 100%);
		border-radius: 8px;
	}

	.cart-count {
		position: absolute;
		top: -8px;
		right: -8px;
		background: linear-gradient(135deg, #0b5d1e 0%, #0a3f17 100%);
		color: white;
		font-size: 11px;
		font-weight: 700;
		padding: 4px 8px;
		border-radius: 12px;
		min-width: 20px;
		text-align: center;
		line-height: 1;
		border: 2px solid white;
		box-shadow:
			0 2px 8px rgba(11, 93, 23, 0.3),
			inset 0 1px 2px rgba(255, 255, 255, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* Pulse animation for cart count */
	@keyframes pulse-badge {
		0%,
		100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.15);
		}
	}

	.cart-btn:hover .cart-count {
		animation: pulse-badge 0.5s ease-in-out;
	}

	/* Dropdown styles */
	.account-dropdown {
		position: relative;
		/* increase hit area and make icon more visible */
		padding: 4px 6px;
		border-radius: 6px;
	}

	.account-dropdown .icon-btn svg {
		width: 22px;
		height: 22px;
		stroke-width: 1.6;
	}

	.dropdown-menu {
		position: absolute;
		top: calc(100% + 6px);
		right: 0;
		background: white;
		border-radius: 12px;
		box-shadow: 0 10px 40px rgba(0, 0, 0, 0.12);
		min-width: 200px;
		padding: 8px;
		z-index: 9999;
		border: 1px solid rgba(0, 0, 0, 0.06);
		pointer-events: auto;
		backdrop-filter: blur(10px);
		animation: slideDown 0.2s ease-out;
	}

	/* keep dropdown visible when hovering near it */

	.dropdown-item {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 14px;
		color: #09240f;
		text-decoration: none;
		border-radius: 8px;
		transition: all 0.2s ease;
		font-size: 14px;
		font-weight: 500;
	}

	.dropdown-item:hover {
		background-color: #f0f7f2;
		color: #0a3f17;
		padding-left: 18px;
	}

	.dropdown-item svg {
		flex-shrink: 0;
	}

	.logout-btn {
		background: none;
		border: none;
		padding: 12px 14px;
		cursor: pointer;
		font-family: inherit;
	}

	.logout-btn:hover {
		background-color: #fee8e8;
		color: #d32f2f;
	}

	/* ============ MOBILE MENU STYLES ============ */

	/* Mobile Menu Button - Hidden on Desktop */
	.mobile-menu-toggle {
		display: none;
		background: none;
		border: none;
		padding: 8px 12px;
		cursor: pointer;
		color: #0b5d1e;
		transition: all 0.2s ease;
		border-radius: 6px;
	}

	.mobile-menu-toggle:hover {
		background-color: rgba(11, 93, 23, 0.05);
		transform: scale(1.1);
	}

	.mobile-menu-toggle:active {
		transform: scale(0.95);
	}

	.mobile-menu-toggle svg {
		stroke-width: 2.5;
	}

	/* Mobile Drawer Overlay */
	.mobile-drawer-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.5);
		z-index: 998;
		backdrop-filter: blur(4px);
	}

	/* Mobile Drawer Menu */
	.mobile-drawer {
		position: fixed;
		top: 0;
		right: 0;
		height: 100vh;
		width: 100%;
		max-width: 380px;
		background: white;
		z-index: 999;
		overflow-y: auto;
		box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
		display: flex;
		flex-direction: column;
	}

	/* Mobile Drawer Header */
	.mobile-drawer-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 18px 16px;
		border-bottom: 2px solid #e3efe7;
		background: linear-gradient(135deg, #0b5d1e 0%, #0a3f17 100%);
		position: sticky;
		top: 0;
		z-index: 1;
		box-shadow: 0 4px 12px rgba(11, 93, 23, 0.1);
	}

	.mobile-drawer-title {
		font-size: 20px;
		font-weight: 800;
		color: white;
		margin: 0;
		letter-spacing: 0.5px;
	}

	.mobile-close-btn {
		background: rgba(255, 255, 255, 0.15);
		border: none;
		padding: 10px;
		cursor: pointer;
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		border-radius: 8px;
		backdrop-filter: blur(10px);
	}

	.mobile-close-btn:hover {
		background-color: rgba(255, 255, 255, 0.25);
		transform: rotate(90deg) scale(1.1);
	}

	.mobile-close-btn:active {
		transform: rotate(90deg) scale(0.95);
	}

	/* Search in Mobile Drawer */
	.mobile-search-section {
		padding: 18px 16px;
		border-bottom: 2px solid #e3efe7;
		background: linear-gradient(135deg, #f4fbf6 0%, #f0f7f2 100%);
	}

	.mobile-search-container {
		position: relative;
		display: flex;
		align-items: center;
	}

	.mobile-search-input {
		width: 100%;
		padding: 12px 14px;
		padding-right: 42px;
		border: 2px solid #0b5d1e;
		border-radius: 10px;
		font-size: 15px;
		outline: none;
		background: white;
		transition: all 0.25s ease;
		box-shadow: 0 2px 8px rgba(11, 93, 23, 0.08);
	}

	.mobile-search-input:focus {
		border-color: #0b5d1e;
		box-shadow:
			0 4px 16px rgba(11, 93, 23, 0.15),
			inset 0 0 0 1px rgba(11, 93, 23, 0.1);
		transform: translateY(-2px);
	}

	.mobile-search-btn {
		position: absolute;
		right: 10px;
		background: linear-gradient(135deg, #0b5d1e 0%, #0a3f17 100%);
		border: none;
		padding: 8px;
		cursor: pointer;
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 6px;
		transition: all 0.2s ease;
	}

	.mobile-search-btn:hover {
		background: linear-gradient(135deg, #0a3f17 0%, #082813 100%);
		transform: scale(1.05);
	}

	.mobile-search-btn:active {
		transform: scale(0.95);
	}

	/* Menu Sections */
	.mobile-menu-section {
		padding: 0;
		border-bottom: 1px solid #e3efe7;
		margin-bottom: 2px;
	}

	.mobile-section-title {
		padding: 14px 16px;
		font-size: 11px;
		font-weight: 900;
		text-transform: uppercase;
		letter-spacing: 1px;
		color: #0b5d1e;
		background: linear-gradient(135deg, #f9fbfa 0%, #f4fbf6 100%);
		border-left: 4px solid #0b5d1e;
	}

	/* Menu Items */
	.mobile-menu-item {
		display: flex;
		align-items: center;
		gap: 14px;
		padding: 15px 16px;
		color: #09240f;
		text-decoration: none;
		border: none;
		background: none;
		cursor: pointer;
		font-family: inherit;
		font-size: 15px;
		font-weight: 500;
		transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
		text-align: left;
		border-left: 4px solid transparent;
		position: relative;
	}

	.mobile-menu-item::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 4px;
		background: linear-gradient(180deg, transparent 0%, #0b5d1e 50%, transparent 100%);
		opacity: 0;
		transition: opacity 0.25s ease;
	}

	.mobile-menu-item:hover {
		background: linear-gradient(90deg, rgba(11, 93, 23, 0.05) 0%, transparent 100%);
		color: #0a3f17;
		padding-left: 20px;
	}

	.mobile-menu-item:hover::before {
		opacity: 1;
	}

	.mobile-menu-item:active {
		background-color: rgba(11, 93, 23, 0.08);
		transform: translateX(-2px);
	}

	.mobile-menu-item svg {
		flex-shrink: 0;
		width: 22px;
		height: 22px;
		stroke-width: 2;
		transition: all 0.2s ease;
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.05));
	}

	.mobile-menu-item:hover svg {
		transform: scale(1.1) translateX(2px);
		filter: drop-shadow(0 2px 4px rgba(11, 93, 23, 0.15));
	}

	.mobile-logout {
		color: #d32f2f;
		margin-top: 8px;
	}

	.mobile-logout:hover {
		background: linear-gradient(90deg, rgba(211, 47, 47, 0.08) 0%, transparent 100%);
		color: #d32f2f;
	}

	.mobile-logout::before {
		background: linear-gradient(180deg, transparent 0%, #d32f2f 50%, transparent 100%) !important;
	}

	.mobile-login {
		background: linear-gradient(135deg, #0b5d1e 0%, #0a3f17 100%);
		font-weight: 600;
		font-size: 16px;
		margin: 16px 8px;
		padding: 16px 16px !important;
		border-radius: 10px;
		border-left: none !important;
		color: white;
		box-shadow: 0 4px 12px rgba(11, 93, 23, 0.2);
		justify-content: center;
	}

	.mobile-login:hover {
		background: linear-gradient(135deg, #0a3f17 0%, #082813 100%);
		border-left: none !important;
		padding-left: 16px !important;
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(11, 93, 23, 0.3);
	}

	.mobile-login::before {
		display: none !important;
	}

	/* Mobile Flash Sales Button (Full Width) */
	.mobile-flash-sales-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 12px;
		padding: 16px 16px;
		background: linear-gradient(135deg, #ff6b35 0%, #ff4757 100%);
		color: white !important;
		text-decoration: none;
		border: none;
		cursor: pointer;
		font-weight: 700;
		font-size: 16px;
		border-radius: 12px;
		margin: 16px 8px;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		font-family: inherit;
		position: relative;
		overflow: hidden;
		box-shadow: 0 6px 20px rgba(255, 71, 87, 0.3);
	}

	.mobile-flash-sales-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
		transition: left 0.5s ease;
	}

	.mobile-flash-sales-btn:hover::before {
		left: 100%;
	}

	.mobile-flash-sales-btn:hover {
		background: linear-gradient(135deg, #ff7d4d 0%, #ff5a69 100%);
		box-shadow: 0 8px 25px rgba(255, 71, 87, 0.45);
		transform: translateY(-3px) scale(1.02);
	}

	.mobile-flash-sales-btn:active {
		transform: translateY(-1px) scale(0.98);
	}

	.mobile-flash-sales-btn svg {
		width: 22px;
		height: 22px;
		flex-shrink: 0;
		position: relative;
		z-index: 1;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
		transition: all 0.2s ease;
	}

	.mobile-flash-sales-btn:hover svg {
		transform: scale(1.1);
	}

	/* Hide Desktop Elements on Mobile */
	@media (max-width: 768px) {
		.search-section {
			display: none;
		}

		.category-menu-toggle {
			display: none;
		}

		.hamburger-btn {
			display: none;
		}

		.flash-sales-btn {
			display: none;
		}

		.mobile-menu-toggle {
			display: flex;
			align-items: center;
			justify-content: center;
		}

		.header-content {
			justify-content: space-between;
			padding: 12px 16px;
		}

		.icons-section {
			gap: 8px;
		}

		.icon-btn {
			padding: 6px;
		}

		/* Hide all icons on mobile, only show mobile menu button */
		.icon-btn {
			display: none;
		}

		.account-dropdown {
			display: none;
		}

		.cart-btn {
			display: none;
		}

		/* Wishlist button hidden on mobile */
		button[aria-label='Wishlist'] {
			display: none;
		}

		/* Mobile drawer adjustments */
		.mobile-drawer {
			max-width: 100%;
			width: 100%;
		}
	}

	/* Tablet adjustments */
	@media (max-width: 1024px) and (min-width: 769px) {
		.search-section {
			max-width: 400px;
		}

		.hamburger-btn .menu-label {
			display: inline;
		}

		.icons-section {
			gap: 10px;
		}
	}

	/* Desktop - Show all icons */
	@media (min-width: 769px) {
		.mobile-menu-toggle {
			display: none !important;
		}

		.icon-btn {
			display: flex !important;
		}

		.account-dropdown {
			display: flex !important;
		}

		.cart-btn {
			display: flex !important;
		}
	}
</style>
