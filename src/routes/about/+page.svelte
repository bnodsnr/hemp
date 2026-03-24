<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';

	const objectives = [
		{
			icon: '🔗',
			title: 'Integrated Hemp Value Chain',
			description:
				'To establish a fully integrated hemp value chain in Nepal using locally cultivated hemp and environmentally responsible production methods.'
		},
		{
			icon: '🌍',
			title: 'Capture Domestic & Global Markets',
			description:
				'To capture growing domestic and international markets for sustainable fashion, footwear, and hemp-based food and wellness products.'
		},
		{
			icon: '🌱',
			title: 'Climate-Positive Manufacturing',
			description:
				"To promote climate-positive manufacturing by utilizing hemp's carbon absorption capacity and reducing reliance on pesticide-intensive crops."
		},
		{
			icon: '🤝',
			title: 'Inclusive Employment & Rural Economies',
			description:
				'To generate inclusive employment opportunities and strengthen rural economies through farmer engagement and local manufacturing.'
		},
		{
			icon: '🧵',
			title: 'Revive Nepal Hemp Textile Heritage',
			description:
				"To revive and modernize Nepal's traditional hemp textile heritage by combining ancient practices with contemporary design, technology, and global market standards."
		}
	];

	const goals = [
		{
			icon: '📈',
			title: 'Scale to 1000+ Acres',
			description:
				'Expand hemp cultivation and establish processing facilities across multiple regions within the next 3 years.',
			target: '2027'
		},
		{
			icon: '🌍',
			title: 'Global Presence',
			description:
				'Establish our brand in 25+ countries and reach 100,000+ customers through direct and e-commerce channels.',
			target: '2028'
		},
		{
			icon: '♻️',
			title: 'Zero-Waste Operations',
			description:
				'Achieve full carbon neutrality and implement circular economy principles across all operations.',
			target: '2026'
		},
		{
			icon: '👨‍🌾',
			title: 'Farmer Network',
			description:
				'Train and partner with 1,000+ local farmers in sustainable hemp cultivation and fair trade practices.',
			target: '2027'
		}
	];

	const stats = [
		{ number: '500+', label: 'Local Farmers', icon: '👨‍🌾' },
		{ number: '50k+', label: 'Happy Customers', icon: '😊' },
		{ number: '100%', label: 'Organic Hemp', icon: '🌿' },
		{ number: '2025', label: 'Established', icon: '📅' }
	];
</script>

<svelte:head>
	<title>About Us - Himalayan Hemp Heaven</title>
	<meta
		name="description"
		content="Learn about Himalayan Hemp Heaven's mission to revolutionize sustainable fashion through premium hemp products grown in Nepal."
	/>
</svelte:head>

<Topbar />

