<script lang="ts">
	import { base } from '$app/paths';
	import { cartCount } from '$lib/stores/cart';
	import { fade, scale } from 'svelte/transition';

	interface Props {
		showLabel?: boolean;
		size?: 'sm' | 'md' | 'lg';
		color?: string;
	}

	let { showLabel = false, size = 'md', color = 'currentColor' }: Props = $props();

	const sizeMap = {
		sm: 20,
		md: 24,
		lg: 28
	};

	const iconSize = $derived(sizeMap[size]);
</script>

<a href="{base}/cart" class="cart-icon-link" class:has-label={showLabel}>
	<div class="cart-icon-wrapper">
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={iconSize}
			height={iconSize}
			viewBox="0 0 24 24"
			fill="none"
			stroke={color}
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class="cart-icon"
		>
			<circle cx="9" cy="21" r="1"></circle>
			<circle cx="20" cy="21" r="1"></circle>
			<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
		</svg>

		{#if $cartCount > 0}
			<span class="cart-badge" transition:scale={{ duration: 200 }}>
				{$cartCount > 99 ? '99+' : $cartCount}
			</span>
		{/if}
	</div>

	{#if showLabel}
		<span class="cart-label">
			Cart
			{#if $cartCount > 0}
				<span class="cart-count-text">({$cartCount})</span>
			{/if}
		</span>
	{/if}
</a>

<style>
	.cart-icon-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: inherit;
		padding: 0.5rem;
		border-radius: 0.5rem;
		transition: all 0.2s;
		position: relative;
	}

	.cart-icon-link:hover {
		background: rgba(0, 0, 0, 0.05);
	}

	.cart-icon-wrapper {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.cart-icon {
		display: block;
	}

	.cart-badge {
		position: absolute;
		top: -8px;
		right: -8px;
		background: #ef4444;
		color: white;
		font-size: 0.65rem;
		font-weight: 700;
		padding: 2px 6px;
		border-radius: 9999px;
		min-width: 18px;
		height: 18px;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
		line-height: 1;
	}

	.cart-label {
		font-size: 0.95rem;
		font-weight: 500;
		white-space: nowrap;
	}

	.cart-count-text {
		font-size: 0.85rem;
		opacity: 0.7;
	}

	/* Pulse animation for new items */
	@keyframes pulse {
		0%,
		100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.1);
		}
	}

	.cart-badge {
		animation: pulse 0.5s ease-in-out;
	}

	/* Responsive */
	@media (max-width: 640px) {
		.cart-icon-link.has-label {
			padding: 0.375rem;
		}

		.cart-label {
			font-size: 0.875rem;
		}
	}
</style>
