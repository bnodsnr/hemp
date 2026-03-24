<script lang="ts">
</script>

<section class="hemp-info">
	<div class="container">
		<div class="content-wrapper">
			<div class="text-content">
				<h2 class="section-title">
					Hemp: A Science-Driven Solution for Climate Action and Planetary Healing
				</h2>
				<p class="description">
					Hemp products offer a science-backed path toward environmental restoration: hemp plants
					rapidly absorb atmospheric CO₂ through natural carbon sequestration, helping reduce
					greenhouse gases and combat climate change. Requiring significantly less water than
					conventional crops and growing naturally without pesticides, hemp protects soil health,
					biodiversity, and freshwater ecosystems. Fully natural and biodegradable, hemp products
					leave no toxic legacy on the planet. By choosing hemp, you actively support a cleaner
					environment—join us in using hemp products to heal the Earth and secure a sustainable
					future.
				</p>
			</div>
			<div class="image-content">
				<div class="image-wrapper">
					<img src="/info_hemp.png" alt="Himalayan Hemp Heaven Logo" />
					<div class="decorative-elements">
						<div class="dot-pattern"></div>
						<div class="grid-overlay"></div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.hemp-info {
		background: #0b5d1e;
		padding: 50px 0;
		position: relative;
		overflow: hidden;
	}

	.container {
		max-width: 1400px;
		margin: 0 auto;
		padding: 0 24px;
		position: relative;
		z-index: 2;
	}

	.content-wrapper {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 80px;
		align-items: center;
	}

	.text-content {
		color: #fff;
	}

	.section-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #fff;
		margin: 0 0 8px 0;
		line-height: 1.3;
		letter-spacing: -0.5px;
		text-align: center;
	}

	.description {
		font-size: 1.05rem;
		line-height: 1.8;
		color: #fff;
		margin: 0 0 40px 0;
		text-align: center;
	}

	.cta-section {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.cta-btn {
		background: linear-gradient(135deg, #d4a574 0%, #c89960 100%);
		color: #fff;
		border: none;
		padding: 16px 40px;
		border-radius: 30px;
		font-size: 1.1rem;
		font-weight: 700;
		cursor: pointer;
		transition: all 0.3s ease;
		box-shadow: 0 6px 20px rgba(212, 165, 116, 0.4);
		text-transform: uppercase;
		letter-spacing: 0.5px;
		align-self: flex-start;
	}

	.cta-btn:hover {
		background: linear-gradient(135deg, #e5b685 0%, #d9aa71 100%);
		transform: translateY(-3px);
		box-shadow: 0 8px 25px rgba(212, 165, 116, 0.5);
	}

	.contact-info {
		display: flex;
		align-items: center;
		gap: 16px;
		font-size: 1rem;
		color: rgba(255, 255, 255, 0.85);
		font-weight: 500;
	}

	.phone,
	.address {
		display: flex;
		align-items: center;
	}

	.separator {
		color: rgba(212, 165, 116, 0.5);
	}

	.image-content {
		position: relative;
	}

	.image-wrapper {
		position: relative;
		border-radius: 20px;
		overflow: hidden;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
		border: 3px solid rgba(212, 165, 116, 0.3);
	}

	.image-wrapper img {
		width: 100%;
		height: 600px;
		object-fit: cover;
		display: block;
	}

	.decorative-elements {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.dot-pattern {
		position: absolute;
		top: -30px;
		right: -30px;
		width: 120px;
		height: 120px;
		background-image: radial-gradient(circle, rgba(212, 165, 116, 0.6) 2px, transparent 2px);
		background-size: 12px 12px;
		z-index: 10;
	}

	.grid-overlay {
		position: absolute;
		bottom: -20px;
		left: -20px;
		width: 100px;
		height: 100px;
		background-image:
			linear-gradient(rgba(212, 165, 116, 0.4) 1px, transparent 1px),
			linear-gradient(90deg, rgba(212, 165, 116, 0.4) 1px, transparent 1px);
		background-size: 15px 15px;
		z-index: 10;
	}

	@media (max-width: 1024px) {
		.content-wrapper {
			grid-template-columns: 1fr;
			gap: 50px;
		}

		.section-title {
			font-size: 2rem;
		}

		.description {
			font-size: 1rem;
		}

		.image-wrapper img {
			height: 500px;
		}
	}

	@media (max-width: 768px) {
		.hemp-info {
			padding: 60px 0;
		}

		.section-title {
			font-size: 1.75rem;
		}

		.description {
			font-size: 0.95rem;
			line-height: 1.7;
		}

		.cta-btn {
			padding: 14px 32px;
			font-size: 1rem;
			width: 100%;
		}

		.contact-info {
			flex-direction: column;
			align-items: flex-start;
			gap: 8px;
		}

		.separator {
			display: none;
		}

		.image-wrapper img {
			height: 400px;
		}
	}
</style>
