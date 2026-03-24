<script lang="ts">
	let currentTestimonial = $state(0);
	import { getImageUrl } from '$lib/utils/image';
	let { testimonialsData = [] } = $props();
	const testimonials =
		testimonialsData.length > 0
			? testimonialsData
			: [
					// {
					// 	id: 1,
					// 	name: 'Sarah Johnson',
					// 	role: 'Wellness Enthusiast',
					// 	avatar:
					// 		'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
					// 	content:
					// 		'These hemp products have completely transformed my daily wellness routine. The quality is exceptional and the effects are exactly what I needed for better sleep and relaxation.',
					// 	rating: 5,
					// 	location: 'California, USA'
					// },
					// {
					// 	id: 2,
					// 	name: 'Michael Chen',
					// 	role: 'Fitness Coach',
					// 	avatar:
					// 		'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
					// 	content:
					// 		'As a fitness professional, I recommend these hemp products to my clients for recovery. The natural approach to wellness is outstanding and results speak for themselves.',
					// 	rating: 5,
					// 	location: 'New York, USA'
					// },
					// {
					// 	id: 3,
					// 	name: 'Emma Rodriguez',
					// 	role: 'Yoga Instructor',
					// 	avatar:
					// 		'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
					// 	content:
					// 		'The mindful approach to wellness through these hemp products aligns perfectly with my yoga practice. I feel more centered and balanced throughout the day.',
					// 	rating: 5,
					// 	location: 'Texas, USA'
					// },
					// {
					// 	id: 4,
					// 	name: 'David Thompson',
					// 	role: 'Business Owner',
					// 	avatar:
					// 		'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
					// 	content:
					// 		'Managing stress as an entrepreneur is crucial. These hemp products help me maintain focus during the day and unwind effectively in the evening. Highly recommended!',
					// 	rating: 5,
					// 	location: 'Florida, USA'
					// },
					// {
					// 	id: 5,
					// 	name: 'Lisa Park',
					// 	role: 'Healthcare Professional',
					// 	avatar:
					// 		'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
					// 	content:
					// 		"The therapeutic benefits and quality standards of these hemp products are impressive. I've seen positive results in my own wellness journey and recommend them professionally.",
					// 	rating: 5,
					// 	location: 'Washington, USA'
					// }
				];

	function nextTestimonial() {
		currentTestimonial = (currentTestimonial + 1) % testimonials.length;
	}

	function prevTestimonial() {
		currentTestimonial =
			currentTestimonial === 0 ? testimonials.length - 1 : currentTestimonial - 1;
	}

	function goToTestimonial(index: number) {
		currentTestimonial = index;
	}

	// Auto-rotate testimonials
	let autoRotate = $state(true);
	$effect(() => {
		if (autoRotate) {
			const interval = setInterval(() => {
				nextTestimonial();
			}, 6000);
			return () => clearInterval(interval);
		}
	});

	function pauseAutoRotate() {
		autoRotate = false;
	}

	function resumeAutoRotate() {
		autoRotate = true;
	}
</script>

