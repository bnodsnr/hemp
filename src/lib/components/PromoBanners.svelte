<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	let { promoBannersData = [] } = $props();
	let banners = promoBannersData.length ? promoBannersData : [];
</script>

<section class="promo-section">
	<div class="container">
		<div class="banners-grid">
			{#each banners as banner, index}
				<div class="promo-banner" style="background-image: url('{getImageUrl(banner.image)}');">
					<div class="banner-content">
						<!-- <span class="free-shipping">Free Shipping</span> -->
						<h3 class="banner-title">{banner.title}</h3>
						<p class="banner-subtitle">{banner.primary_text}</p>
						<button class="banner-btn">
							{banner.button_text}
						</button>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.promo-section {
		padding: 40px 0;
		background: #0b5d1e;
		position: relative;
		overflow: hidden;
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 24px;
		position: relative;
		z-index: 2;
	}

	.banners-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 28px;
		margin-bottom: 0;
	}

	.promo-banner {
		border-radius: 16px;
		padding: 32px;
		position: relative;
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		min-height: 320px;
		transition:
			transform 0.3s ease,
			box-shadow 0.3s ease;
		border: 1px solid rgba(255, 255, 255, 0.2);
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
	}

	.promo-banner::before {
		content: '';
		position: absolute;
		inset: 0;
		background: rgba(0, 0, 0, 0.25); /* subtle darken without blur */
		border-radius: 24px;
		z-index: 1;
	}

	.promo-banner:hover {
		transform: translateY(-4px);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
	}

	.banner-content {
		flex: 1;
		z-index: 2;
		position: relative;
		max-width: 500px;
	}

	.banner-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #fff;
		margin: 0 0 8px 0;
		line-height: 1.2;
		letter-spacing: -0.5px;
	}

	.banner-subtitle {
		font-size: 0.95rem;
		line-height: 1.6;
		margin-bottom: 20px;
		max-width: 400px;
		color: rgba(255, 255, 255, 0.9);
		font-weight: 400;
	}

	.banner-btn {
		padding: 12px 32px;
		border-radius: 8px;
		border: none;
		background: #fff;
		color: #0b5d1e;
		font-weight: 700;
		font-size: 0.9rem;
		cursor: pointer;
		transition:
			background 0.2s ease,
			transform 0.2s ease;
		letter-spacing: 0.5px;
		text-transform: uppercase;
	}

	.banner-btn:hover {
		background: #d4a574;
		color: #fff;
		transform: translateY(-2px);
	}

	@media (max-width: 768px) {
		.banners-grid {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.promo-banner {
			padding: 40px 30px;
			min-height: 350px;
		}

		.banner-title {
			font-size: 2.2rem;
		}

		.banner-subtitle {
			font-size: 0.95rem;
		}
	}

	@media (max-width: 480px) {
		.promo-banner {
			padding: 32px 20px;
			min-height: 320px;
		}

		.banner-title {
			font-size: 1.8rem;
		}

		.banner-subtitle {
			font-size: 0.85rem;
		}

		.banner-btn {
			padding: 12px 32px;
			font-size: 0.9rem;
		}
	}
</style>
