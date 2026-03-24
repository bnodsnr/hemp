<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import { onMount } from 'svelte';
	import { env } from '$env/dynamic/public';
	import { getImageUrl } from '$lib/utils/image';
	import { getProductUrl } from '$lib/utils/url';
	import { handleAddToCart } from '$lib/utils/cart';

	let selectedBrand = $state('');
	let selectedColor = $state('');
	let priceRange = $state([0, 10000]);
	let sortBy = $state('featured');
	let currentPage = $state(1);
	let itemsPerPage = $state(12);
	let isLoading = $state(true);

	let brands: any[] = $state([]);
	let allProducts: any[] = $state([]);
	let colors = [
		{ name: 'Rose Crimson', value: 'rose-crimson', color: '#dc2626' },
		{ name: 'Super Yellow', value: 'super-yellow', color: '#eab308' },
		{ name: 'Lavender Blue', value: 'lavender-blue', color: '#8b5cf6' },
		{ name: 'Watermelon Purple', value: 'watermelon-purple', color: '#a855f7' },
		{ name: 'Argentinian Green', value: 'argentinian-green', color: '#059669' },
		{ name: 'Friendly Blue', value: 'friendly-blue', color: '#3b82f6' },
		{ name: 'Yellow Hair', value: 'yellow-hair', color: '#f59e0b' }
	];

	onMount(async () => {
		await Promise.all([fetchCategories(), fetchProducts()]);
		isLoading = false;
	});

	async function fetchCategories() {
		try {
			const url = `${env.PUBLIC_BASE_URL || ''}/api/get-categories/`;
			const res = await fetch(url);
			if (res.ok) {
				const data = await res.json();
				// Extract categories from the data array or categories field
				const categories = data.data || data.categories || [];
				brands = categories.map((cat: any) => cat.name);
			}
		} catch (error) {
			console.error('Failed to fetch categories:', error);
		}
	}

	async function fetchProducts() {
		try {
			const url = `${env.PUBLIC_BASE_URL || ''}/api/paginated-products/`;
			const res = await fetch(url);
			if (res.ok) {
				const data = await res.json();
				// Extract results from paginated response
				const products = data.results || data;
				allProducts = products.map((product: any) => ({
					id: product.id,
					name: product.name,
					brand: product.category?.name || 'Unknown',
					price: parseFloat(product.sale_price || product.regular_price || 0),
					originalPrice: parseFloat(product.regular_price || 0),
					discount: product.sale_price
						? Math.round(
								((product.regular_price - product.sale_price) / product.regular_price) * 100
							)
						: 0,
					rating: 4.5, // Default rating if not available
					reviews: 0,
					image: product.image || product.images?.[0]?.image || '',
					slug: product.slug,
					colors: [] // Will be populated from product data if available
				}));
			}
		} catch (error) {
			console.error('Failed to fetch products:', error);
		}
	}

	let filteredProducts = $derived(
		allProducts.filter((product) => {
			const brandMatch = !selectedBrand || product.brand === selectedBrand;
			const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
			return brandMatch && priceMatch;
		})
	);

	let totalPages = $derived(Math.ceil(filteredProducts.length / itemsPerPage));
	let paginatedProducts = $derived(
		filteredProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
	);

	function clearFilters() {
		selectedBrand = '';
		priceRange = [0, 10000];
		currentPage = 1;
	}

	function changePage(page: number) {
		currentPage = page;
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}

	function goToProduct(slug: string) {
		window.location.href = `/product/${slug}`;
	}
</script>

<Topbar />

<!-- Breadcrumb strip – matches product detail page -->
<div class="breadcrumb-strip">
	<div class="bc-container">
		<nav class="breadcrumb" aria-label="Breadcrumb">
			<a href="/">
				<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="14" height="14">
					<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" stroke-width="2" />
				</svg>
				Home
			</a>
			<span class="bc-sep">›</span>
			<span class="bc-current">All Products</span>
		</nav>
	</div>
</div>