<section class="testimonials-section">
	<div class="container">
		<!-- Section Header -->
		<div class="section-header">
			<!-- <span class="section-badge">Testimonials</span> -->
			<h2>What Our Customers Say</h2>
			<p>
				Real experiences from people who trust our premium hemp products for their wellness journey.
			</p>
		</div>

		<!-- Testimonials Slider -->
		<div
			class="testimonials-wrapper"
			onmouseenter={pauseAutoRotate}
			onmouseleave={resumeAutoRotate}
		>
			<button class="nav-btn prev-btn" onclick={prevTestimonial} aria-label="Previous testimonial">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
					<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
				</svg>
			</button>

			<div class="testimonials-container">
				<div
					class="testimonials-slider"
					style="transform: translateX(-{currentTestimonial * 100}%)"
				>
					{#each testimonials as testimonial, index}
						<div class="testimonial-card" class:active={index === currentTestimonial}>
							<!-- Quote Icon -->
							<div class="quote-icon">
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
									<path
										d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-10zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"
									/>
								</svg>
							</div>

							<!-- Content -->
							<div class="testimonial-content">
								<p>{testimonial.content}</p>
							</div>

							<!-- Rating -->
							<div class="rating">
								{#each Array(testimonial.rating) as _, i}
									<svg
										class="star"
										xmlns="http://www.w3.org/2000/svg"
										viewBox="0 0 24 24"
										fill="currentColor"
									>
										<path
											d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
										/>
									</svg>
								{/each}
							</div>

							<!-- Author -->
							<div class="testimonial-author">
								<div class="author-avatar">
									<img src={getImageUrl(testimonial.photo)} alt={testimonial.name} />
								</div>
								<div class="author-info">
									<h4>{testimonial.name}</h4>
									<span class="author-role">{testimonial.role}</span>
									<span class="author-location">{testimonial.location}</span>
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>

			<button class="nav-btn next-btn" onclick={nextTestimonial} aria-label="Next testimonial">
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
					<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
				</svg>
			</button>
		</div>

		<!-- Dots Indicator -->
		<div class="dots-indicator">
			{#each testimonials as _, index}
				<button
					class="dot"
					class:active={index === currentTestimonial}
					onclick={() => goToTestimonial(index)}
					aria-label="Go to testimonial {index + 1}"
				></button>
			{/each}
		</div>

		<!-- Stats -->
		<!-- <div class="testimonial-stats">
			<div class="stat-item">
				<span class="stat-number">10,000+</span>
				<span class="stat-label">Happy Customers</span>
			</div>
			<div class="stat-item">
				<span class="stat-number">4.9/5</span>
				<span class="stat-label">Average Rating</span>
			</div>
			<div class="stat-item">
				<span class="stat-number">98%</span>
				<span class="stat-label">Satisfaction Rate</span>
			</div>
		</div> -->
	</div>
</section>

<style>
	.testimonials-section {
		background: #0b5d1e;
		padding: 80px 0;
		position: relative;
		overflow: hidden;
	}

	.testimonials-section::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23035d16' fill-opacity='0.02'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
			repeat;
		pointer-events: none;
	}

	.container {
		max-width: 1440px;
		margin: 0 auto;
		padding: 0 24px;
		position: relative;
		z-index: 1;
	}

	.section-header {
		text-align: center;
		margin-bottom: 60px;
	}

	.section-badge {
		background: linear-gradient(135deg, #035d16 0%, #04751c 100%);
		color: #fff;
		padding: 8px 24px;
		border-radius: 50px;
		font-size: 14px;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 1px;
		display: inline-block;
		margin-bottom: 20px;
		box-shadow: 0 4px 20px rgba(3, 93, 22, 0.3);
	}

	.section-header h2 {
		font-size: 48px;
		font-weight: 800;
		color: #ffffff;
		margin: 0 0 20px 0;
		line-height: 1.2;
		letter-spacing: -1px;
	}

	.section-header p {
		font-size: 18px;
		color: #ffffff;
		/* max-width: 600px; */
		margin: 0 auto;
		line-height: 1.6;
	}

	.testimonials-wrapper {
		display: flex;
		align-items: center;
		gap: 40px;
		margin-bottom: 50px;
		position: relative;
	}

	.testimonials-container {
		flex: 1;
		overflow: hidden;
		border-radius: 24px;
		position: relative;
	}

	.testimonials-slider {
		display: flex;
		transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.testimonial-card {
		min-width: 100%;
		background: #fff;
		padding: 50px;
		border-radius: 24px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
		border: 1px solid rgba(3, 93, 22, 0.1);
		position: relative;
		transition: all 0.3s ease;
	}

	.testimonial-card.active {
		transform: scale(1);
	}

	.quote-icon {
		position: absolute;
		top: 10px;
		/* left: 50px; */
		width: 60px;
		height: 60px;
		background: linear-gradient(135deg, #035d16 0%, #04751c 100%);
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 10px 30px rgba(3, 93, 22, 0.3);
	}

	.quote-icon svg {
		width: 24px;
		height: 24px;
		color: #fff;
	}

	.testimonial-content {
		margin-bottom: 30px;
	}

	.testimonial-content p {
		font-size: 20px;
		line-height: 1.7;
		color: #333;
		margin-left: 20px;
		font-style: italic;
		text-align: center;
		padding: 20px;
	}

	.rating {
		display: flex;
		justify-content: center;
		gap: 4px;
		margin-bottom: 30px;
	}

	.star {
		width: 24px;
		height: 24px;
		color: #fbbf24;
		filter: drop-shadow(0 2px 4px rgba(251, 191, 36, 0.3));
	}

	.testimonial-author {
		display: flex;
		align-items: center;
		gap: 20px;
		justify-content: center;
	}

	.author-avatar {
		width: 70px;
		height: 70px;
		border-radius: 50%;
		overflow: hidden;
		border: 4px solid rgba(3, 93, 22, 0.1);
		flex-shrink: 0;
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
	}

	.author-avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.author-info {
		text-align: left;
	}

	.author-info h4 {
		font-size: 20px;
		font-weight: 700;
		color: #1a1a1a;
		margin: 0 0 4px 0;
	}

	.author-role {
		display: block;
		font-size: 16px;
		color: #035d16;
		font-weight: 600;
		margin-bottom: 2px;
	}

	.author-location {
		display: block;
		font-size: 14px;
		color: #999;
	}

	.nav-btn {
		background: #fff;
		border: 2px solid rgba(3, 93, 22, 0.2);
		color: #035d16;
		width: 56px;
		height: 56px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s ease;
		box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
		flex-shrink: 0;
	}

	.nav-btn:hover {
		background: #035d16;
		color: #fff;
		border-color: #035d16;
		transform: translateY(-2px);
		box-shadow: 0 15px 35px rgba(3, 93, 22, 0.3);
	}

	.nav-btn svg {
		width: 24px;
		height: 24px;
	}

	.dots-indicator {
		display: flex;
		justify-content: center;
		gap: 12px;
		margin-bottom: 60px;
	}

	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		border: none;
		background: rgba(3, 93, 22, 0.2);
		cursor: pointer;
		transition: all 0.3s ease;
	}

	.dot.active {
		background: #035d16;
		transform: scale(1.2);
		box-shadow: 0 4px 12px rgba(3, 93, 22, 0.4);
	}

	.testimonial-stats {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 40px;
		background: #fff;
		padding: 40px;
		border-radius: 20px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
		border: 1px solid rgba(3, 93, 22, 0.1);
	}

	.stat-item {
		text-align: center;
	}

	.stat-number {
		display: block;
		font-size: 36px;
		font-weight: 800;
		color: #035d16;
		margin-bottom: 8px;
		line-height: 1;
	}

	.stat-label {
		font-size: 16px;
		color: #666;
		font-weight: 600;
	}

	@media (max-width: 1024px) {
		.testimonials-wrapper {
			gap: 20px;
		}

		.section-header h2 {
			font-size: 36px;
		}

		.testimonial-card {
			padding: 40px 30px;
		}

		.testimonial-content p {
			font-size: 18px;
		}

		.nav-btn {
			width: 48px;
			height: 48px;
		}

		.nav-btn svg {
			width: 20px;
			height: 20px;
		}
	}

	@media (max-width: 768px) {
		.testimonials-section {
			padding: 60px 0;
		}

		.container {
			padding: 0 20px;
		}

		.section-header {
			margin-bottom: 40px;
		}

		.section-header h2 {
			font-size: 32px;
		}

		.section-header p {
			font-size: 16px;
		}

		.testimonials-wrapper {
			flex-direction: column;
			gap: 20px;
		}

		.nav-btn {
			display: none;
		}

		.testimonial-card {
			padding: 30px 20px;
		}

		.testimonial-content p {
			font-size: 16px;
		}

		.testimonial-author {
			flex-direction: column;
			text-align: center;
		}

		.author-info {
			text-align: center;
		}

		.testimonial-stats {
			grid-template-columns: 1fr;
			gap: 30px;
			padding: 30px 20px;
		}

		.stat-number {
			font-size: 28px;
		}
	}

	@media (max-width: 480px) {
		.testimonial-card {
			padding: 25px 15px;
		}

		.quote-icon {
			width: 50px;
			height: 50px;
			left: 15px;
			top: -15px;
		}

		.quote-icon svg {
			width: 20px;
			height: 20px;
		}

		.testimonial-content p {
			font-size: 15px;
		}

		.author-avatar {
			width: 60px;
			height: 60px;
		}

		.star {
			width: 20px;
			height: 20px;
		}
	}
</style>
