<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	import { getCategoryUrl } from '$lib/utils/url';
	let { data } = $props();
	const collections = data?.categories || [];

	// Filter out any invalid collections
	const validCollections = collections.filter((c: any) => c && (c.id || c.slug));
</script>

<section class="collections-promo">
	<div class="container">
		<!-- Section Header -->
		<div class="section-header">
			<h2 class="section-title">
				<span class="collection-icon">🌿</span>
				Hemp Collections
			</h2>
			<p class="section-subtitle">Explore our premium hemp-based products across all categories</p>
		</div>

		<!-- Collections Grid -->
		<div class="collections-grid">
			{#each validCollections as collection (collection.id || collection.slug)}
				{@const categoryUrl = getCategoryUrl(collection)}
				<div class="collection-card {collection.name || ''}">
					<!-- Discount Badge -->
					<!-- <div class="discount-badge">
						{collection.discount}
					</div> -->

					<!-- Collection Content -->
					<div class="collection-content">
						<!-- Image Background -->
						<a href={categoryUrl} class="image-content">
							<div class="image-wrapper">
								<img
									src={getImageUrl(collection.featured_image)}
									alt={collection.name || 'Category'}
									loading="lazy"
								/>
								<div class="image-overlay"></div>
							</div>
						</a>

						<!-- Bottom Text Content -->
						<div class="text-content">
							<div class="title-section">
								<h3 class="collection-title" style="color:#e5e5e5;">
									{collection.name || 'Category'}
								</h3>
								<!-- <p class="collection-description">{collection.description}</p> -->
							</div>
							<div class="shop-btn-container">
								<a href={categoryUrl} class="shop-now-btn" style="background-color: #09240f;">
									<span>Shop Now</span>
									<svg class="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M9 5l7 7-7 7"
										/>
									</svg>
								</a>
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.collections-promo {
		padding: 40px 0;
		background: #f4fbf6;
		position: relative;
		overflow: hidden;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 24px;
		position: relative;
		z-index: 1;
	}

	/* Section Header */
	.section-header {
		text-align: center;
		margin-bottom: 24px;
	}

	.section-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #0b5d1e;
		margin: 0 0 4px 0;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		letter-spacing: -0.5px;
	}

	.collection-icon {
		font-size: 1.75rem;
	}

	.section-subtitle {
		font-size: 0.9rem;
		color: #4b5563;
		margin: 0;
		text-align: center;
	}

	/* Collections Grid */
	.collections-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(2, 250px);
		gap: 12px;
		max-width: 1400px;
		margin: 0 auto;
	}

	/* Grid Layout Positioning - 2x4 Layout like reference */
	.collection-card:nth-child(1) {
		grid-column: 1;
		grid-row: 1;
	}

	.collection-card:nth-child(2) {
		grid-column: 2;
		grid-row: 1;
	}

	.collection-card:nth-child(3) {
		grid-column: 3;
		grid-row: 1;
	}

	.collection-card:nth-child(4) {
		grid-column: 4;
		grid-row: 1;
	}

	.collection-card:nth-child(5) {
		grid-column: 1;
		grid-row: 2;
	}

	.collection-card:nth-child(6) {
		grid-column: 2;
		grid-row: 2;
	}

	.collection-card:nth-child(7) {
		grid-column: 3;
		grid-row: 2;
	}

	.collection-card:nth-child(8) {
		grid-column: 4;
		grid-row: 2;
	}

	/* Collection Card */
	.collection-card {
		position: relative;
		display: block;
		text-decoration: none;
		color: inherit;
		border-radius: 24px;
		overflow: hidden;
		box-shadow:
			0 8px 30px rgba(9, 36, 15, 0.1),
			0 2px 8px rgba(0, 0, 0, 0.05);
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		cursor: pointer;
		border: 2px solid rgba(255, 255, 255, 0.8);
	}

	.collection-card:hover {
		transform: translateY(-3px);
		box-shadow: 0 6px 20px rgba(9, 36, 15, 0.12);
	}

	/* Discount Badge */
	.discount-badge {
		position: absolute;
		top: 12px;
		left: 12px;
		background: linear-gradient(135deg, #06972f 0%, #09d546 100%);
		color: #09240f;
		padding: 6px 10px;
		border-radius: 16px;
		font-size: 0.7rem;
		font-weight: 600;
		z-index: 3;
		box-shadow: 0 2px 6px rgba(9, 36, 15, 0.3);
	}

	/* Collection Content */
	.collection-content {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.large .collection-content {
		position: relative;
	}

	.text-content {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 3;
		padding: 12px 16px 16px;
		background: linear-gradient(
			180deg,
			transparent 0%,
			rgba(0, 0, 0, 0.2) 60%,
			rgba(0, 0, 0, 0.8) 100%
		);
	}

	.large .text-content {
		text-align: left;
		padding: 12px 16px 16px;
	}

	.title-section {
		margin-bottom: 6px;
	}

	.collection-title {
		font-size: 1.1rem;
		font-weight: 700;
		color: #ffffff;
		margin: 0 0 4px 0;
		line-height: 1.2;
		text-shadow:
			0 2px 4px rgba(0, 0, 0, 0.9),
			0 1px 2px rgba(0, 0, 0, 1);
		letter-spacing: -0.01em;
		transition: all 0.3s ease;
	}

	.collection-description {
		font-size: 0.75rem;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.9);
		margin: 0;
		line-height: 1.2;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
		transition: all 0.3s ease;
	}

	.collection-card:hover .collection-title {
		transform: translateY(-2px);
		text-shadow: 0 3px 12px rgba(0, 0, 0, 0.9);
	}

	.collection-card:hover .collection-description {
		opacity: 1;
		transform: translateY(-1px);
	}

	.large .collection-title {
		font-size: 2rem;
		margin-bottom: 12px;
	}

	.large .collection-description {
		font-size: 1.1rem;
	}

	.wide .collection-title {
		font-size: 1.8rem;
		margin-bottom: 10px;
	}

	.wide .collection-description {
		font-size: 1rem;
	}

	/* Shop Button Container */
	.shop-btn-container {
		opacity: 0;
		transform: translateY(20px);
		transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	}

	.collection-card:hover .shop-btn-container {
		opacity: 1;
		transform: translateY(0);
	}

	/* Shop Now Button */
	.shop-now-btn {
		background-color: #f59e0b;
		color: white;
		border: none;
		padding: 8px 16px;
		border-radius: 20px;
		font-weight: 600;
		font-size: 0.8rem;
		cursor: pointer;
		transition: all 0.2s ease;
		box-shadow: 0 2px 8px rgba(245, 158, 11, 0.3);
		letter-spacing: 0.3px;
		text-transform: uppercase;
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		gap: 6px;
		text-decoration: none;
		user-select: none;
	}

	.shop-now-btn::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
		transition: left 0.5s ease;
	}

	.shop-now-btn:hover::before {
		left: 100%;
	}

	.shop-now-btn:hover {
		transform: translateY(-2px) scale(1.03);
		box-shadow: 0 6px 18px rgba(245, 158, 11, 0.4);
	}

	.shop-now-btn:active {
		transform: translateY(-1px) scale(1.01);
	}

	.btn-arrow {
		width: 14px;
		height: 14px;
		transition: transform 0.3s ease;
	}

	.shop-now-btn:hover .btn-arrow {
		transform: translateX(3px);
	}

	/* Image Content */
	.image-content {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 0;
		border-radius: 20px;
		overflow: hidden;
		display: block;
		text-decoration: none;
	}

	.image-wrapper {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
	}

	.wide .image-content,
	.medium .image-content {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
	}

	.large .image-content {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
	}

	.image-content img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
		filter: brightness(1.1) contrast(1.1);
	}

	.collection-card:hover .image-content img {
		transform: scale(1.05);
	}

	.image-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(180deg, transparent 0%, transparent 70%, rgba(0, 0, 0, 0.2) 100%);
		transition: all 0.3s ease;
	}

	.collection-card:hover .image-overlay {
		background: linear-gradient(180deg, transparent 0%, transparent 65%, rgba(0, 0, 0, 0.4) 100%);
	}

	/* Responsive Design */
	@media (max-width: 1400px) {
		.collections-grid {
			max-width: 100%;
			gap: 12px;
		}
	}

	@media (max-width: 1200px) {
		.container {
			padding: 0 20px;
		}

		.collections-grid {
			gap: 14px;
		}

		.section-title {
			font-size: 2.8rem;
		}

		.collection-icon {
			font-size: 2.8rem;
		}
	}

	@media (max-width: 1024px) {
		.collections-promo {
			padding: 80px 0;
		}

		.collections-grid {
			grid-template-columns: repeat(3, 1fr);
			grid-template-rows: repeat(3, 220px);
			gap: 12px;
		}

		/* Reset nth-child rules for 3-column layout */
		.collection-card:nth-child(n) {
			grid-column: auto;
			grid-row: auto;
		}

		.text-content {
			padding: 10px 14px 14px;
		}

		.collection-title {
			font-size: 1rem;
		}

		.shop-now-btn {
			padding: 7px 14px;
			font-size: 0.75rem;
		}
	}

	@media (max-width: 900px) {
		.collections-grid {
			grid-template-rows: repeat(3, 200px);
		}

		.section-title {
			font-size: 2.4rem;
		}

		.collection-icon {
			font-size: 2.4rem;
		}
	}

	@media (max-width: 768px) {
		.collections-promo {
			padding: 60px 0;
		}

		.container {
			padding: 0 16px;
		}

		.section-header {
			margin-bottom: 40px;
		}

		.section-title {
			font-size: 2.2rem;
			gap: 12px;
		}

		.collection-icon {
			font-size: 2.2rem;
		}

		.section-subtitle {
			font-size: 1.1rem;
		}

		.collections-grid {
			grid-template-columns: repeat(2, 1fr);
			grid-template-rows: auto;
			gap: 10px;
		}

		/* Each card gets automatic height */
		.collection-card {
			height: 220px;
		}

		.text-content {
			padding: 10px 12px 12px;
		}

		.collection-title {
			font-size: 0.95rem;
		}

		.collection-description {
			font-size: 0.7rem;
		}

		.shop-now-btn {
			padding: 6px 12px;
			font-size: 0.7rem;
		}

		.btn-arrow {
			width: 12px;
			height: 12px;
		}

		/* Show shop button on mobile without hover */
		.shop-btn-container {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (max-width: 640px) {
		.collections-promo {
			padding: 50px 0;
		}

		.section-title {
			font-size: 1.9rem;
		}

		.collection-icon {
			font-size: 2rem;
		}

		.section-subtitle {
			font-size: 1rem;
		}

		.collections-grid {
			gap: 8px;
		}

		.collection-card {
			height: 200px;
			border-radius: 16px;
		}

		.collection-title {
			font-size: 0.9rem;
		}
	}

	@media (max-width: 480px) {
		.collections-promo {
			padding: 40px 0;
		}

		.container {
			padding: 0 12px;
		}

		.section-header {
			margin-bottom: 30px;
		}

		.section-title {
			font-size: 1.6rem;
			flex-direction: column;
			gap: 8px;
		}

		.collection-icon {
			font-size: 1.8rem;
		}

		.section-subtitle {
			font-size: 0.95rem;
			padding: 0 10px;
		}

		.collections-grid {
			grid-template-columns: 1fr;
			gap: 10px;
		}

		.collection-card {
			height: 240px;
			border-radius: 20px;
		}

		.collection-card:hover {
			transform: translateY(-4px) scale(1.01);
		}

		.text-content {
			padding: 12px 16px 16px;
		}

		.collection-title {
			font-size: 1.1rem;
			margin-bottom: 6px;
		}

		.collection-description {
			font-size: 0.75rem;
			margin-bottom: 8px;
		}

		.shop-now-btn {
			padding: 8px 16px;
			font-size: 0.75rem;
		}

		.btn-arrow {
			width: 13px;
			height: 13px;
		}
	}

	@media (max-width: 360px) {
		.section-title {
			font-size: 1.4rem;
		}

		.collection-icon {
			font-size: 1.6rem;
		}

		.collection-card {
			height: 220px;
		}

		.collection-title {
			font-size: 1rem;
		}
	}
</style>
