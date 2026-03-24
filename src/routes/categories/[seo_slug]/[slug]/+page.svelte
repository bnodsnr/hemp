<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import type { PageData } from './$types';
	import { getImageUrl } from '$lib/utils/image';
	import { getProductUrl } from '$lib/utils/url';
	import { handleAddToCart } from '$lib/utils/cart';

	let { data }: { data: PageData } = $props();
	const settingsData = data.settingsData || [];
	let isAddingToCart = $state(false);

	// Use actual products from the API data
	const products = $derived(data?.products || []);
</script>

<svelte:head>
	<title>{data.category?.name || 'Category'} - Hemp Products</title>
	<meta
		name="description"
		content="Browse {data.category?.name || 'our'} hemp products collection"
	/>
</svelte:head>

<Topbar {settingsData} />

<main class="categories-page">
	<div class="container">
		<!-- Category Hero Banner -->
		{#if data.category?.featured_image}
			<div class="category-hero">
				<div class="hero-image">
					<img
						src={getImageUrl(data.category.featured_image)}
						alt={data.category.name}
						loading="eager"
					/>
					<div class="hero-overlay"></div>
				</div>
				<div class="hero-content">
					<nav class="breadcrumb-hero">
						<a href="/">Home</a>
						<span class="separator">›</span>
						<span class="current">{data.category.name}</span>
					</nav>
					<h1 class="hero-title">{data.category.name}</h1>
					{#if data.category.description}
						<p class="hero-description">
							{data.category.description.slice(0, 150)}{data.category.description.length > 150
								? '...'
								: ''}
						</p>
					{/if}
				</div>
			</div>
		{:else}
			<!-- Breadcrumb (fallback when no image) -->
			<nav class="breadcrumb">
				<a href="/">Home</a>
				<span class="separator"></span>
				<span class="current">{data.category?.name || 'Categories'}</span>
			</nav>
		{/if}

		<!-- Products Section -->
		<div class="products-section">
			{#if !data.category?.featured_image}
				<div class="section-header">
					<h1>{data.category?.name || 'Category'}</h1>
					{#if data.category?.description}
						<p class="category-description">{data.category.description}</p>
					{/if}
				</div>
			{/if}

			{#if products.length > 0}
				<div class="products-grid">
					{#each products as product}
						<a href={getProductUrl(product)} class="product-card">
							<!-- Product Image -->
							<div class="product-image">
								<img
									src={getImageUrl(product.main_image || product.image)}
									alt={product.name}
									loading="lazy"
								/>
								{#if product.sales_price && product.regular_price > product.sales_price}
									<div class="discount-badge">
										-{Math.round(
											((product.regular_price - product.sales_price) / product.regular_price) * 100
										)}%
									</div>
								{/if}
							</div>

							<!-- Product Info -->
							<div class="product-info">
								<h3 class="product-name">{product.name}</h3>
								<div class="product-price">
									<span class="current-price"
										>NPR {product.sales_price || product.regular_price}</span
									>
									{#if product.sales_price && product.regular_price > product.sales_price}
										<span class="original-price">NPR {product.regular_price}</span>
									{/if}
								</div>

								<!-- Add to Cart -->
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
			{:else}
				<div class="no-products">
					<div class="no-products-icon">🔍</div>
					<h3>No Products Found</h3>
					<p>No products available in this category yet</p>
				</div>
			{/if}
		</div>
	</div>
</main>
<Footer />

<style>
	.categories-page {
		background: #fafafa;
		min-height: 100vh;
		padding: 20px 0 40px;
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 10px 20px;
	}

	/* Category Hero Section */
	.category-hero {
		position: relative;
		height: 280px;
		border-radius: 10px;
		overflow: hidden;
		/* margin-top: 80px;
		margin-bottom: 32px; */
		margin-bottom: 32px;
		box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
	}

	.hero-image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}

	.hero-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, rgba(9, 36, 15, 0.7) 0%, rgba(9, 36, 15, 0.75) 100%);
	}

	.hero-content {
		position: relative;
		z-index: 2;
		height: 100%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding: 40px 48px;
		color: white;
	}

	.breadcrumb-hero {
		margin-bottom: 16px;
		font-size: 14px;
		display: flex;
		align-items: center;
		gap: 8px;
		opacity: 0.95;
	}

	.breadcrumb-hero a {
		color: white;
		text-decoration: none;
		transition: opacity 0.2s;
		font-weight: 500;
	}

	.breadcrumb-hero a:hover {
		opacity: 0.8;
		text-decoration: underline;
	}

	.breadcrumb-hero .separator {
		color: rgba(255, 255, 255, 0.7);
		font-size: 16px;
	}

	.breadcrumb-hero .current {
		color: white;
		font-weight: 600;
	}

	.hero-title {
		font-size: 42px;
		font-weight: 900;
		margin-bottom: 12px;
		letter-spacing: -1px;
		text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
		line-height: 1.1;
	}

	.hero-description {
		font-size: 16px;
		line-height: 1.6;
		max-width: 700px;
		opacity: 0.95;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
		font-weight: 400;
	}

	/* Regular Breadcrumb (fallback) */
	.breadcrumb {
		margin-top: 80px;
		margin-bottom: 32px;
		font-size: 14px;
		color: #6b7280;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 8px;
	}

	.breadcrumb a {
		color: #059669;
		text-decoration: none;
		transition: color 0.2s;
	}

	.breadcrumb a:hover {
		color: #047857;
		text-decoration: underline;
	}

	.breadcrumb .separator {
		color: #d1d5db;
	}

	.breadcrumb .current {
		color: #111827;
		font-weight: 600;
	}

	/* Products Section */
	.products-section {
		margin-top: 20px;
	}

	.section-header {
		max-width: 600px;
		margin: 0 auto 30px;
		text-align: center;
	}

	.section-header h1 {
		font-size: 2rem;
		font-weight: 700;
		color: #09240f;
		margin: 0 0 8px 0;
		letter-spacing: -0.02em;
	}

	.category-description {
		font-size: 1rem;
		color: #6b7280;
		margin: 0;
		font-weight: 400;
	}

	/* Products Grid */
	.products-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 18px;
	}

	/* Product Card */
	.product-card {
		background: white;
		border-radius: 10px;
		overflow: hidden;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
		border: 1px solid #e5e7eb;
		text-decoration: none;
		color: inherit;
		display: flex;
		flex-direction: column;
	}

	.product-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

	/* No Products State */
	.no-products {
		text-align: center;
		padding: 80px 32px;
		background: #f9fafb;
		border-radius: 16px;
		border: 2px dashed #d1d5db;
	}

	.no-products-icon {
		font-size: 64px;
		margin-bottom: 20px;
		opacity: 0.5;
	}

	.no-products h3 {
		font-size: 24px;
		font-weight: 700;
		color: #111827;
		margin-bottom: 12px;
	}

	.no-products p {
		color: #6b7280;
		font-size: 16px;
		margin-bottom: 24px;
	}

	.reset-btn {
		background: #059669;
		color: white;
		border: none;
		padding: 12px 32px;
		border-radius: 10px;
		font-weight: 600;
		font-size: 15px;
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.reset-btn:hover {
		background: #047857;
		transform: translateY(-2px);
		box-shadow: 0 8px 20px rgba(5, 150, 105, 0.3);
	}

	/* Product Image */
	.product-image {
		position: relative;
		aspect-ratio: 4/3;
		overflow: hidden;
		background: #f5f5f5;
	}

	.product-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.product-card:hover .product-image img {
		transform: scale(1.03);
	}

	/* Discount Badge */
	.discount-badge {
		position: absolute;
		top: 8px;
		left: 8px;
		background: #16a34a;
		color: white;
		padding: 2px 8px;
		border-radius: 4px;
		font-size: 0.7rem;
		font-weight: 600;
	}

	/* Product Info */
	.product-info {
		padding: 10px 12px;
		display: flex;
		flex-direction: column;
		flex: 1;
		background: white;
	}

	.product-name {
		font-size: 0.85rem;
		font-weight: 600;
		color: #1f2937;
		margin: 0 0 6px 0;
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.product-card:hover .product-name {
		color: #0b5d1e;
	}

	/* Price */
	.product-price {
		display: flex;
		align-items: baseline;
		gap: 6px;
		margin-bottom: 8px;
	}

	.current-price {
		font-size: 0.9rem;
		font-weight: 700;
		color: #0b5d1e;
	}

	.original-price {
		font-size: 0.75rem;
		color: #9ca3af;
		text-decoration: line-through;
	}

	/* Add to Cart Button */
	.add-to-cart-btn {
		width: 100%;
		background: #0b5d1e;
		color: white;
		border: none;
		padding: 8px;
		border-radius: 6px;
		font-weight: 600;
		font-size: 0.8rem;
		cursor: pointer;
		transition: background 0.2s ease;
		margin-top: auto;
		font-family: inherit;
	}

	.add-to-cart-btn:hover {
		background: #1a8a35;
	}

	/* Responsive Design */
	@media (max-width: 1200px) {
		.container {
			padding: 0 20px;
		}

		.products-grid {
			grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
			gap: 16px;
		}
	}

	@media (max-width: 1024px) {
		.products-grid {
			grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
			gap: 16px;
		}
	}

	@media (max-width: 768px) {
		.categories-page {
			padding: 50px 0;
		}

		.container {
			padding: 0 16px;
		}

		.breadcrumb {
			margin-top: 70px;
			margin-bottom: 24px;
		}

		.category-hero {
			height: 220px;
			margin-top: 70px;
			margin-bottom: 24px;
		}

		.hero-content {
			padding: 28px 32px;
		}

		.hero-title {
			font-size: 32px;
		}

		.hero-description {
			font-size: 14px;
		}

		.section-header h1 {
			font-size: 1.75rem;
		}

		.products-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 16px;
		}
	}

	@media (max-width: 480px) {
		.section-header h1 {
			font-size: 1.5rem;
		}

		.products-grid {
			grid-template-columns: 1fr;
			gap: 14px;
		}

		.product-info {
			padding: 10px 12px;
		}

		.categories-page {
			padding: 12px 0 24px;
		}

		.container {
			padding: 0 12px;
		}

		.breadcrumb {
			margin-top: 65px;
		}

		.category-hero {
			height: 180px;
			margin-top: 65px;
			margin-bottom: 20px;
		}

		.hero-content {
			padding: 20px 24px;
		}

		.breadcrumb-hero {
			margin-bottom: 12px;
			font-size: 12px;
		}

		.hero-title {
			font-size: 24px;
			margin-bottom: 8px;
		}

		.hero-description {
			font-size: 13px;
			line-height: 1.5;
		}

		.product-info {
			padding: 14px;
		}

		.product-name {
			font-size: 15px;
		}

		.current-price {
			font-size: 20px;
		}
	}
</style>