<main class="categories-page">
	<div class="container">
		<div class="page-layout">
			<!-- Sidebar Filters -->
			<aside class="sidebar">
				<div class="filter-header">
					<h3>Filters</h3>
					<button class="clear-btn" onclick={clearFilters}>Clear</button>
				</div>

				<!-- Brand Type Filter -->
				<div class="filter-section">
					<h4>Brand Type</h4>
					<div class="filter-options">
						{#each brands as brand}
							<label class="filter-option">
								<input
									type="radio"
									bind:group={selectedBrand}
									value={brand}
									onchange={() => (currentPage = 1)}
								/>
								<span class="checkmark"></span>
								{brand}
							</label>
						{/each}
					</div>
				</div>

				<!-- Color Filter -->
				<!-- <div class="filter-section">
					<h4>Colour</h4>
					<div class="color-options">
						{#each colors as color}
							<button
								class="color-option {selectedColor === color.value ? 'selected' : ''}"
								style="background-color: {color.color}"
								title={color.name}
								onclick={() => {
									selectedColor = selectedColor === color.value ? '' : color.value;
									currentPage = 1;
								}}
							>
								{#if selectedColor === color.value}
									<span class="check">✓</span>
								{/if}
							</button>
						{/each}
					</div>
				</div> -->

				<!-- Price Range Filter -->
				<div class="filter-section">
					<h4>Price range</h4>
					<div class="price-range">
						<div class="price-inputs">
							<input
								type="number"
								bind:value={priceRange[0]}
								placeholder="Min"
								oninput={() => (currentPage = 1)}
							/>
							<span>-</span>
							<input
								type="number"
								bind:value={priceRange[1]}
								placeholder="Max"
								oninput={() => (currentPage = 1)}
							/>
						</div>
						<div class="price-slider">
							<input
								type="range"
								min="0"
								max="100"
								bind:value={priceRange[0]}
								oninput={() => (currentPage = 1)}
							/>
							<input
								type="range"
								min="0"
								max="100"
								bind:value={priceRange[1]}
								oninput={() => (currentPage = 1)}
							/>
						</div>
					</div>
				</div>

				<button class="apply-filter-btn">Apply Filter</button>
			</aside>

			<!-- Main Content -->
			<div class="main-content">
				<!-- Header with Sort -->
				<div class="content-header">
					<div class="results-info">
						<h2>Products</h2>
						<p>
							{isLoading
								? 'Loading products...'
								: `Showing ${paginatedProducts.length} of ${filteredProducts.length} products`}
						</p>
					</div>
					<div class="sort-section">
						<label for="sort">Sort by:</label>
						<select id="sort" bind:value={sortBy}>
							<option value="featured">Featured</option>
							<option value="price-low">Price: Low to High</option>
							<option value="price-high">Price: High to Low</option>
							<option value="rating">Customer Rating</option>
							<option value="newest">Newest</option>
						</select>
					</div>
				</div>

				<!-- Loading State -->
				{#if isLoading}
					<div class="loading-container">
						<p>Loading products...</p>
					</div>
				{:else if paginatedProducts.length === 0}
					<div class="no-products">
						<p>No products found. Try adjusting your filters.</p>
					</div>
				{:else}
					<!-- Products Grid -->
					<div class="products-grid">
						{#each paginatedProducts as product}
							<a href={getProductUrl(product)} class="product-card">
								<div class="product-image">
									<img src={getImageUrl(product.image)} alt={product.name} loading="lazy" />
									{#if product.discount > 0}
										<div class="discount-badge">-{product.discount}%</div>
									{/if}
								</div>
								<div class="product-info">
									<h3 class="product-name">{product.name}</h3>
									<div class="product-price">
										<span class="current-price">NPR {product.price.toLocaleString()}</span>
										{#if product.originalPrice > product.price}
											<span class="original-price"
												>NPR {product.originalPrice.toLocaleString()}</span
											>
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

					<!-- Pagination -->
					<div class="pagination">
						<button
							class="page-btn"
							disabled={currentPage === 1}
							onclick={() => changePage(currentPage - 1)}
						>
							&laquo;
						</button>

						{#each Array(totalPages) as _, i}
							{@const page = i + 1}
							<button
								class="page-btn {currentPage === page ? 'active' : ''}"
								onclick={() => changePage(page)}
							>
								{page}
							</button>
						{/each}

						<button
							class="page-btn"
							disabled={currentPage === totalPages}
							onclick={() => changePage(currentPage + 1)}
						>
							&raquo;
						</button>
					</div>
				{/if}
			</div>
		</div>
	</div>
</main>

<Footer />

<style>
	.categories-page {
		background: #fafafa;
		min-height: 100vh;
		padding: 80px 0 40px;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 24px;
	}

	/* Breadcrumb strip */
	:global(.breadcrumb-strip) {
		background: #0b5d1e;
		border-bottom: 1px solid rgba(255, 255, 255, 0.08);
		padding: 11px 0;
	}

	:global(.bc-container) {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 24px;
	}

	:global(.breadcrumb) {
		display: flex;
		align-items: center;
		gap: 6px;
		font-size: 0.8rem;
		color: #fff;
		flex-wrap: wrap;
	}

	:global(.breadcrumb a) {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		color: #fff;
		text-decoration: none;
		font-weight: 500;
		transition: opacity 0.2s;
		opacity: 0.85;
	}

	:global(.breadcrumb a:hover) {
		opacity: 1;
		text-decoration: underline;
	}

	:global(.bc-sep) {
		color: rgba(255, 255, 255, 0.5);
		font-size: 0.85rem;
	}

	:global(.bc-current) {
		color: #fff;
		font-weight: 700;
	}

	.page-layout {
		display: grid;
		grid-template-columns: 280px 1fr;
		gap: 40px;
	}

	/* Sidebar Styles */
	.sidebar {
		background: white;
		border-radius: 12px;
		padding: 24px;
		height: fit-content;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
		position: sticky;
		top: 100px;
	}

	.filter-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24px;
		padding-bottom: 16px;
		border-bottom: 1px solid #e5e7eb;
	}

	.filter-header h3 {
		font-size: 20px;
		font-weight: 700;
		color: #09240f;
		margin: 0;
	}

	.clear-btn {
		background: none;
		border: none;
		color: #059669;
		cursor: pointer;
		font-weight: 500;
		padding: 4px 8px;
		border-radius: 4px;
		transition: background 0.2s;
	}

	.clear-btn:hover {
		background: #f0fdf4;
	}

	.filter-section {
		margin-bottom: 32px;
	}

	.filter-section h4 {
		font-size: 16px;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 16px;
	}

	.filter-options {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.filter-option {
		display: flex;
		align-items: center;
		gap: 12px;
		cursor: pointer;
		font-size: 14px;
		color: #4b5563;
	}

	.filter-option input[type='radio'] {
		display: none;
	}

	.checkmark {
		width: 18px;
		height: 18px;
		border: 2px solid #d1d5db;
		border-radius: 50%;
		position: relative;
		transition: all 0.2s;
	}

	.filter-option input[type='radio']:checked + .checkmark {
		border-color: #059669;
		background: #059669;
	}

	.filter-option input[type='radio']:checked + .checkmark::after {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 6px;
		height: 6px;
		background: white;
		border-radius: 50%;
	}

	.color-options {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 8px;
	}

	.color-option {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		border: 2px solid #e5e7eb;
		cursor: pointer;
		transition: all 0.2s;
		display: flex;
		align-items: center;
		justify-content: center;
		position: relative;
	}

	.color-option:hover {
		transform: scale(1.1);
	}

	.color-option.selected {
		border-color: #059669;
		box-shadow: 0 0 0 2px rgba(5, 150, 105, 0.2);
	}

	.color-option .check {
		color: white;
		font-size: 12px;
		font-weight: bold;
		text-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
	}

	.price-range {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.price-inputs {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.price-inputs input {
		flex: 1;
		padding: 8px 12px;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		width: 30px;
		font-size: 14px;
	}

	.price-slider {
		position: relative;
	}

	.price-slider input[type='range'] {
		width: 100%;
		appearance: none;
		height: 6px;
		background: #e5e7eb;
		border-radius: 3px;
		outline: none;
	}

	.price-slider input[type='range']::-webkit-slider-thumb {
		appearance: none;
		width: 18px;
		height: 18px;
		background: #059669;
		border-radius: 50%;
		cursor: pointer;
	}

	.apply-filter-btn {
		width: 100%;
		background: #0b5d1e;
		color: white;
		border: none;
		padding: 12px 24px;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
	}

	.apply-filter-btn:hover {
		background: #0b5d1e;
	}

	/* Main Content Styles */
	.main-content {
		background: white;
		border-radius: 12px;
		padding: 32px;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
	}

	.content-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		margin-bottom: 32px;
		padding-bottom: 20px;
		border-bottom: 1px solid #e5e7eb;
	}

	.results-info h2 {
		font-size: 28px;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 8px;
	}

	.results-info p {
		color: #6b7280;
		font-size: 14px;
	}

	.sort-section {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.sort-section label {
		font-size: 14px;
		color: #4b5563;
		font-weight: 500;
	}

	.sort-section select {
		padding: 8px 12px;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		background: white;
		font-size: 14px;
		cursor: pointer;
	}

	.products-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 18px;
		margin-bottom: 40px;
	}

	.product-card {
		background: white;
		border-radius: 10px;
		overflow: hidden;
		border: 1px solid #e5e7eb;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
		text-decoration: none;
		color: inherit;
		display: flex;
		flex-direction: column;
	}

	.product-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
	}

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
		transition: transform 0.4s ease;
	}

	.product-card:hover .product-image img {
		transform: scale(1.03);
	}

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

	.product-info {
		padding: 10px 12px;
		display: flex;
		flex-direction: column;
		flex: 1;
	}

	.product-name {
		font-size: 0.85rem;
		font-weight: 600;
		color: #1f2937;
		margin: 0 0 6px;
		line-height: 1.3;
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

	.add-to-cart-btn {
		margin-top: auto;
		width: 100%;
		background: #0b5d1e;
		color: white;
		border: none;
		padding: 8px;
		border-radius: 6px;
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s ease;
		font-family: inherit;
	}

	.add-to-cart-btn:hover {
		background: #1a8a35;
	}

	.loading-container {
		text-align: center;
		padding: 60px 20px;
		font-size: 16px;
		color: #666;
	}

	.no-products {
		text-align: center;
		padding: 60px 20px;
		font-size: 16px;
		color: #666;
		background: white;
		border-radius: 12px;
	}

	/* Pagination Styles */
	.pagination {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 8px;
		margin-top: 40px;
	}

	.page-btn {
		padding: 8px 12px;
		border: 1px solid #d1d5db;
		background: white;
		color: #4b5563;
		border-radius: 6px;
		cursor: pointer;
		transition: all 0.2s;
		font-weight: 500;
	}

	.page-btn:hover:not(:disabled) {
		background: #f9fafb;
		border-color: #059669;
	}

	.page-btn.active {
		background: #0b5d1e;
		color: white;
		border-color: #0b5d1e;
	}

	.page-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.page-layout {
			grid-template-columns: 260px 1fr;
			gap: 30px;
		}

		.products-grid {
			grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
			gap: 20px;
		}
	}

	@media (max-width: 768px) {
		.categories-page {
			padding: 60px 0 20px;
		}

		.container {
			padding: 0 16px;
		}

		.page-layout {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.sidebar {
			position: static;
			order: 2;
		}

		.main-content {
			order: 1;
			padding: 20px;
		}

		.content-header {
			flex-direction: column;
			align-items: flex-start;
			gap: 16px;
		}

		.products-grid {
			grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
			gap: 16px;
		}

		.color-options {
			grid-template-columns: repeat(6, 1fr);
		}
	}

	@media (max-width: 480px) {
		.products-grid {
			grid-template-columns: 1fr 1fr;
		}

		.product-info {
			padding: 12px;
		}

		.product-name {
			font-size: 14px;
		}

		.pagination {
			gap: 4px;
		}

		.page-btn {
			padding: 6px 10px;
			font-size: 14px;
		}
	}
</style>
