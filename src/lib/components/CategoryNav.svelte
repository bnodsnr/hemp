<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	import { getCategoryUrl } from '$lib/utils/url';
	import CategoryMenu from './CategoryMenu.svelte';

	// Accept categories from parent
	let { categories = [] } = $props();

	let isDropdownOpen = $state(false);
	let currentSlide = $state(0);
	let containerRef = $state();
	let itemsPerView = $state(5);

	// Calculate max slides based on categories and items per view
	$effect(() => {
		if (typeof window !== 'undefined') {
			const updateItemsPerView = () => {
				const width = window.innerWidth;
				if (width <= 480) itemsPerView = 1;
				else if (width <= 768) itemsPerView = 2;
				else if (width <= 1024) itemsPerView = 3;
				else itemsPerView = 5;
			};
			updateItemsPerView();
			window.addEventListener('resize', updateItemsPerView);
			return () => window.removeEventListener('resize', updateItemsPerView);
		}
	});

	const maxSlides = $derived(Math.max(0, categories.length - itemsPerView));

	// Calculate slide position with proper spacing
	const slidePosition = $derived(() => {
		const slidePercentage = 100 / itemsPerView;
		return currentSlide * slidePercentage;
	});

	function slideNext() {
		if (currentSlide < maxSlides) {
			currentSlide++;
		}
	}

	function slidePrev() {
		if (currentSlide > 0) {
			currentSlide--;
		}
	}

	function toggleDropdown() {
		isDropdownOpen = !isDropdownOpen;
	}

	function closeDropdown() {
		isDropdownOpen = false;
	}
</script>

<!-- Features Bar -->
<section class="features-bar">
	<div class="features-wrapper">
		<!-- (Removed prev/next buttons) -->

		<div class="features-container">
			<div class="features-slider">
				{#each categories as category, index}
					<a href={getCategoryUrl(category)} class="cat-card">
						<div class="cat-img-wrap">
							<img src={getImageUrl(category.featured_image)} alt={category.name} />
						</div>
						<span class="cat-title">{category.name}</span>
					</a>
				{/each}
			</div>
		</div>

		<!-- navigation buttons removed to show all categories in a single scroll row -->
	</div>
</section>

<style>
	/* ── Category Nav Bar ───────────────────────────────── */
	.features-bar {
		background: #0b5d17;
		padding: 18px 0 20px;
		border-bottom: 2px solid rgba(255, 255, 255, 0.08);
	}

	.features-wrapper {
		max-width: 1440px;
		margin: 0 auto;
		padding: 0 28px;
		display: flex;
		align-items: center;
	}

	.features-container {
		flex: 1;
		overflow-x: auto;
		overflow-y: hidden;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
	}
	.features-container::-webkit-scrollbar {
		display: none;
	}

	.features-slider {
		display: flex;
		align-items: stretch;
		gap: 12px;
		flex-wrap: nowrap;
		padding: 4px 2px 6px;
		scroll-behavior: smooth;
		scroll-snap-type: x mandatory;
	}

	/* ── Category Pill Card ─────────────────────────────── */
	.cat-card {
		display: flex;
		align-items: center;
		flex: 0 0 auto;
		scroll-snap-align: start;
		text-decoration: none;
		border-radius: 10px;
		background: #ffffff;
		border: 1.5px solid rgba(11, 93, 23, 0.09);
		box-shadow:
			0 2px 12px rgba(11, 93, 23, 0.08),
			0 1px 3px rgba(0, 0, 0, 0.04);
		overflow: hidden;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
		cursor: pointer;
		width: calc((100% - 5 * 12px) / 6);
		min-width: 190px;
		max-width: 280px;
	}

	.cat-card:hover {
		transform: translateY(-5px);
		box-shadow:
			0 14px 32px rgba(11, 93, 23, 0.16),
			0 4px 10px rgba(0, 0, 0, 0.06);
		border-color: rgba(11, 93, 23, 0.2);
	}

	/* ── Image thumbnail ─────────────────────────────────── */
	.cat-img-wrap {
		width: 84px;
		height: 84px;
		flex-shrink: 0;
		overflow: hidden;
		border-radius: 16px;
		margin: 7px;
	}

	.cat-img-wrap img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		display: block;
		transition: transform 0.32s ease;
	}

	.cat-card:hover .cat-img-wrap img {
		transform: scale(1.08);
	}

	/* ── Title ─────────────────────────────────────────────── */
	.cat-title {
		flex: 1;
		/* padding: 0 18px 0 10px; */
		font-size: 13px;
		font-weight: 800;
		color: #0b5d17;
		text-transform: uppercase;
		letter-spacing: 0.7px;
		line-height: 1.25;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	/* ── Responsive ──────────────────────────────────────── */
	@media (max-width: 1199px) {
		.cat-card {
			width: auto;
			min-width: 200px;
			max-width: 280px;
		}
	}

	@media (max-width: 768px) {
		.features-bar {
			padding: 14px 0 16px;
		}
		.features-wrapper {
			padding: 0 16px;
		}
		.cat-card {
			min-width: 175px;
		}
		.cat-img-wrap {
			width: 68px;
			height: 68px;
		}
		.cat-title {
			font-size: 11.5px;
			padding: 0 14px 0 8px;
		}
	}

	@media (max-width: 480px) {
		.cat-card {
			min-width: 155px;
		}
		.cat-img-wrap {
			width: 60px;
			height: 60px;
			margin: 5px;
		}
		.cat-title {
			font-size: 11px;
			padding: 0 10px 0 6px;
		}
	}
</style>
