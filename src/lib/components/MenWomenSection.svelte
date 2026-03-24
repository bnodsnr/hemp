<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	import { getProductUrl } from '$lib/utils/url';
	import { handleAddToCart } from '$lib/utils/cart';

	let activeTab = $state('men');

	const { menProducts = [], womenProducts = [] } = $props();

	function switchTab(tab: string) {
		activeTab = tab;
	}

	let currentProducts = $derived(activeTab === 'men' ? menProducts : womenProducts);
</script>

<section class="section">
	<div class="container">
		<div class="section-header">
			<h2 class="section-title">Shop by Gender</h2>
			<p class="section-subtitle">Discover products tailored for men and women</p>
		</div>

		<div class="tab-navigation">
			<button
				class="tab-btn {activeTab === 'men' ? 'active' : ''}"
				onclick={() => switchTab('men')}
			>
				Men's Collection
			</button>
			<button
				class="tab-btn {activeTab === 'women' ? 'active' : ''}"
				onclick={() => switchTab('women')}
			>
				Women's Collection
			</button>
		</div>

		<div class="products-grid">
			{#each currentProducts as product (product.id)}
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
							<span class="current-price">NPR {product.regular_price ?? product.price}</span>
							{#if product.sales_price && product.sales_price < (product.regular_price ?? product.price)}
								<span class="original-price">NPR {product.sales_price}</span>
							{/if}
						</div>
						<button
							class="add-to-cart-btn"
							onclick={(e) => {
								e.preventDefault();
								e.stopPropagation();
								handleAddToCart(product);
							}}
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
		margin-bottom: 20px;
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
	.tab-navigation {
		display: flex;
		justify-content: center;
		gap: 6px;
		margin-bottom: 24px;
		background: #fff;
		padding: 4px;
		border-radius: 30px;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
		max-width: 400px;
		margin-left: auto;
		margin-right: auto;
	}
	.tab-btn {
		background: transparent;
		border: none;
		padding: 10px 24px;
		border-radius: 24px;
		cursor: pointer;
		font-weight: 600;
		font-size: 0.85rem;
		transition: all 0.2s ease;
		color: #6b7280;
	}
	.tab-btn.active {
		background: #0b5d1e;
		color: white;
	}
	.tab-btn:hover:not(.active) {
		background: #f3f4f6;
		color: #374151;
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
		transition:
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}
	.product-card:hover {
		box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
		transform: translateY(-2px);
	}
	.product-image {
		aspect-ratio: 4 / 3;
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
		.tab-btn {
			padding: 8px 16px;
			font-size: 0.8rem;
		}
	}
</style>
