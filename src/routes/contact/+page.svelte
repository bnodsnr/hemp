<script lang="ts">
	import Topbar from '$lib/components/Topbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { showToast } from '$lib/stores/toast';
	import type { PageData } from './$types';
	import { getSettings } from '$lib/api';
	let { data }: { data: PageData } = $props();
	console.log(data.settings);
	// let settingsData: Partial<SettingsData> = {};
	// let logo: string | undefined = undefined;

	// async function loadSettings() {
	// 	try {
	// 		settings = await getSettings();
	// 		if (Array.isArray(settings) && settings.length > 0) {
	// 			settingsData = settings[0] || {};
	// 			logo = (settingsData as SettingsData).logo || undefined;
	// 		}
	// 	} catch (e) {
	// 		console.error('Failed to load settings:', e);
	// 	}
	// }

	let formData = $state({
		name: '',
		email: '',
		phone: '',
		subject: '',
		message: ''
	});

	let isSubmitting = $state(false);

	async function handleSubmit(event: Event) {
		event.preventDefault();
		isSubmitting = true;

		try {
			// Simulate API call - replace with your actual endpoint
			await new Promise((resolve) => setTimeout(resolve, 1000));

			showToast('Message sent successfully! We will get back to you soon.', 'success');

			// Reset form
			formData = {
				name: '',
				email: '',
				phone: '',
				subject: '',
				message: ''
			};
		} catch (error) {
			showToast('Failed to send message. Please try again.', 'error');
		} finally {
			isSubmitting = false;
		}
	}

	// onMount(async () => {
	// 	console.log(settings);
	// 	// load settings for topbar (logo, phone, etc.)
	// 	await loadSettings();
	// });
</script>

<svelte:head>
	<title>Contact Us - Hemp Store</title>
	<meta
		name="description"
		content="Get in touch with us. We're here to help with any questions about our hemp products."
	/>
</svelte:head>

<Topbar />

