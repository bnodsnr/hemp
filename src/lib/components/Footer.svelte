<script lang="ts">
	import BrandLogo from './BrandLogo.svelte';
	import FooterLogo from './FooterLogo.svelte';
	let currentYear = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="container">
		<div class="footer-content">
			<!-- Brand Section -->
			<div class="footer-brand">
				<div class="brand-logo">
					<FooterLogo />
				</div>
				<p class="brand-description">
					Premium hemp products for a sustainable lifestyle. Natural, eco-friendly, and ethically
					sourced.
				</p>
				<div class="social-links">
					<a href="https://facebook.com" class="social-link" aria-label="Facebook">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
							/>
						</svg>
					</a>
					<a href="https://instagram.com" class="social-link" aria-label="Instagram">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988c6.62 0 11.987-5.367 11.987-11.988C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297L3.323 14.988c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323l1.803-.703c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297l.703 1.803c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323l-1.803.703c-.875.807-2.026 1.297-3.323 1.297z"
							/>
						</svg>
					</a>
					<a href="https://twitter.com" class="social-link" aria-label="Twitter">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"
							/>
						</svg>
					</a>
					<a href="https://youtube.com" class="social-link" aria-label="YouTube">
						<svg viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
							/>
						</svg>
					</a>
				</div>
			</div>

			<!-- Quick Links -->
			<div class="footer-section">
				<h3 class="section-title">Quick Links</h3>
				<ul class="footer-links">
					<li><a href="/about" class="footer-link">About Us</a></li>
					<li><a href="/blogs" class="footer-link">Blog</a></li>
					<li><a href="/contact" class="footer-link">Contact</a></li>
				</ul>
			</div>

			<!-- Customer Service -->
			<div class="footer-section">
				<h3 class="section-title">Customer Service</h3>
				<ul class="footer-links">
					<li><a href="" class="footer-link">Track Order</a></li>
					<li><a href="#" class="footer-link">Returns Policy</a></li>

					<li><a href="#" class="footer-link">FAQ</a></li>
				</ul>
			</div>

			<!-- Newsletter -->
			<div class="footer-section newsletter-section">
				<h3 class="section-title">Newsletter</h3>
				<p class="newsletter-description">Subscribe to get special offers and updates.</p>
				<form class="newsletter-form">
					<div class="input-group">
						<input type="email" placeholder="Your email" class="newsletter-input" required />
						<button type="submit" class="newsletter-btn" aria-label="Subscribe to newsletter">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
								/>
							</svg>
						</button>
					</div>
				</form>
			</div>
		</div>

		<!-- Payment Methods - Centered at bottom -->
		<div class="payment-section">
			<div class="payment-divider"></div>
			<p class="payment-subtitle">Payment Methods</p>
			<div class="payment-methods">
				<div class="payment-icon cash-on-delivery">
					<div class="payment-text">Cash On<br />Delivery</div>
				</div>
				<div class="payment-icon visa">
					<svg viewBox="0 0 48 32" class="payment-logo">
						<rect width="48" height="32" rx="3" fill="#1a1f71" />
						<text
							x="24"
							y="22"
							text-anchor="middle"
							fill="white"
							font-size="11"
							font-weight="700"
							letter-spacing="1">VISA</text
						>
					</svg>
				</div>
				<div class="payment-icon mastercard">
					<svg viewBox="0 0 48 32" class="payment-logo">
						<circle cx="15" cy="16" r="7" fill="#eb001b" />
						<circle cx="33" cy="16" r="7" fill="#ff5f00" />
						<rect width="48" height="32" rx="3" fill="none" stroke="#eee" stroke-width="0.5" />
					</svg>
				</div>
				<div class="payment-icon esewa">
					<img src="/esewa_logo.svg" alt="eSewa" class="payment-image" />
				</div>
				<div class="payment-icon khalti">
					<div class="payment-text khalti-text">Khalti</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Footer Bottom - Content Aligned -->
	<div class="footer-bottom">
		<div class="footer-bottom-content">
			<p class="copyright">© 2024 Himalayan Hemp Heaven. All rights reserved.</p>

			<div class="footer-bottom-links">
				<a href="/privacy" class="bottom-link">Privacy Policy</a>
				<a href="/terms" class="bottom-link">Terms of Service</a>
				<a href="/cookies" class="bottom-link">Cookie Policy</a>
			</div>
		</div>
	</div>
