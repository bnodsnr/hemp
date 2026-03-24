<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	import { getProductUrl } from '$lib/utils/url';
	import { handleAddToCart } from '$lib/utils/cart';
	import { onMount, onDestroy } from 'svelte';

	let { flashSalesData } = $props();
	let flashSaleProducts = flashSalesData ?? [];
	let isAddingToCart = $state(false);

	let timeLeft = $state({
		days: 2,
		hours: 15,
		minutes: 23,
		seconds: 45
	});

	let countdownInterval: ReturnType<typeof setInterval>;

	function startCountdown() {
		countdownInterval = setInterval(() => {
			if (timeLeft.seconds > 0) {
				timeLeft.seconds--;
			} else if (timeLeft.minutes > 0) {
				timeLeft.minutes--;
				timeLeft.seconds = 59;
			} else if (timeLeft.hours > 0) {
				timeLeft.hours--;
				timeLeft.minutes = 59;
				timeLeft.seconds = 59;
			} else if (timeLeft.days > 0) {
				timeLeft.days--;
				timeLeft.hours = 23;
				timeLeft.minutes = 59;
				timeLeft.seconds = 59;
			}
			timeLeft = { ...timeLeft };
		}, 1000);
	}

	onMount(() => {
		startCountdown();
	});

	onDestroy(() => {
		if (countdownInterval) {
			clearInterval(countdownInterval);
		}
	});
</script>

<section class="section">
	<div class="container">
		<div class="section-header">
			<div class="title-row">
				<h2 class="section-title">⚡ Flash Sales</h2>
				<div class="countdown-timer">
					<span class="timer-label">Ends in:</span>
					<div class="timer-blocks">
						<span class="timer-block">{String(timeLeft.days).padStart(2, '0')}d</span>
						<span class="timer-sep">:</span>
						<span class="timer-block">{String(timeLeft.hours).padStart(2, '0')}h</span>
						<span class="timer-sep">:</span>
						<span class="timer-block">{String(timeLeft.minutes).padStart(2, '0')}m</span>
						<span class="timer-sep">:</span>
						<span class="timer-block">{String(timeLeft.seconds).padStart(2, '0')}s</span>
					</div>
				</div>
			</div>
			<p class="section-subtitle">Limited time offers – grab them while they last!</p>
		</div>

		<div class="products-grid">
			{#each flashSaleProducts as product (product.id)}
				<a href={getProductUrl(product)} class="product-card">
					{#if product.discount > 0}
						<span class="sale-badge">SALE</span>
					{/if}
					<div class="product-image">
						<img
							src={getImageUrl(product.image)}
							alt={product.name}
							loading="lazy"
							decoding="async"
							width="280"
							height="210"
						/>
					</div>
					<div class="product-info">
						<h3 class="product-name">{product.name}</h3>
						<div class="product-price">
							<span class="current-price">NPR {product.sales_price || product.regular_price}</span>
							{#if product.regular_price > product.sales_price}
								<span class="original-price">NPR {product.regular_price}</span>
							{/if}
						</div>
						<button
							class="add-to-cart-btn"
							onclick={(e) => {
								e.preventDefault();
								e.stopPropagation();
								handleAddToCart(product);
							}}
							disabled={isAddingToCart}
						>
							Add to Cart
						</button>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.section {
		padding: 40px 0;
		background: #f4fbf6;
	}
	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 20px;
	}
	.section-header {
		text-align: center;
		margin-bottom: 24px;
	}
	.title-row {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 16px;
		flex-wrap: wrap;
		margin-bottom: 4px;
	}
	.section-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #0b5d1e;
		margin: 0;
		letter-spacing: -0.5px;
	}
	.section-subtitle {
		font-size: 0.9rem;
		color: #4b5563;
		margin: 0;
	}
	.countdown-timer {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 6px 14px;
		border-radius: 8px;
		border: 1.5px solid #0b5d1e;
		color: #0b5d1e;
	}
	.timer-label {
		font-weight: 600;
		font-size: 0.8rem;
	}
	.timer-blocks {
		display: flex;
		align-items: center;
		gap: 2px;
	}
	.timer-block {
		font-size: 0.85rem;
		font-weight: 700;
		background: rgba(11, 93, 30, 0.08);
		padding: 2px 6px;
		border-radius: 4px;
	}
	.timer-sep {
		font-weight: 700;
		font-size: 0.85rem;
	}

	.products-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 14px;
	}
	.product-card {
		background: #fff;
		border-radius: 10px;
		overflow: hidden;
		border: 1px solid #e5e7eb;
		text-decoration: none;
		color: inherit;
		display: flex;
		flex-direction: column;
		position: relative;
		transition:
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}
	.product-card:hover {
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
		transform: translateY(-2px);
	}
	.sale-badge {
		position: absolute;
		top: 8px;
		right: 8px;
		background: #16a34a;
		color: white;
		padding: 3px 8px;
		border-radius: 4px;
		font-size: 0.65rem;
		font-weight: 700;
		z-index: 2;
		text-transform: uppercase;
		letter-spacing: 0.4px;
	}
	.product-image {
		aspect-ratio: 3 / 4;
		overflow: hidden;
		background: #f3f4f6;
	}
	.product-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		transition: transform 0.25s ease;
	}
	.product-card:hover .product-image img {
		transform: scale(1.04);
	}
	.product-info {
		padding: 10px 12px 12px;
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.product-name {
		font-size: 0.85rem;
		font-weight: 600;
		color: #1a1a1a;
		line-height: 1.3;
		margin: 0;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.product-price {
		display: flex;
		align-items: baseline;
		gap: 6px;
		margin-top: 2px;
	}
	.current-price {
		color: #0b5d1e;
		font-weight: 700;
		font-size: 0.95rem;
	}
	.original-price {
		color: #9ca3af;
		text-decoration: line-through;
		font-size: 0.8rem;
	}
	.add-to-cart-btn {
		width: 100%;
		background: #0b5d1e;
		color: white;
		border: none;
		padding: 7px 12px;
		border-radius: 6px;
		font-weight: 600;
		font-size: 0.8rem;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		transition: background 0.2s ease;
		margin-top: auto;
	}
	.add-to-cart-btn:hover {
		background: #094a17;
	}

	@media (max-width: 1024px) {
		.products-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}
	@media (max-width: 768px) {
		.section {
			padding: 28px 0;
		}
		.section-title {
			font-size: 1.4rem;
		}
		.products-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 10px;
		}
		.title-row {
			flex-direction: column;
			gap: 10px;
		}
	}
	@media (max-width: 480px) {
		.container {
			padding: 0 12px;
		}
		.products-grid {
			gap: 8px;
		}
		.product-info {
			padding: 8px 10px 10px;
		}
		.product-name {
			font-size: 0.8rem;
		}
		.current-price {
			font-size: 0.85rem;
		}
		.add-to-cart-btn {
			padding: 6px 10px;
			font-size: 0.75rem;
		}
	}
</style>