<div class="contact-page">
	<!-- Hero Section -->
	<section class="hero-section">
		<div class="hero-content">
			<span class="hero-badge">Get In Touch</span>
			<h1 class="hero-title">Contact Us</h1>
			<p class="hero-subtitle">
				Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as
				possible.
			</p>
		</div>
	</section>

	<!-- Contact Content -->
	<section class="contact-section">
		<div class="container">
			<div class="contact-grid">
				<!-- Contact Information -->
				<div class="contact-info">
					<h2 class="info-title">Let's Talk</h2>
					<p class="info-description">
						Whether you have a question about our products, sustainability practices, or anything
						else, our team is ready to answer all your questions.
					</p>

					<div class="info-cards">
						<div class="info-card">
							<div class="info-icon">
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke-width="2" />
									<polyline points="9 22 9 12 15 12 15 22" stroke-width="2" />
								</svg>
							</div>
							<div class="info-content">
								<h3 class="info-card-title">Visit Us</h3>
								<p class="info-card-text">
									{data.settings?.address_line1 || '123 Hemp Street, Green Valley'}<br />
									{data.settings?.city || 'California'}, {data.settings?.country || '90210'}
								</p>
							</div>
						</div>

						<div class="info-card">
							<div class="info-icon">
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<path
										d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
										stroke-width="2"
									/>
								</svg>
							</div>
							<div class="info-content">
								<h3 class="info-card-title">Call Us</h3>
								<p class="info-card-text">
									{data.settings?.phone_number || '(707) 000-0000'}<br />
									<!-- Toll Free: 1-800-9000 -->
								</p>
							</div>
						</div>

						<div class="info-card">
							<div class="info-icon">
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<path
										d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
										stroke-width="2"
									/>
									<polyline points="22,6 12,13 2,6" stroke-width="2" />
								</svg>
							</div>
							<div class="info-content">
								<h3 class="info-card-title">Email Us</h3>
								<p class="info-card-text">
									{data.settings?.email || 'info@hempstore.com'}<br />
									<!-- support@hempstore.com -->
								</p>
							</div>
						</div>

						<div class="info-card">
							<div class="info-icon">
								<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<circle cx="12" cy="12" r="10" stroke-width="2" />
									<polyline points="12 6 12 12 16 14" stroke-width="2" />
								</svg>
							</div>
							<div class="info-content">
								<h3 class="info-card-title">Working Hours</h3>
								<p class="info-card-text">
									{data.settings?.working_hours || 'Mon - Fri: 9:00 AM - 6:00 PM'}<br />
								</p>
							</div>
						</div>
					</div>

					<!-- Social Links -->
					<div class="social-section">
						<h3 class="social-title">Follow Us</h3>
						<div class="social-links">
							<a href="#" class="social-link" aria-label="Facebook">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
									<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
								</svg>
							</a>
							<a href="#" class="social-link" aria-label="Instagram">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke-width="2" />
									<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke-width="2" />
									<line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke-width="2" />
								</svg>
							</a>
							<a href="#" class="social-link" aria-label="Twitter">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
									<path
										d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
									/>
								</svg>
							</a>
							<a href="#" class="social-link" aria-label="LinkedIn">
								<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<path
										d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
										stroke-width="2"
									/>
									<rect x="2" y="9" width="4" height="12" stroke-width="2" />
									<circle cx="4" cy="4" r="2" stroke-width="2" />
								</svg>
							</a>
						</div>
					</div>
				</div>

				<!-- Contact Form -->
				<div class="contact-form-wrapper">
					<form class="contact-form" onsubmit={handleSubmit}>
						<h2 class="form-title">Send us a Message</h2>
						<p class="form-description">
							Fill out the form below and we'll get back to you within 24 hours.
						</p>

						<div class="form-row">
							<div class="form-group">
								<label for="name" class="form-label">Your Name*</label>
								<input
									type="text"
									id="name"
									bind:value={formData.name}
									required
									class="form-input"
									placeholder="John Doe"
								/>
							</div>

							<div class="form-group">
								<label for="email" class="form-label">Email Address*</label>
								<input
									type="email"
									id="email"
									bind:value={formData.email}
									required
									class="form-input"
									placeholder="john@example.com"
								/>
							</div>
						</div>

						<div class="form-row">
							<div class="form-group">
								<label for="phone" class="form-label">Phone Number</label>
								<input
									type="tel"
									id="phone"
									bind:value={formData.phone}
									class="form-input"
									placeholder="(123) 456-7890"
								/>
							</div>

							<div class="form-group">
								<label for="subject" class="form-label">Subject*</label>
								<input
									type="text"
									id="subject"
									bind:value={formData.subject}
									required
									class="form-input"
									placeholder="How can we help?"
								/>
							</div>
						</div>

						<div class="form-group">
							<label for="message" class="form-label">Message*</label>
							<textarea
								id="message"
								bind:value={formData.message}
								required
								class="form-textarea"
								placeholder="Tell us more about your inquiry..."
								rows="6"
							></textarea>
						</div>

						<button type="submit" class="submit-btn" disabled={isSubmitting}>
							{#if isSubmitting}
								<svg
									class="spinner"
									width="20"
									height="20"
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
								>
									<path
										d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
										stroke-width="2"
									/>
								</svg>
								Sending...
							{:else}
								Send Message
								<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
									<line x1="22" y1="2" x2="11" y2="13" stroke-width="2" />
									<polygon points="22 2 15 22 11 13 2 9 22 2" stroke-width="2" />
								</svg>
							{/if}
						</button>
					</form>
				</div>
			</div>
		</div>
	</section>

	<!-- Office Locations Section -->
	<section class="office-locations-section">
		<div class="container">
			<div class="locations-header">
				<h2 class="locations-title">Our Office Locations</h2>
				<p class="locations-subtitle">We operate globally with offices in the UK and Nepal</p>
			</div>

			<div class="locations-grid">
				<!-- UK Office -->
				<div class="location-card uk-location">
					<div class="location-header">
						<div class="location-flag">🇬🇧</div>
						<h3 class="location-title">United Kingdom</h3>
					</div>

					<div class="location-details">
						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke-width="2" />
								<circle cx="12" cy="10" r="3" stroke-width="2" />
							</svg>
							<div>
								<p class="detail-label">Address</p>
								<p class="detail-text">
									327 Pilton Avenue<br />Edinburgh EH5 2BL<br />United Kingdom
								</p>
							</div>
						</div>

						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path
									d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
									stroke-width="2"
								/>
							</svg>
							<div>
								<p class="detail-label">Phone</p>
								<a href="tel:+441316004567" class="detail-link">447522958394</a>
							</div>
						</div>

						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path
									d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
									stroke-width="2"
								/>
								<polyline points="22,6 12,13 2,6" stroke-width="2" />
							</svg>
							<div>
								<p class="detail-label">Email</p>
								<a href="mailto:uk@hempenheaven.com" class="detail-link"
									>uk@himilayanhempenheaven.com</a
								>
							</div>
						</div>
					</div>
				</div>

				<!-- Nepal Office -->
				<div class="location-card nepal-location">
					<div class="location-header">
						<div class="location-flag">🇳🇵</div>
						<h3 class="location-title">Nepal</h3>
					</div>

					<div class="location-details">
						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke-width="2" />
								<circle cx="12" cy="10" r="3" stroke-width="2" />
							</svg>
							<div>
								<p class="detail-label">Address</p>
								<p class="detail-text">
									{data.settings.address_line1}<br />{data.settings.city}<br />{data.settings
										.country}
								</p>
							</div>
						</div>

						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path
									d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
									stroke-width="2"
								/>
							</svg>
							<div>
								<p class="detail-label">Phone</p>
								<a href="tel:+977-9841234567" class="detail-link">+977 984 123 4567</a>
							</div>
						</div>

						<div class="detail-item">
							<svg class="detail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path
									d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
									stroke-width="2"
								/>
								<polyline points="22,6 12,13 2,6" stroke-width="2" />
							</svg>
							<div>
								<p class="detail-label">Email</p>
								<a href="mailto:nepal@hempenheaven.com" class="detail-link">{data.settings.email}</a
								>
							</div>
						</div>
					</div>

					<!-- <a
						href="https://maps.google.com/maps?q=Shanta+Bhawan+Marg+Lalitpur+Nepal"
						target="_blank"
						rel="noopener noreferrer"
						class="directions-link"
					>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
							<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke-width="2" />
							<polyline points="15 3 21 3 21 9" stroke-width="2" />
							<line x1="10" y1="14" x2="21" y2="3" stroke-width="2" />
						</svg>
						Get Directions
					</a> -->
				</div>
			</div>
		</div>
	</section>

	<!-- Map Section -->
	<section class="map-section">
		<div class="map-container">
			<div class="map-wrapper">
				{@html data.settings.map_embed_code}
			</div>
		</div>
	</section>
</div>

<Footer />

<style>
	.contact-page {
		background: #fff;
	}

	/* Hero Section */
	.hero-section {
		background: #0b5d1e;
		padding: 80px 0 60px;
		position: relative;
		overflow: hidden;
	}

	.hero-section::before {
		content: '';
		position: absolute;
		top: -50%;
		right: -20%;
		width: 600px;
		height: 600px;
		background: radial-gradient(circle, rgba(212, 165, 116, 0.15) 0%, transparent 70%);
		border-radius: 50%;
	}

	.hero-content {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 24px;
		text-align: center;
		position: relative;
		z-index: 2;
	}

	.hero-badge {
		display: inline-block;
		background: #fff;
		color: #09240f;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 1.5px;
		padding: 6px 18px;
		border-radius: 20px;
		margin-bottom: 20px;
		box-shadow: 0 4px 12px rgba(212, 165, 116, 0.3);
	}

	.hero-title {
		font-size: 3.5rem;
		font-weight: 900;
		color: white;
		margin-bottom: 16px;
		line-height: 1.2;
		letter-spacing: -1px;
	}

	.hero-subtitle {
		font-size: 1.15rem;
		color: rgba(255, 255, 255, 0.9);
		max-width: 600px;
		margin: 0 auto;
		line-height: 1.6;
	}

	/* Contact Section */
	.contact-section {
		padding: 80px 0;
		background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%);
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 24px;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1.2fr;
		gap: 60px;
		align-items: start;
	}

	/* Contact Info */
	.contact-info {
		position: sticky;
		top: 100px;
	}

	.info-title {
		font-size: 2.5rem;
		font-weight: 900;
		color: #09240f;
		margin-bottom: 16px;
		line-height: 1.2;
	}

	.info-description {
		font-size: 1.05rem;
		color: #6b7280;
		line-height: 1.7;
		margin-bottom: 40px;
	}

	.info-cards {
		display: grid;
		gap: 20px;
		margin-bottom: 40px;
	}

	.info-card {
		display: flex;
		gap: 16px;
		padding: 24px;
		background: white;
		border-radius: 12px;
		border: 1px solid #e5e7eb;
		transition: all 0.3s ease;
	}

	.info-card:hover {
		border-color: #09240f;
		box-shadow: 0 4px 16px rgba(9, 36, 15, 0.15);
		transform: translateY(-2px);
	}

	.info-icon {
		width: 48px;
		height: 48px;
		min-width: 48px;
		background: #0b5d1e;
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
	}

	.info-content {
		flex: 1;
	}

	.info-card-title {
		font-size: 1.1rem;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 6px;
	}

	.info-card-text {
		font-size: 0.95rem;
		color: #09240f;
		line-height: 1.6;
		margin: 0;
	}

	/* Social Section */
	.social-section {
		padding-top: 32px;
		border-top: 1px solid #e5e7eb;
	}

	.social-title {
		font-size: 1.1rem;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 16px;
	}

	.social-links {
		display: flex;
		gap: 12px;
	}

	.social-link {
		width: 44px;
		height: 44px;
		background: white;
		border: 2px solid #e5e7eb;
		border-radius: 10px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #6b7280;
		transition: all 0.3s ease;
		text-decoration: none;
	}

	.social-link:hover {
		background: #09240f;
		border-color: #09240f;
		color: white;
		transform: translateY(-2px);
	}

	/* Contact Form */
	.contact-form-wrapper {
		/* background: ; */
		border-radius: 20px;
		padding: 40px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
		border: 1px solid #e5e7eb;
	}

	.form-title {
		font-size: 2rem;
		font-weight: 800;
		color: #09240f;
		margin-bottom: 12px;
	}

	.form-description {
		font-size: 0.95rem;
		color: #6b7280;
		margin-bottom: 32px;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 20px;
	}

	.form-group {
		margin-bottom: 24px;
	}

	.form-label {
		display: block;
		font-size: 0.9rem;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 8px;
	}

	.form-input,
	.form-textarea {
		width: 100%;
		padding: 14px 16px;
		border: 2px solid #09240f;
		border-radius: 10px;
		font-size: 0.95rem;
		font-family: inherit;
		color: #09240f;
		background: #f9fafb;
		transition: all 0.3s ease;
	}

	.form-input:focus,
	.form-textarea:focus {
		outline: none;
		border-color: #09240f;
		background: white;
		box-shadow: 0 0 0 3px rgba(9, 36, 15, 0.1);
	}

	.form-textarea {
		resize: vertical;
		min-height: 140px;
	}

	.submit-btn {
		width: 100%;
		padding: 16px 32px;
		background: #0b5d1e;
		color: white;
		border: none;
		border-radius: 12px;
		font-size: 1rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		cursor: pointer;
		transition: all 0.3s ease;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10px;
		margin-top: 8px;
		box-shadow: 0 4px 16px rgba(212, 165, 116, 0.3);
	}

	.submit-btn:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(212, 165, 116, 0.4);
		background: linear-gradient(135deg, #e5b685 0%, #d9aa71 100%);
	}

	.submit-btn:disabled {
		opacity: 0.7;
		cursor: not-allowed;
	}

	.spinner {
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	/* Office Locations Section */
	.office-locations-section {
		padding: 80px 0;
		background: linear-gradient(135deg, #f8f9fa 0%, #f0f4f2 100%);
		position: relative;
		overflow: hidden;
	}

	.office-locations-section::before {
		content: '';
		position: absolute;
		top: -50%;
		right: -10%;
		width: 500px;
		height: 500px;
		background: radial-gradient(circle, rgba(11, 93, 23, 0.08) 0%, transparent 70%);
		border-radius: 50%;
		pointer-events: none;
	}

	.locations-header {
		text-align: center;
		margin-bottom: 60px;
		position: relative;
		z-index: 2;
	}

	.locations-title {
		font-size: 2.8rem;
		font-weight: 900;
		color: #09240f;
		margin-bottom: 12px;
		line-height: 1.2;
	}

	.locations-subtitle {
		font-size: 1.1rem;
		color: #6b7280;
		max-width: 500px;
		margin: 0 auto;
	}

	.locations-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
		gap: 40px;
		position: relative;
		z-index: 2;
	}

	.location-card {
		background: white;
		border-radius: 20px;
		padding: 40px 32px;
		border: 2px solid #e5e7eb;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		overflow: hidden;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
	}

	.location-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 4px;
		background: linear-gradient(90deg, #09240f 0%, #0b5d17 100%);
	}

	.location-card:hover {
		border-color: #0b5d17;
		transform: translateY(-8px);
		box-shadow: 0 16px 40px rgba(11, 93, 23, 0.15);
	}

	.uk-location {
		border-color: #dbeafe;
	}

	.uk-location::before {
		background: linear-gradient(90deg, #1e40af 0%, #1e3a8a 100%);
	}

	.uk-location:hover {
		border-color: #1e40af;
	}

	.nepal-location {
		border-color: #fce7f3;
	}

	.nepal-location::before {
		background: linear-gradient(90deg, #be123c 0%, #831843 100%);
	}

	.nepal-location:hover {
		border-color: #be123c;
	}

	.location-header {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-bottom: 32px;
		padding-bottom: 24px;
		border-bottom: 1px solid #e5e7eb;
	}

	.location-flag {
		font-size: 3rem;
		line-height: 1;
	}

	.location-title {
		font-size: 1.8rem;
		font-weight: 800;
		color: #09240f;
		margin: 0;
		line-height: 1.2;
	}

	.location-details {
		display: flex;
		flex-direction: column;
		gap: 24px;
		margin-bottom: 32px;
	}

	.detail-item {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}

	.detail-icon {
		width: 24px;
		height: 24px;
		min-width: 24px;
		color: #0b5d17;
		stroke: currentColor;
		flex-shrink: 0;
		margin-top: 2px;
	}

	.detail-label {
		font-size: 0.85rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		color: #6b7280;
		margin-bottom: 4px;
	}

	.detail-text {
		font-size: 1rem;
		color: #09240f;
		font-weight: 500;
		line-height: 1.6;
		margin: 0;
	}

	.detail-link {
		font-size: 1rem;
		color: #0b5d17;
		text-decoration: none;
		font-weight: 600;
		transition: all 0.2s ease;
		display: inline-block;
		border-bottom: 2px solid transparent;
	}

	.detail-link:hover {
		color: #09240f;
		border-bottom-color: #0b5d17;
	}

	.directions-link {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		padding: 14px 24px;
		background: linear-gradient(135deg, #0b5d17 0%, #09240f 100%);
		color: white;
		text-decoration: none;
		border-radius: 12px;
		font-weight: 600;
		font-size: 0.95rem;
		transition: all 0.3s ease;
		border: 2px solid transparent;
		width: 100%;
		justify-content: center;
		text-align: center;
	}

	.directions-link svg {
		width: 18px;
		height: 18px;
		flex-shrink: 0;
	}

	.directions-link:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(11, 93, 23, 0.3);
		background: linear-gradient(135deg, #09240f 0%, #082813 100%);
	}

	.directions-link:active {
		transform: translateY(0);
	}

	/* Map Section */
	.map-section {
		width: 100%;
		padding: 0;
		margin: 0;
		position: relative;
		background: transparent;
		display: block;
	}

	.map-container {
		width: 100%;
		max-width: 100%;
		margin: 0;
		padding: 0;
		position: relative;
		overflow: hidden;
		display: block;
	}

	.map-wrapper {
		position: relative;
		width: 100%;
		padding-bottom: 56.25%;
		/* 16:9 aspect ratio */
		height: 0;
		overflow: hidden;
		display: block;
		margin: 0;
	}

	.map-wrapper iframe {
		position: absolute;
		top: 0;
		left: 0;
		width: 100% !important;
		height: 100% !important;
		border: none;
		border-radius: 0;
	}

	.map-overlay {
		position: absolute;
		top: 30px;
		left: 30px;
		z-index: 10;
	}

	.map-info {
		background: #09240f;
		padding: 28px;
		border-radius: 16px;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
		max-width: 320px;
	}

	.map-title {
		font-size: 1.4rem;
		font-weight: 800;
		color: #fff;
		margin-bottom: 8px;
	}

	.map-address {
		font-size: 0.95rem;
		color: #f8f9fa;
		margin-bottom: 20px;
		line-height: 1.6;
	}

	.directions-btn {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 12px 24px;
		background: #f8f9fa;
		color: #09240f;
		text-decoration: none;
		border-radius: 10px;
		font-weight: 600;
		font-size: 0.9rem;
		transition: all 0.3s ease;
	}

	.directions-btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(212, 165, 116, 0.4);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.contact-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}

		.contact-info {
			position: static;
		}

		.hero-title {
			font-size: 2.8rem;
		}

		.locations-grid {
			grid-template-columns: 1fr;
		}

		.locations-title {
			font-size: 2.2rem;
		}
	}

	@media (max-width: 768px) {
		.hero-section {
			padding: 60px 0 40px;
		}

		.hero-title {
			font-size: 2.2rem;
		}

		.hero-subtitle {
			font-size: 1rem;
		}

		.contact-section {
			padding: 60px 0;
		}

		.contact-form-wrapper {
			padding: 28px;
		}

		.form-row {
			grid-template-columns: 1fr;
			gap: 0;
		}

		.info-title {
			font-size: 2rem;
		}

		.form-title {
			font-size: 1.6rem;
		}

		.office-locations-section {
			padding: 60px 0;
		}

		.locations-title {
			font-size: 1.8rem;
		}

		.locations-subtitle {
			font-size: 1rem;
		}

		.locations-grid {
			grid-template-columns: 1fr;
			gap: 24px;
		}

		.location-card {
			padding: 28px 20px;
		}

		.location-header {
			margin-bottom: 20px;
			padding-bottom: 16px;
		}

		.location-flag {
			font-size: 2.5rem;
		}

		.location-title {
			font-size: 1.4rem;
		}

		.location-details {
			gap: 20px;
			margin-bottom: 24px;
		}

		.detail-item {
			gap: 12px;
		}

		.detail-icon {
			width: 20px;
			height: 20px;
		}

		.detail-text {
			font-size: 0.9rem;
		}

		.directions-link {
			padding: 12px 18px;
			font-size: 0.9rem;
		}

		.map-section {
			height: 400px;
		}

		.map-overlay {
			top: 20px;
			left: 20px;
			right: 20px;
		}

		.map-info {
			padding: 20px;
			max-width: 100%;
		}

		.info-cards {
			gap: 16px;
		}

		.info-card {
			padding: 20px;
		}
	}
</style>