</footer>

<style>
	.footer {
		background: #0b5d17;
		margin-top: 60px;
		width: 100%;
		position: relative;
		overflow-x: hidden;
		box-sizing: border-box;
	}

	.footer::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		background: #0b5d17;
		/* background: linear-gradient(90deg, transparent, #09240f, #00d4aa, #09240f, transparent); */
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 60px 24px 40px;
		width: 100%;
		box-sizing: border-box;
	}

	.footer-content {
		display: grid;
		grid-template-columns: 2fr 1fr 1fr 1.5fr;
		gap: 40px;
		margin-bottom: 40px;
		width: 100%;
	}

	/* Brand Section */
	.footer-brand {
		max-width: 350px;
	}

	.brand-logo {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 20px;
	}

	.brand-description {
		color: #f4fbf6;
		line-height: 1.6;
		margin-bottom: 24px;
		font-size: 0.95rem;
	}

	.social-links {
		display: flex;
		gap: 16px;
	}

	.social-link {
		width: 30px;
		height: 30px;
		/* background: #09240f; */
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		color: #f4fbf6;
		transition: all 0.3s ease;
		text-decoration: none;
	}

	.social-link svg {
		width: 100%;
		height: 100%;
	}

	.social-link:hover {
		background: #f4fbf6;
		color: white;
		transform: translateY(-2px);
	}

	/* Footer Sections */

	.section-title {
		font-size: 20px;
		font-weight: 900;
		color: #f4fbf6;
		margin-bottom: 24px;
	}

	.footer-links {
		list-style: none;
		padding: 0;
		margin: 10px 0;
	}

	.footer-links li {
		margin-bottom: 12px;
	}

	.footer-link {
		color: #f4fbf6;
		text-decoration: none;
		font-size: 0.95rem;
		transition: color 0.3s ease;
	}

	.footer-link:hover {
		color: #f4fbf6;
	}

	/* Newsletter Section */
	.newsletter-section {
		max-width: 280px;
	}

	.newsletter-description {
		color: #f4fbf6;
		font-size: 0.95rem;
		line-height: 1.5;
		margin-bottom: 20px;
	}

	.input-group {
		display: flex;
		background: white;
		border-radius: 50px;
		padding: 4px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
		border: 1px solid #09240f;
	}

	.newsletter-input {
		flex: 1;
		border: none;
		padding: 12px 16px;
		background: transparent;
		outline: none;
		font-size: 0.9rem;
	}

	.newsletter-input::placeholder {
		color: #09240f;
	}

	.newsletter-btn {
		width: 44px;
		height: 44px;
		background: #f4fbf6;
		border: none;
		border-radius: 50%;
		color: white;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
	}

	.newsletter-btn svg {
		width: 18px;
		height: 18px;
	}

	.newsletter-btn:hover {
		background: #f4fbf6;
		transform: scale(1.05);
	}

	/* Payment Methods Section */
	.payment-section {
		text-align: center;
		margin-bottom: 30px;
		padding: 30px 24px 0;
		position: relative;
	}

	.payment-divider {
		width: 60px;
		height: 2px;
		background: linear-gradient(90deg, #059669, #00d4aa);
		margin: 0 auto 16px auto;
		border-radius: 2px;
	}

	.payment-subtitle {
		font-size: 16px;
		color: #f4fbf6;
		margin-bottom: 24px;
		font-weight: 600;
		letter-spacing: 0.5px;
	}

	.payment-methods {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 20px;
		flex-wrap: wrap;
	}

	.payment-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		background: white;
		border-radius: 6px;
		padding: 8px;
		transition: all 0.3s ease;
		cursor: pointer;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		border: 1px solid #e5e5e5;
		min-height: 50px;
		min-width: 70px;
	}

	.payment-icon:hover {
		transform: translateY(-3px);
		box-shadow: 0 6px 20px rgba(5, 150, 105, 0.2);
		border-color: #059669;
	}

	.payment-logo {
		width: 60px;
		height: 32px;
		border-radius: 3px;
	}

	.payment-image {
		width: 60px;
		height: 32px;
		object-fit: contain;
	}

	.payment-text {
		font-size: 12px;
		font-weight: 600;
		color: #059669;
		text-align: center;
		line-height: 1.2;
	}

	.khalti-text {
		color: #5e2bbe;
		font-size: 13px;
	}

	/* Footer Bottom */
	.footer-bottom {
		background: #0b5d17;
		margin-top: 0;
		width: 100%;
		padding: 15px 0;
		border-top: 2px solid #f4fbf6;
	}

	.footer-bottom-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
		max-width: 1200px;
		margin: 0 auto;
		/* padding: 20px 24px; */
		/* border-top: 1px solid #f4fbf6; */
		position: relative;
	}

	.copyright {
		color: #fff;
		font-size: 0.875rem;
		margin: 0;
	}

	/* Airplane Mode Notification */

	.footer-bottom-links {
		display: flex;
		gap: 24px;
	}

	.bottom-link {
		color: #fff;
		text-decoration: none;
		font-size: 0.875rem;
		transition: color 0.3s ease;
	}

	.bottom-link:hover {
		color: green;
	}

	/* Responsive Design */
	@media (max-width: 1200px) {
		.footer-content {
			grid-template-columns: repeat(2, 1fr);
			gap: 32px;
		}
	}

	@media (max-width: 1024px) {
		.footer-content {
			grid-template-columns: repeat(2, 1fr);
			gap: 30px;
		}

		.container {
			padding: 50px 20px 30px;
		}
	}

	@media (max-width: 768px) {
		.container {
			padding: 40px 16px 30px;
		}

		.footer {
			margin-top: 40px;
		}

		.footer-content {
			grid-template-columns: 1fr;
			gap: 30px;
			text-align: center;
		}

		.footer-brand {
			max-width: none;
		}

		.newsletter-section {
			max-width: none;
		}

		.payment-section {
			padding: 0 16px;
		}

		.payment-methods {
			gap: 12px;
		}

		.payment-logo {
			width: 52px;
			height: 28px;
		}

		.payment-image {
			width: 52px;
			height: 28px;
		}

		.payment-icon {
			min-width: 65px;
			min-height: 45px;
		}

		.footer-bottom {
			padding: 16px 0;
		}

		.footer-bottom-content {
			flex-direction: column;
			gap: 16px;
			text-align: center;
			padding: 20px 16px;
		}

		.footer-bottom-links {
			justify-content: center;
		}
	}

	@media (max-width: 480px) {
		.container {
			padding: 30px 16px 20px;
		}

		.footer-content {
			gap: 24px;
		}

		.payment-methods {
			gap: 10px;
		}

		.payment-logo {
			width: 48px;
			height: 26px;
		}

		.payment-image {
			width: 48px;
			height: 26px;
		}

		.payment-icon {
			min-width: 60px;
			min-height: 42px;
			padding: 6px;
		}

		.payment-text {
			font-size: 11px;
		}

		.khalti-text {
			font-size: 12px;
		}

		.footer-bottom {
			padding: 14px 0;
		}

		.footer-bottom-content {
			padding: 20px 16px;
		}

		.footer-bottom-links {
			flex-direction: column;
			gap: 8px;
		}

		.social-links {
			justify-content: center;
		}
	}
</style>