<main class="about-page">
	<!-- Hero Section -->
	<section class="hero-section">
		<div class="hero-overlay"></div>
		<img
			src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
			alt="Hemp fields in the Himalayas"
			class="hero-image"
		/>
		<div class="hero-content">
			<div class="container">
				<span class="hero-badge">🌿 Est. 2025 · Kathmandu, Nepal</span>
				<h1>Himalayan Hemp Heaven</h1>
				<p class="hero-subtitle">
					To develop a competitive, sustainable, and export-oriented hemp industry that positions
					Nepal as a global supplier of high-quality hemp-based products.
				</p>
				<div class="hero-actions">
					<a href="/categories" class="btn-primary">Explore Products</a>
					<a href="/contact" class="btn-outline">Get in Touch</a>
				</div>
			</div>
		</div>
	</section>
	<!-- About / Introduction Section -->
	<section class="intro-section">
		<div class="container">
			<div class="intro-full">
				<span class="section-badge">About Us</span>
				<h2>Who We Are</h2>
				<p>
					Himalayan Hemp Heaven (HHH), established in 2025 in Kathmandu, Nepal, is a
					sustainability-driven enterprise dedicated to developing high-value, 100 percent
					Nepal-made hemp products by utilizing locally cultivated hemp. The company operates at the
					intersection of sustainable manufacturing, green innovation, and inclusive economic
					development, with the objective of positioning Nepal as a competitive player in the
					rapidly expanding global hemp-based products market.
				</p>
				<p>
					Hemp has been cultivated in Nepal since ancient times and was traditionally used to
					produce clothing, ropes, sacks, and household textiles due to its exceptional strength and
					durability. Historically, hemp fabric was hand-spun and woven by local communities using
					indigenous techniques. With the advent of synthetic fibers and industrial textiles, hemp
					gradually declined in commercial use. However, in recent years, global awareness of
					environmental degradation, climate change, and unsustainable fashion has triggered a
					strong revival of hemp textiles and products. Today, hemp is internationally recognized as
					a premium, eco-friendly raw material, and demand for hemp-based apparel, footwear, food,
					and wellness products is growing steadily across Europe, North America, and Asia.
				</p>
				<p>
					Himalayan Hemp Heaven strategically leverages Nepal's natural advantage: hemp grows
					naturally in the Himalayan region, requires minimal water, does not need chemical
					pesticides or fertilizers, and improves soil health. Hemp plants absorb significantly
					higher levels of carbon dioxide compared to many conventional crops, making hemp
					cultivation a powerful tool for carbon sequestration and climate change mitigation.
					Through responsible sourcing and environmentally conscious processing, we align our
					operations with global sustainability standards and circular economy principles.
				</p>
				<div class="intro-tags">
					<span class="tag">🌱 Eco-Friendly</span>
					<span class="tag">��🇵 Made in Nepal</span>
					<span class="tag">♻️ Sustainable</span>
					<span class="tag">�� Fair Trade</span>
				</div>
			</div>
		</div>
	</section>

	<!-- Objectives Section -->
	<section class="objectives-section">
		<div class="container">
			<div class="section-header">
				<span class="section-badge">What We Stand For</span>
				<h2>Our Objectives</h2>
				<p>Five core commitments that shape our mission and drive our impact</p>
			</div>
			<div class="objectives-list">
				{#each objectives as obj, i}
					<div class="obj-item">
						<div class="obj-left">
							<div class="obj-step">
								<span class="obj-num">{i + 1}</span>
							</div>
							{#if i < objectives.length - 1}
								<div class="obj-connector"></div>
							{/if}
						</div>
						<div class="obj-content">
							<div class="obj-icon-badge">{obj.icon}</div>
							<div class="obj-text">
								<h3>{obj.title}</h3>
								<p>{obj.description}</p>
							</div>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>
	<!-- CTA Section -->
	<section class="cta-section">
		<div class="container">
			<div class="cta-content">
				<h2>Join the Sustainable Movement</h2>
				<p>
					Every purchase you make supports local Nepalese farmers and contributes to a healthier
					planet for future generations.
				</p>
				<div class="cta-buttons">
					<a href="/categories" class="btn-primary btn-lg">
						Shop Now
						<svg
							width="18"
							height="18"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg
						>
					</a>
					<a href="/contact" class="btn-ghost">Contact Us</a>
				</div>
			</div>
		</div>
	</section>
</main>

<Footer />

<style>
	.about-page {
		overflow-x: hidden;
		font-family: 'Inter', system-ui, sans-serif;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 24px;
	}

	/* ── Hero ── */
	.hero-section {
		position: relative;
		height: 85vh;
		min-height: 560px;
		display: flex;
		align-items: center;
		overflow: hidden;
	}

	.hero-image {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.hero-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, rgba(5, 36, 12, 0.82) 0%, rgba(5, 100, 60, 0.55) 100%);
		z-index: 1;
	}

	.hero-content {
		position: relative;
		z-index: 2;
		width: 100%;
		color: white;
	}

	.hero-badge {
		display: inline-block;
		background: #0b5d1e;
		backdrop-filter: blur(8px);
		border: 1px solid rgba(255, 255, 255, 0.25);
		padding: 8px 20px;
		border-radius: 50px;
		font-size: 13px;
		font-weight: 600;
		margin-bottom: 24px;
		letter-spacing: 0.5px;
	}

	.hero-content h1 {
		font-size: clamp(2.4rem, 5vw, 4rem);
		font-weight: 800;
		line-height: 1.15;
		margin-bottom: 20px;
		max-width: 100%;
	}

	.hero-subtitle {
		font-size: clamp(1rem, 2vw, 1.2rem);
		line-height: 1.7;
		opacity: 0.9;
		max-width: 600px;
		margin-bottom: 40px;
	}

	.hero-actions {
		display: flex;
		gap: 16px;
		flex-wrap: wrap;
	}
	.hero-actions a {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #0b5d1e;
		box-shadow: none;
	}

	/* ── Section Badge & Header ── */
	.section-badge {
		display: inline-block;
		background: #0b5d1e;
		color: #fff;
		padding: 6px 16px;
		border-radius: 50px;
		font-size: 13px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.8px;
		margin-bottom: 12px;
		border: 1px solid #a7f3d0;
	}

	.section-header {
		text-align: center;
		margin-bottom: 56px;
	}

	.section-header h2 {
		font-size: clamp(1.8rem, 3vw, 2.6rem);
		font-weight: 800;
		color: #09240f;
		margin-bottom: 12px;
		line-height: 1.2;
	}

	.section-header.light h2 {
		color: white;
	}

	.section-header p {
		font-size: 1.05rem;
		color: #6b7280;
		max-width: 500px;
		margin: 0 auto;
	}

	.section-header.light p {
		color: rgba(255, 255, 255, 0.8);
	}

	/* ── Intro / About ── */
	.intro-section {
		padding: 100px 0;
		background: #fafafa;
	}

	.intro-full {
		max-width: 860px;
		margin: 0 auto;
		text-align: left;
	}

	.intro-full .section-badge {
		display: inline-block;
		margin-bottom: 12px;
	}

	.intro-full h2 {
		font-size: clamp(1.8rem, 3vw, 2.6rem);
		font-weight: 800;
		color: #09240f;
		margin-bottom: 28px;
		line-height: 1.2;
	}

	.intro-full p {
		font-size: 1.05rem;
		line-height: 1.85;
		color: #4b5563;
		margin-bottom: 20px;
	}

	.intro-full p strong {
		color: #059669;
		font-weight: 700;
	}

	.intro-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 32px;
	}

	.tag {
		background: #0b5d1e;
		border: 1.5px solid #d1fae5;
		color: #fff;
		padding: 8px 16px;
		border-radius: 50px;
		font-size: 13px;
		font-weight: 600;
		transition: all 0.2s ease;
	}

	.tag:hover {
		background: #059669;
		color: white;
		border-color: #059669;
	}

	/* ── Objectives ── */
	.objectives-section {
		padding: 100px 0;
		background: white;
	}

	.objectives-list {
		max-width: 860px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 0;
	}

	.obj-item {
		display: flex;
		gap: 28px;
		align-items: flex-start;
	}

	.obj-left {
		display: flex;
		flex-direction: column;
		align-items: center;
		flex-shrink: 0;
	}

	.obj-step {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: #0b5d1e;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 4px 16px rgba(5, 150, 105, 0.3);
		flex-shrink: 0;
	}

	.obj-num {
		color: white;
		font-size: 18px;
		font-weight: 800;
		line-height: 1;
	}

	.obj-connector {
		width: 2px;
		flex: 1;
		min-height: 40px;
		background: #0b5d1e;
		margin: 6px 0;
	}

	.obj-content {
		display: flex;
		align-items: flex-start;
		gap: 18px;
		padding: 20px 28px 36px;
		border-radius: 16px;
		background: #0b5d1e;
		border: 1.5px solid #f3f4f6;
		width: 100%;
		transition: all 0.3s ease;
		margin-bottom: 5px;
	}

	.obj-content:hover {
		background: #0b5d1e;
		border-color: #d1fae5;
		box-shadow: 0 8px 32px rgba(5, 150, 105, 0.09);
		transform: translateX(6px);
	}

	.obj-icon-badge {
		font-size: 30px;
		width: 52px;
		height: 52px;
		background: #ecfdf5;
		border-radius: 14px;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.obj-text h3 {
		font-size: 17px;
		font-weight: 700;
		color: #fff;
		margin: 0 0 6px;
	}

	.obj-text p {
		font-size: 14.5px;
		color: #fff;
		line-height: 1.7;
		margin: 0;
	}

	@keyframes progressGrow {
		from {
			width: 0;
		}
		to {
			width: 60%;
		}
	}

	/* ── CTA ── */
	.cta-section {
		padding: 100px 0;
		background: #fafafa;
		text-align: center;
	}

	.cta-content {
		max-width: 620px;
		margin: 0 auto;
	}

	.cta-content h2 {
		font-size: clamp(1.8rem, 3vw, 2.6rem);
		font-weight: 800;
		color: #09240f;
		margin-bottom: 16px;
	}

	.cta-content p {
		font-size: 1.05rem;
		color: #6b7280;
		line-height: 1.7;
		margin-bottom: 40px;
	}

	.cta-buttons {
		display: flex;
		justify-content: center;
		gap: 16px;
		flex-wrap: wrap;
	}

	/* ── Buttons ── */
	.btn-primary {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #0b5d1e;
		color: white;
		padding: 14px 28px;
		border-radius: 12px;
		font-weight: 700;
		font-size: 15px;
		text-decoration: none;
		transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
		box-shadow: 0 8px 24px rgba(5, 150, 105, 0.3);
	}

	.btn-primary:hover {
		transform: translateY(-4px);
		box-shadow: 0 16px 40px rgba(5, 150, 105, 0.4);
	}

	.btn-primary.btn-lg {
		padding: 16px 36px;
		font-size: 16px;
		border-radius: 14px;
	}

	.btn-outline {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: transparent;
		color: white;
		padding: 14px 28px;
		border-radius: 12px;
		font-weight: 700;
		font-size: 15px;
		text-decoration: none;
		border: 2px solid rgba(255, 255, 255, 0.5);
		transition: all 0.3s ease;
	}

	.btn-outline:hover {
		background: rgba(255, 255, 255, 0.15);
		border-color: white;
	}

	.btn-ghost {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: white;
		color: #059669;
		padding: 16px 36px;
		border-radius: 14px;
		font-weight: 700;
		font-size: 16px;
		text-decoration: none;
		border: 2px solid #d1fae5;
		transition: all 0.3s ease;
	}

	.btn-ghost:hover {
		background: #f0fdf4;
		border-color: #059669;
		transform: translateY(-4px);
	}

	/* ── Responsive ── */

	@media (max-width: 768px) {
		.container {
			padding: 0 16px;
		}

		.hero-section {
			height: 75vh;
		}

		.obj-content {
			padding: 16px 18px 28px;
			gap: 12px;
		}

		.obj-icon-badge {
			width: 42px;
			height: 42px;
			font-size: 22px;
		}
		.intro-section,
		.objectives-section,
		.cta-section {
			padding: 72px 0;
		}
	}

	@media (max-width: 480px) {
		.hero-section {
			min-height: 500px;
		}

		.hero-content h1 {
			font-size: 2rem;
		}
		.hero-actions {
			flex-direction: column;
		}

		.btn-primary,
		.btn-outline,
		.btn-ghost {
			width: 100%;
			justify-content: center;
		}
	}
</style>
