<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	import { getProductUrl } from '$lib/utils/url';
	import { handleAddToCart } from '$lib/utils/cart';

	const { allproducts = [] } = $props();
	let isAddingToCart = $state(false);
</script>

<section class="section">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">Explore Our Collection</h2>
			<p class="section-subtitle">Premium, natural products crafted with care.</p>
		</div>

		<div class="products-grid">
			{#each allproducts as product (product.id)}
				<a href={getProductUrl(product)} class="product-card">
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
							{#if product.sales_price && product.sales_price < product.regular_price}
								<span class="current-price">NPR {product.sales_price}</span>
								<span class="original-price">NPR {product.regular_price}</span>
							{:else}
								<span class="current-price">NPR {product.regular_price}</span>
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

		<div class="view-all-container">
			<a href="/products" class="view-all-btn">
				View All Products
				<svg
					class="arrow-icon"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					width="16"
					height="16"
				>
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</a>
		</div>
	</div>
</section>

<style>
	.section {
		background: #f4fbf6;
		padding: 40px 0;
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
	.section-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #0b5d1e;
		margin: 0 0 4px 0;
		letter-spacing: -0.5px;
	}
	.section-subtitle {
		font-size: 0.9rem;
		color: #4b5563;
		margin: 0;
	}
	.products-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 14px;
		margin-bottom: 28px;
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
		transition:
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}
	.product-card:hover {
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
		transform: translateY(-2px);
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
	.view-all-container {
		display: flex;
		justify-content: center;
	}
	.view-all-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #0b5d1e;
		color: #fff;
		text-decoration: none;
		padding: 10px 28px;
		border-radius: 24px;
		font-size: 0.9rem;
		font-weight: 600;
		transition: background 0.2s ease;
	}
	.view-all-btn:hover {
		background: #094a17;
	}
	.arrow-icon {
		width: 16px;
		height: 16px;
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
