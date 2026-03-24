<script lang="ts">
	import { getProductUrl } from '$lib/utils/url';
	import { getImageUrl } from '$lib/utils/image';
	import { handleAddToCart } from '$lib/utils/cart';

	interface Props {
		product: {
			id: number;
			name: string;
			slug: string;
			seo_slug: string;
			featured_image?: string;
			regular_price: string | number;
			sales_price?: string | number | null;
			discount_percentage?: number;
			rating?: number;
			reviews_count?: number;
			stock_status?: string;
		};
	}

	let { allproducts }: Props = $props();
	const product = allproducts;

	let isAddingToCart = $state(false);

	const productUrl = $derived(getProductUrl(product));
	const imageUrl = $derived(
		product.featured_image ? getImageUrl(product.featured_image) : '/placeholder-product.jpg'
	);
	const regularPrice = $derived(parseFloat(String(product.regular_price)));
	const salesPrice = $derived(product.sales_price ? parseFloat(String(product.sales_price)) : null);

	async function onAddToCart(event: MouseEvent) {
		event.preventDefault();
		event.stopPropagation();
		if (isAddingToCart || product.stock_status === 'out_of_stock') return;
		isAddingToCart = true;
		await handleAddToCart(product, 1);
		isAddingToCart = false;
	}
</script>

<a href={productUrl} class="product-card">
	{#if product.discount_percentage}
		<span class="sale-badge">{product.discount_percentage}% OFF</span>
	{/if}
	{#if product.stock_status === 'out_of_stock'}
		<span class="oos-badge">Out of Stock</span>
	{/if}
	<div class="product-image">
		<img
			src={imageUrl}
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
			{#if salesPrice && salesPrice < regularPrice}
				<span class="current-price">NPR {salesPrice.toFixed(2)}</span>
				<span class="original-price">NPR {regularPrice.toFixed(2)}</span>
			{:else}
				<span class="current-price">NPR {regularPrice.toFixed(2)}</span>
			{/if}
		</div>
		<button
			class="add-to-cart-btn"
			onclick={onAddToCart}
			disabled={isAddingToCart || product.stock_status === 'out_of_stock'}
		>
			{#if isAddingToCart}
				Adding...
			{:else if product.stock_status === 'out_of_stock'}
				Out of Stock
			{:else}
				Add to Cart
			{/if}
		</button>
	</div>
</a>

<style>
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
		left: 8px;
		background: #16a34a;
		color: white;
		padding: 3px 8px;
		border-radius: 4px;
		font-size: 0.65rem;
		font-weight: 700;
		z-index: 2;
	}
	.oos-badge {
		position: absolute;
		top: 8px;
		right: 8px;
		background: rgba(0, 0, 0, 0.7);
		color: white;
		padding: 3px 8px;
		border-radius: 4px;
		font-size: 0.65rem;
		font-weight: 600;
		z-index: 2;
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
	.add-to-cart-btn:hover:not(:disabled) {
		background: #094a17;
	}
	.add-to-cart-btn:disabled {
		opacity: 0.6;
		cursor: not-allowed;
		background: #6b7280;
	}
</style>
