<script lang="ts">
	import { onMount } from 'svelte';
	import type { PromoBanner } from '$lib/api/types';
	import { getImageUrl } from '$lib/utils/image';

	interface Props {
		heroBannersData?: PromoBanner[];
	}

	let { heroBannersData = [] }: Props = $props();

	let currentSlide = $state(0);
	let autoPlay = true;
	let intervalId: ReturnType<typeof setInterval>;

	// Default slides as fallback
	const defaultSlides = [
		{
			id: 1,
			title: 'Elegance Redefined',
			subtitle: 'NEW COLLECTION 2025',
			description:
				'Discover our latest collection of sophisticated designs that blend contemporary style with timeless elegance.',
			buttonText: 'Shop Collection',
			buttonLink: '#',
			image: './a.jpg',
			bgColor: 'from-slate-900/60 to-slate-700/40',
			textColor: 'text-slate-900'
		},
		{
			id: 2,
			title: 'Luxury Skincare',
			subtitle: 'PREMIUM WELLNESS',
			description:
				'Experience the ultimate in skincare luxury with our scientifically-formulated, results-driven products.',
			buttonText: 'Explore Range',
			buttonLink: '#',
			image:
				'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
			bgColor: 'from-white/70 to-gray-50/60',
			textColor: 'text-gray-800'
		},
		{
			id: 3,
			title: 'Artisan Beauty',
			subtitle: 'HANDCRAFTED EXCELLENCE',
			description:
				'Each product is carefully crafted with premium ingredients to deliver exceptional quality and performance.',
			buttonText: 'View Lookbook',
			buttonLink: '#',
			image:
				'https://images.unsplash.com/photo-1515688594390-b649af70d282?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
			bgColor: 'from-rose-900/50 to-pink-800/30',
			textColor: 'text-white'
		}
	];

	// Function to transform API banners into slides format
	function transformBannersToSlides(apiBanners: PromoBanner[]) {
		if (!apiBanners || apiBanners.length === 0) {
			return defaultSlides;
		}

		// Filter only active banners
		const activebanners = apiBanners.filter((banner) => banner.is_active);

		if (activebanners.length === 0) {
			return defaultSlides;
		}

		const transformedSlides = activebanners.map((banner) => {
			const imageUrl = getImageUrl(banner.image, './a.jpg');

			return {
				id: banner.id,
				title: banner.title || '',
				subtitle: banner.primary_text || '',
				description: banner.secondary_text || '',
				buttonText: banner.button_text || '',
				buttonLink: banner.link || '#',
				image: imageUrl,
				bgColor: 'from-slate-900/60 to-slate-700/40',
				textColor: 'text-white'
			};
		});

		return transformedSlides;
	}

	// Create slides from banners or use defaults - make it reactive with $derived
	const slides = $derived(transformBannersToSlides(heroBannersData));

	function nextSlide() {
		currentSlide = (currentSlide + 1) % slides.length;
	}

	function prevSlide() {
		currentSlide = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
	}

	function goToSlide(index: number) {
		currentSlide = index;
	}

	function startAutoPlay() {
		if (autoPlay) {
			intervalId = setInterval(() => {
				nextSlide();
			}, 5000);
		}
	}

	function stopAutoPlay() {
		if (intervalId) {
			clearInterval(intervalId);
		}
	}

	onMount(() => {
		startAutoPlay();
		return () => stopAutoPlay();
	});
</script>

<div
	class="hero-slider"
	role="region"
	aria-label="Hero image carousel"
	onmouseenter={stopAutoPlay}
	onmouseleave={startAutoPlay}
>
	<div class="slider-container">
		{#each slides as slide, index}
			<div class="slide {currentSlide === index ? 'active' : ''}">
				<img class="slide-image" src={slide.image} alt={slide.title} loading="lazy" />
				<div class="slide-content">
					<div class="content-container">
						<div class="text-content">
							<!-- <h3 class="subtitle">{slide.subtitle || ''}</h3> -->
							<!-- <h1 class="title">{slide.title || ''}</h1> -->
							<p class="description">{slide.description || ''}</p>
							{#if slide.buttonText}
								<a href={slide.buttonLink} class="cta-button">
									{slide.buttonText || ''}
									<svg class="button-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											stroke-width="2"
											d="M17 8l4 4m0 0l-4 4m4-4H3"
										></path>
									</svg>
								</a>
							{/if}
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>

	<!-- Navigation Arrows -->
	{#if slides.length > 1}
		<button class="nav-arrow nav-arrow-prev" onclick={prevSlide} aria-label="Previous slide">
			<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"
				></path>
			</svg>
		</button>
		<button class="nav-arrow nav-arrow-next" onclick={nextSlide} aria-label="Next slide">
			<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"
				></path>
			</svg>
		</button>
	{/if}

	<!-- Slide Indicators -->
	<div class="slide-indicators">
		{#each slides as _, index}
			<button
				class="indicator {currentSlide === index ? 'active' : ''}"
				onclick={() => goToSlide(index)}
				aria-label="Go to slide {index + 1}"
			></button>
		{/each}
	</div>
</div>
