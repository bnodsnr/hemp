<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import { isLoggedIn, user } from '$lib/stores/auth';
	import { env } from '$env/dynamic/public';

	interface CheckoutItem {
		id: number;
		cartId?: number;
		cartItemId?: number;
		name: string;
		image: string;
		price: number;
		originalPrice?: number;
		size: string;
		color: string;
		colorHex: string;
		quantity: number;
	}

	interface ShippingAddress {
		fullName?: string;
		firstName: string;
		lastName: string;
		email: string;
		phone: string;
		address: string;
		city: string;
		state: string;
		postalCode: string;
		country: string;
	}

	interface UserProfile {
		first_name: string;
		last_name: string;
		email: string;
		phone_number: string;
		date_of_birth?: string;
		gender?: string;
		avatar?: string;
	}

	interface Address {
		id: number;
		address_type: 'billing' | 'shipping';
		address_line1: string;
		address_line2?: string;
		city: string;
		state: string;
		postal_code: string;
		country: string;
		is_default: boolean;
	}

	interface PaymentMethod {
		type: 'cod' | 'card' | 'paypal' | 'esewa' | 'khalti';
		cardNumber: string;
		expiryDate: string;
		cvv: string;
		nameOnCard: string;
	}

	// Load cart items from sessionStorage (passed from cart page)
	let checkoutItems: CheckoutItem[] = $state([]);

	// Load items on mount
	import { onMount } from 'svelte';

	let userProfile: UserProfile | null = $state(null);
	let billingAddress: Address | null = $state(null);
	let isLoadingProfile = $state(true);

	async function fetchUserProfile() {
		if (!$isLoggedIn) {
			isLoadingProfile = false;
			return;
		}

		try {
			// Get authentication token from localStorage
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;

			if (!token) {
				console.error('No authentication token found');
				isLoadingProfile = false;
				return;
			}

			const baseUrl = env.PUBLIC_BASE_URL || 'http://localhost:8000';
			const headers: Record<string, string> = {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			};

			const profileResponse = await fetch(`${baseUrl}/api/profile/`, {
				method: 'GET',
				headers
			});
			if (profileResponse.ok) {
				const data = await profileResponse.json();

				userProfile = data.profile || data;
				// Populate name, email, and phone from profile
				if (userProfile) {
					shippingAddress.firstName = userProfile.first_name || '';
					shippingAddress.lastName = userProfile.last_name || '';
					shippingAddress.email = userProfile.email || '';
					shippingAddress.phone = userProfile.phone_number || '';
					shippingAddress.fullName =
						`${userProfile.first_name || ''} ${userProfile.last_name || ''}`.trim();
				}
			} else {
				const errorText = await profileResponse.text();

				console.error('  Response:', errorText);
			}
			const addressResponse = await fetch(`${baseUrl}/api/addresses/billing/`, {
				method: 'GET',
				headers
			});
			if (addressResponse.ok) {
				const addressData = await addressResponse.json();
				console.log('[DEBUG] Address response data:', addressData);

				const addresses = addressData.addresses || addressData;

				// Get default billing address or first billing address
				billingAddress = addresses.find((addr: Address) => addr.is_default) || addresses[0] || null;

				// Populate shipping address with billing address data
				if (billingAddress) {
					shippingAddress.address = billingAddress.address_line1 || '';
					shippingAddress.city = billingAddress.city || '';
					shippingAddress.state = billingAddress.state || '';
					shippingAddress.postalCode = billingAddress.postal_code || '';
					shippingAddress.country = billingAddress.country || 'Nepal';
				} else {
					console.log('[DEBUG] No billing address found, using profile data only');
				}
			} else {
				const errorText = await addressResponse.text();

				console.error('  Response:', errorText);
			}
		} catch (error) {
			console.error('Error fetching profile or address:', error);
		} finally {
			isLoadingProfile = false;
		}
	}

	onMount(() => {
		// Load checkout items from sessionStorage
		if (typeof sessionStorage !== 'undefined') {
			const stored = sessionStorage.getItem('checkoutItems');
			if (stored) {
				try {
					checkoutItems = JSON.parse(stored);
					console.log('[DEBUG] Loaded checkout items:', checkoutItems);
				} catch (e) {
					console.error('Failed to parse checkout items:', e);
					// Redirect back to cart if no valid items
					window.location.href = '/cart';
				}
			} else {
				// No items selected, redirect to cart
				window.location.href = '/cart';
			}
		}

		// Fetch user profile and billing address
		fetchUserProfile();
	});

	// Form data
	let shippingAddress: ShippingAddress = $state({
		firstName: '',
		lastName: '',
		fullName: '',
		email: '',
		phone: '',
		address: '',
		city: '',
		state: '',
		postalCode: '',
		country: 'Nepal'
	});

	let paymentMethod: PaymentMethod = $state({
		type: 'cod',
		cardNumber: '',
		expiryDate: '',
		cvv: '',
		nameOnCard: ''
	});

	let billingAddressSame = $state(true);
	let saveInfo = $state(false);
	let subscribeNewsletter = $state(true);
	let promoCode = $state('');
	let promoDiscount = $state(0);
	let isPromoApplied = $state(false);

	// Calculations
	let subtotal = $derived(checkoutItems.reduce((sum, item) => sum + item.price * item.quantity, 0));
	let shipping = $derived(subtotal > 50 ? 0 : 8.99);
	let tax = $derived(subtotal * 0.08);
	let discount = $derived(isPromoApplied ? subtotal * (promoDiscount / 100) : 0);
	let total = $derived(subtotal + shipping + tax - discount);

	// Current step (1: Shipping, 2: Payment, 3: Review)
	let currentStep = $state(1);

	// Validation
	let errors: { [key: string]: string } = $state({});

	function validateStep(step: number): boolean {
		errors = {};

		if (step === 1) {
			// Validate shipping address
			if (!shippingAddress.firstName) errors.firstName = 'First name is required';

			if (!shippingAddress.email) errors.email = 'Email is required';
			if (!shippingAddress.phone) errors.phone = 'Phone number is required';
			if (!shippingAddress.address) errors.address = 'Address is required';
			if (!shippingAddress.city) errors.city = 'City is required';
			if (!shippingAddress.postalCode) errors.postalCode = 'Postal code is required';
		} else if (step === 2) {
			// Validate payment method
			if (paymentMethod.type === 'card') {
				if (!paymentMethod.cardNumber) errors.cardNumber = 'Card number is required';
				if (!paymentMethod.expiryDate) errors.expiryDate = 'Expiry date is required';
				if (!paymentMethod.cvv) errors.cvv = 'CVV is required';
				if (!paymentMethod.nameOnCard) errors.nameOnCard = 'Name on card is required';
			}
		}

		// Debug: show validation errors when present
		if (Object.keys(errors).length > 0) {
			console.log('[DEBUG] Validation failed for step', step, 'errors:', errors);
		} else {
			console.log('[DEBUG] Validation passed for step', step);
		}

		return Object.keys(errors).length === 0;
	}

	function nextStep() {
		console.log(
			'[DEBUG] nextStep called. currentStep=',
			currentStep,
			'isLoadingProfile=',
			isLoadingProfile
		);
		if (isLoadingProfile) {
			console.log('[DEBUG] Profile still loading - preventing navigation until data loaded');
			return;
		}

		const ok = validateStep(currentStep);
		if (ok) {
			console.log('[DEBUG] Advancing from step', currentStep, 'to', currentStep + 1);
			currentStep++;
		} else {
			console.log('[DEBUG] Not advancing - validation failed');
		}
	}

	function prevStep() {
		currentStep--;
	}

	function applyPromoCode() {
		const validCodes: { [key: string]: number } = {
			HEMP10: 10,
			SAVE15: 15,
			NEWCUSTOMER: 20
		};

		const code = promoCode.toUpperCase();
		if (validCodes[code]) {
			isPromoApplied = true;
			promoDiscount = validCodes[code];
		} else {
			alert('Invalid promo code');
		}
	}

	function formatCardNumber(value: string) {
		return value
			.replace(/\s/g, '')
			.replace(/(\d{4})/g, '$1 ')
			.trim();
	}

	function handleCardNumberInput(event: Event) {
		const target = event.target as HTMLInputElement;
		const value = target.value.replace(/\D/g, '');
		if (value.length <= 16) {
			paymentMethod.cardNumber = formatCardNumber(value);
		}
	}

	function handleExpiryInput(event: Event) {
		const target = event.target as HTMLInputElement;
		let value = target.value.replace(/\D/g, '');
		if (value.length >= 2) {
			value = value.substring(0, 2) + '/' + value.substring(2, 4);
		}
		paymentMethod.expiryDate = value;
	}

	function placeOrder() {
		if (validateStep(2)) {
			submitOrder();
		}
	}

	async function submitOrder() {
		// Prepare order payload
		const orderPayload = prepareOrderPayload();
		console.log('[DEBUG] Prepared order payload:', orderPayload);
		if (!orderPayload) {
			alert('Failed to prepare order - missing user data');
			return;
		}

		console.log('[DEBUG] Submitting order payload:', orderPayload);

		try {
			// Get authentication token
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;

			if (!token) {
				alert('Authentication error - please log in again');
				return;
			}

			const baseUrl = env.PUBLIC_BASE_URL || 'http://localhost:8000';
			const headers: Record<string, string> = {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			};

			// Submit order to backend
			const response = await fetch(`${baseUrl}/api/orders/confirm/`, {
				method: 'POST',
				headers,
				body: JSON.stringify(orderPayload)
			});

			console.log('[DEBUG] Order submission response status:', response.status);

			if (response.ok) {
				const data = await response.json();
				console.log('[DEBUG] Order created successfully:', data);

				// Store full order data + checkout context for confirmation page
				if (typeof sessionStorage !== 'undefined') {
					const confirmationData = {
						...data,
						shippingAddress: { ...shippingAddress },
						paymentMethodType: paymentMethod.type,
						subtotal,
						shipping,
						tax,
						discount,
						total,
						promoCode: isPromoApplied ? promoCode : null,
						promoDiscount: isPromoApplied ? promoDiscount : 0
					};
					sessionStorage.setItem('orderConfirmation', JSON.stringify(confirmationData));
					// Clear checkout items after successful order
					sessionStorage.removeItem('checkoutItems');
				}

				// Redirect to order confirmation page
				window.location.href = '/order-confirmation';
			} else {
				const errorData = await response.json();
				console.error('[DEBUG] Order submission failed:', response.status, errorData);
				alert(`Failed to place order: ${JSON.stringify(errorData)}`);
			}
		} catch (error) {
			console.error('[DEBUG] Error submitting order:', error);
			alert(`Error placing order: ${error instanceof Error ? error.message : 'Unknown error'}`);
		}
	}

	function prepareOrderPayload() {
		// Get user ID from auth store
		let userData: any;
		if (typeof window !== 'undefined') {
			const userStr = localStorage.getItem('user');
			if (userStr) {
				try {
					userData = JSON.parse(userStr);
				} catch (e) {
					console.error('Failed to parse user data:', e);
				}
			}
		}

		if (!userData || !userData.id) {
			console.error('User ID not available');
			return null;
		}

		// Build order items from checkout items
		const orderItems = checkoutItems.map((item) => ({
			cart: item.cartId || null,
			cart_item: item.cartItemId || null,
			product_id: item.id,
			name: item.name,
			quantity: item.quantity,
			price: item.price,
			image: item.image,
			size: item.size,
			color: item.color,
			subtotal: item.price * item.quantity
		}));

		console.log('[DEBUG] Order items with cart/cart_item:', orderItems);

		// Build shipping address
		const shippingAddressPayload = {
			first_name: shippingAddress.firstName,
			last_name: shippingAddress.lastName,
			email: shippingAddress.email,
			phone: shippingAddress.phone,
			address_line1: shippingAddress.address,
			city: shippingAddress.city,
			state: shippingAddress.state,
			postal_code: shippingAddress.postalCode,
			country: shippingAddress.country
		};

		// Complete order payload
		const orderPayload = {
			user_id: userData.id,
			cart_id: checkoutItems.length > 0 ? checkoutItems[0].cartId : null,
			items: orderItems,
			shipping_address: shippingAddressPayload,
			payment_method: paymentMethod.type,
			subtotal: parseFloat(subtotal.toFixed(2)),
			shipping: parseFloat(shipping.toFixed(2)),
			tax: parseFloat(tax.toFixed(2)),
			discount: parseFloat(discount.toFixed(2)),
			total: parseFloat(total.toFixed(2)),
			promo_code: isPromoApplied ? promoCode : null,
			promo_discount_percentage: isPromoApplied ? promoDiscount : 0
		};

		return orderPayload;
	}
</script>

<svelte:head>
	<title>Checkout - Himalayan Hemp Heaven</title>
</svelte:head>

<Topbar />

<main class="checkout-page">
	<div class="container">
		<!-- Breadcrumb -->
		<nav class="breadcrumb">
			<a href="/">Home</a>
			<span class="separator">></span>
			<a href="/cart">Cart</a>
			<span class="separator">></span>
			<span class="current">Checkout</span>
		</nav>

		<!-- Progress Steps -->
		<div class="progress-steps">
			<div class="step {currentStep >= 1 ? 'active' : ''} {currentStep > 1 ? 'completed' : ''}">
				<div class="step-number">1</div>
				<span class="step-label">Shipping</span>
			</div>
			<div class="step {currentStep >= 2 ? 'active' : ''} {currentStep > 2 ? 'completed' : ''}">
				<div class="step-number">2</div>
				<span class="step-label">Payment</span>
			</div>
			<div class="step {currentStep >= 3 ? 'active' : ''}">
				<div class="step-number">3</div>
				<span class="step-label">Review</span>
			</div>
		</div>

		<div class="checkout-layout">
			<!-- Main Content -->
			<div class="checkout-main">
				{#if currentStep === 1}
					<!-- Step 1: Shipping Information -->
					<div class="step-content">
						<div class="step-header">
							<h2>Shipping Information</h2>
							<p>Please provide your shipping details</p>
						</div>

						{#if isLoadingProfile}
							<div class="loading-profile">
								<div class="spinner"></div>
								<p>Loading your information...</p>
							</div>
						{:else if userProfile && billingAddress}
							<div class="profile-info">
								<div class="profile-badge">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke-width="1.5"
										stroke="currentColor"
										width="20"
										height="20"
									>
										<path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
										/>
									</svg>
									<span>Your billing address has been loaded</span>
								</div>
							</div>
						{/if}

						<form class="checkout-form">
							<!-- Contact Information -->
							<div class="form-section">
								<div class="section-header">
									<span class="section-icon">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
											stroke-width="1.5"
											stroke="currentColor"
											width="20"
											height="20"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
											/>
										</svg>
									</span>
									<h3>Contact Information</h3>
								</div>

								<div class="form-row cols-3">
									<div class="form-group floating">
										<input
											type="text"
											id="firstName"
											bind:value={shippingAddress.firstName}
											class={errors.firstName ? 'error' : ''}
											placeholder=" "
										/>
										<label for="firstName">First Name <span class="req">*</span></label>
										{#if errors.firstName}
											<span class="error-message">{errors.firstName}</span>
										{/if}
									</div>
									<div class="form-group floating">
										<input
											type="text"
											id="lastName"
											bind:value={shippingAddress.lastName}
											placeholder=" "
										/>
										<label for="lastName">Last Name</label>
									</div>
									<div class="form-group floating">
										<input
											type="tel"
											id="phone"
											bind:value={shippingAddress.phone}
											class={errors.phone ? 'error' : ''}
											placeholder=" "
										/>
										<label for="phone">Phone <span class="req">*</span></label>
										{#if errors.phone}
											<span class="error-message">{errors.phone}</span>
										{/if}
									</div>
								</div>

								<div class="form-row">
									<div class="form-group floating">
										<input
											type="email"
											id="email"
											bind:value={shippingAddress.email}
											class={errors.email ? 'error' : ''}
											placeholder=" "
										/>
										<label for="email">Email Address <span class="req">*</span></label>
										{#if errors.email}
											<span class="error-message">{errors.email}</span>
										{/if}
									</div>
								</div>
							</div>

							<!-- Shipping Address -->
							<div class="form-section">
								<div class="section-header">
									<span class="section-icon">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											fill="none"
											viewBox="0 0 24 24"
											stroke-width="1.5"
											stroke="currentColor"
											width="20"
											height="20"
										>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
											/>
											<path
												stroke-linecap="round"
												stroke-linejoin="round"
												d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
											/>
										</svg>
									</span>
									<h3>Shipping Address</h3>
								</div>

								<div class="form-row">
									<div class="form-group floating">
										<input
											type="text"
											id="address"
											bind:value={shippingAddress.address}
											class={errors.address ? 'error' : ''}
											placeholder=" "
										/>
										<label for="address">Street Address <span class="req">*</span></label>
										{#if errors.address}
											<span class="error-message">{errors.address}</span>
										{/if}
									</div>
								</div>

								<div class="form-row cols-3">
									<div class="form-group floating">
										<input
											type="text"
											id="city"
											bind:value={shippingAddress.city}
											class={errors.city ? 'error' : ''}
											placeholder=" "
										/>
										<label for="city">City <span class="req">*</span></label>
										{#if errors.city}
											<span class="error-message">{errors.city}</span>
										{/if}
									</div>
									<div class="form-group floating">
										<input
											type="text"
											id="state"
											bind:value={shippingAddress.state}
											placeholder=" "
										/>
										<label for="state">State / Province</label>
									</div>
									<div class="form-group floating">
										<input
											type="text"
											id="postalCode"
											bind:value={shippingAddress.postalCode}
											class={errors.postalCode ? 'error' : ''}
											placeholder=" "
										/>
										<label for="postalCode">Postal Code <span class="req">*</span></label>
										{#if errors.postalCode}
											<span class="error-message">{errors.postalCode}</span>
										{/if}
									</div>
								</div>

								<div class="form-row">
									<div class="form-group floating select-group">
										<select id="country" bind:value={shippingAddress.country}>
											<option value="Nepal">🇳🇵 Nepal</option>
											<option value="India">🇮🇳 India</option>
											<option value="Bangladesh">🇧🇩 Bangladesh</option>
											<option value="Bhutan">🇧🇹 Bhutan</option>
										</select>
										<label for="country">Country</label>
									</div>
								</div>
							</div>

							<!-- Preferences -->
							<div class="form-section preferences-section">
								<div class="checkbox-group">
									<label class="checkbox-label">
										<input type="checkbox" bind:checked={saveInfo} />
										<span class="checkmark"></span>
										Save this information for next time
									</label>
								</div>
								<div class="checkbox-group">
									<label class="checkbox-label">
										<input type="checkbox" bind:checked={subscribeNewsletter} />
										<span class="checkmark"></span>
										Subscribe to our newsletter for hemp product updates
									</label>
								</div>
							</div>
						</form>
					</div>
				{:else if currentStep === 2}
					<!-- Step 2: Payment Information -->
					<div class="step-content">
						<div class="step-header">
							<h2>Payment Information</h2>
							<p>Choose your preferred payment method</p>
						</div>

						<!-- Payment Method Selection -->
						<div class="payment-methods">
							<div class="payment-options">
								<label class="payment-option">
									<input type="radio" name="payment" value="cod" bind:group={paymentMethod.type} />
									<div class="payment-card">
										<div class="payment-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 48 28"
												width="48"
												height="28"
												><rect width="48" height="28" rx="5" fill="#059669" /><path
													d="M10 18h2a3 3 0 006 0h8a3 3 0 006 0h3v-5l-4-5h-5V7H10v11z"
													fill="none"
													stroke="#fff"
													stroke-width="1.5"
													stroke-linejoin="round"
												/><circle cx="15" cy="18" r="2" fill="#fff" /><circle
													cx="29"
													cy="18"
													r="2"
													fill="#fff"
												/><path
													d="M26 8h5l3.5 4.5H26V8z"
													fill="none"
													stroke="#fff"
													stroke-width="1.2"
												/><text
													x="14"
													y="14"
													font-size="4.5"
													fill="#fff"
													font-weight="600"
													font-family="sans-serif">COD</text
												></svg
											>
										</div>
										<span>Cash on Delivery</span>
									</div>
								</label>
								<label class="payment-option">
									<input
										type="radio"
										name="payment"
										value="esewa"
										bind:group={paymentMethod.type}
									/>
									<div class="payment-card">
										<div class="payment-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 48 28"
												width="48"
												height="28"
												><rect width="48" height="28" rx="5" fill="#60bb46" /><text
													x="24"
													y="18"
													text-anchor="middle"
													font-size="11"
													fill="#fff"
													font-weight="700"
													font-family="Arial, sans-serif">eSewa</text
												></svg
											>
										</div>
										<span>eSewa</span>
									</div>
								</label>
								<label class="payment-option">
									<input
										type="radio"
										name="payment"
										value="khalti"
										bind:group={paymentMethod.type}
									/>
									<div class="payment-card">
										<div class="payment-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 48 28"
												width="48"
												height="28"
												><rect width="48" height="28" rx="5" fill="#5C2D91" /><text
													x="24"
													y="18"
													text-anchor="middle"
													font-size="11"
													fill="#fff"
													font-weight="700"
													font-family="Arial, sans-serif">Khalti</text
												></svg
											>
										</div>
										<span>Khalti</span>
									</div>
								</label>
								<label class="payment-option">
									<input type="radio" name="payment" value="card" bind:group={paymentMethod.type} />
									<div class="payment-card">
										<div class="payment-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 48 28"
												width="48"
												height="28"
												><rect width="48" height="28" rx="5" fill="#1a1a2e" /><rect
													x="4"
													y="6"
													width="40"
													height="16"
													rx="3"
													fill="none"
													stroke="#e5e7eb"
													stroke-width="1.2"
												/><rect x="4" y="9" width="40" height="4" fill="#374151" /><rect
													x="8"
													y="17"
													width="12"
													height="2"
													rx="1"
													fill="#9ca3af"
												/><rect x="24" y="17" width="6" height="2" rx="1" fill="#9ca3af" /><rect
													x="34"
													y="17"
													width="6"
													height="2"
													rx="1"
													fill="#9ca3af"
												/><circle cx="38" cy="10" r="0" fill="none" /><text
													x="40"
													y="8"
													font-size="3.5"
													fill="#9ca3af"
													font-family="sans-serif">VISA</text
												></svg
											>
										</div>
										<span>Credit/Debit Card</span>
									</div>
								</label>
								<label class="payment-option">
									<input
										type="radio"
										name="payment"
										value="paypal"
										bind:group={paymentMethod.type}
									/>
									<div class="payment-card">
										<div class="payment-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 48 28"
												width="48"
												height="28"
												><rect width="48" height="28" rx="5" fill="#003087" /><text
													x="24"
													y="12"
													text-anchor="middle"
													font-size="8"
													fill="#fff"
													font-weight="700"
													font-family="Arial, sans-serif">Pay</text
												><text
													x="24"
													y="22"
													text-anchor="middle"
													font-size="8"
													fill="#009cde"
													font-weight="700"
													font-family="Arial, sans-serif">Pal</text
												></svg
											>
										</div>
										<span>PayPal</span>
									</div>
								</label>
							</div>
						</div>

						<!-- Payment Details (shown based on selected method) -->
						<div class="payment-detail-section">
							{#if paymentMethod.type === 'cod'}
								<div class="digital-payment-info cod-info">
									<div class="cod-icon-wrap">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 64 40"
											width="64"
											height="40"
											><rect width="64" height="40" rx="8" fill="#059669" /><path
												d="M14 26h3a4 4 0 008 0h10a4 4 0 008 0h4v-7l-5-6h-7V10H14v16z"
												fill="none"
												stroke="#fff"
												stroke-width="2"
												stroke-linejoin="round"
											/><circle cx="21" cy="26" r="2.5" fill="#fff" /><circle
												cx="39"
												cy="26"
												r="2.5"
												fill="#fff"
											/><path
												d="M35 13h6l4.5 5.5H35V13z"
												fill="none"
												stroke="#fff"
												stroke-width="1.5"
											/></svg
										>
									</div>
									<h4>Cash on Delivery</h4>
									<p>Pay with cash when your order is delivered to your doorstep.</p>
									<ul class="cod-features">
										<li>✅ No online payment required</li>
										<li>✅ Pay only when you receive the product</li>
										<li>✅ Inspect before you pay</li>
									</ul>
								</div>
							{:else if paymentMethod.type === 'card'}
								<!-- Card Payment Form -->
								<form class="payment-form">
									<div class="form-row">
										<div class="form-group floating">
											<input
												type="text"
												id="nameOnCard"
												bind:value={paymentMethod.nameOnCard}
												class={errors.nameOnCard ? 'error' : ''}
												placeholder=" "
											/>
											<label for="nameOnCard">Name on Card <span class="req">*</span></label>
											{#if errors.nameOnCard}
												<span class="error-message">{errors.nameOnCard}</span>
											{/if}
										</div>
									</div>

									<div class="form-row">
										<div class="form-group floating">
											<input
												type="text"
												id="cardNumber"
												value={paymentMethod.cardNumber}
												oninput={handleCardNumberInput}
												class={errors.cardNumber ? 'error' : ''}
												placeholder=" "
												maxlength="19"
											/>
											<label for="cardNumber">Card Number <span class="req">*</span></label>
											{#if errors.cardNumber}
												<span class="error-message">{errors.cardNumber}</span>
											{/if}
										</div>
									</div>

									<div class="form-row cols-3">
										<div class="form-group floating">
											<input
												type="text"
												id="expiryDate"
												value={paymentMethod.expiryDate}
												oninput={handleExpiryInput}
												class={errors.expiryDate ? 'error' : ''}
												placeholder=" "
												maxlength="5"
											/>
											<label for="expiryDate">Expiry (MM/YY) <span class="req">*</span></label>
											{#if errors.expiryDate}
												<span class="error-message">{errors.expiryDate}</span>
											{/if}
										</div>
										<div class="form-group floating">
											<input
												type="text"
												id="cvv"
												bind:value={paymentMethod.cvv}
												class={errors.cvv ? 'error' : ''}
												placeholder=" "
												maxlength="4"
											/>
											<label for="cvv">CVV <span class="req">*</span></label>
											{#if errors.cvv}
												<span class="error-message">{errors.cvv}</span>
											{/if}
										</div>
										<div class="form-group card-icons">
											<span class="card-brand">💳</span>
											<span class="card-brand">VISA</span>
											<span class="card-brand">MC</span>
										</div>
									</div>
								</form>
							{:else if paymentMethod.type === 'esewa'}
								<div class="digital-payment-info">
									<div class="payment-logo">
										<img src="/esewa_logo.svg" alt="eSewa" class="payment-logo-img" />
									</div>
									<p>You will be redirected to eSewa to complete your payment securely.</p>
								</div>
							{:else if paymentMethod.type === 'khalti'}
								<div class="digital-payment-info">
									<div class="payment-logo">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 120 44"
											class="payment-logo-img"
											><rect width="120" height="44" rx="8" fill="#5C2D91" /><text
												x="60"
												y="28"
												text-anchor="middle"
												font-size="22"
												fill="#fff"
												font-weight="700"
												font-family="Arial, sans-serif">Khalti</text
											></svg
										>
									</div>
									<p>You will be redirected to Khalti to complete your payment securely.</p>
								</div>
							{:else if paymentMethod.type === 'paypal'}
								<div class="digital-payment-info">
									<div class="payment-logo">
										<svg
											xmlns="http://www.w3.org/2000/svg"
											viewBox="0 0 120 44"
											class="payment-logo-img"
											><rect width="120" height="44" rx="8" fill="#003087" /><text
												x="60"
												y="20"
												text-anchor="middle"
												font-size="16"
												fill="#fff"
												font-weight="700"
												font-family="Arial, sans-serif">Pay</text
											><text
												x="60"
												y="36"
												text-anchor="middle"
												font-size="16"
												fill="#009cde"
												font-weight="700"
												font-family="Arial, sans-serif">Pal</text
											></svg
										>
									</div>
									<p>You will be redirected to PayPal to complete your payment securely.</p>
								</div>
							{/if}
						</div>

						<!-- Billing Address -->
						<div class="billing-section">
							<div class="checkbox-group">
								<label class="checkbox-label">
									<input type="checkbox" bind:checked={billingAddressSame} />
									<span class="checkmark"></span>
									Billing address same as shipping address
								</label>
							</div>
						</div>
					</div>
				{:else if currentStep === 3}
					<!-- Step 3: Review Order -->
					<div class="step-content">
						<div class="step-header">
							<h2>Review Your Order</h2>
							<p>Please review your order before placing it</p>
						</div>

						<!-- Order Review -->
						<div class="order-review">
							<div class="review-section">
								<h3>Shipping Address</h3>
								<div class="address-display">
									<p><strong>{shippingAddress.firstName} {shippingAddress.lastName}</strong></p>
									<p>{shippingAddress.address}</p>
									<p>
										{shippingAddress.city}, {shippingAddress.state}
										{shippingAddress.postalCode}
									</p>
									<p>{shippingAddress.country}</p>
									<p>Email: {shippingAddress.email}</p>
									<p>Phone: {shippingAddress.phone}</p>
								</div>
							</div>

							<div class="review-section">
								<h3>Payment Method</h3>
								<div class="payment-display">
									{#if paymentMethod.type === 'cod'}
										<p>🚚 Cash on Delivery</p>
									{:else if paymentMethod.type === 'card'}
										<p>Credit/Debit Card ending in {paymentMethod.cardNumber.slice(-4)}</p>
									{:else if paymentMethod.type === 'esewa'}
										<p>eSewa Digital Wallet</p>
									{:else if paymentMethod.type === 'khalti'}
										<p>Khalti Digital Wallet</p>
									{:else if paymentMethod.type === 'paypal'}
										<p>PayPal</p>
									{/if}
								</div>
							</div>
						</div>
					</div>
				{/if}

				<!-- Navigation Buttons -->
				<div class="checkout-navigation">
					{#if currentStep > 1}
						<button class="btn-secondary" onclick={prevStep}> ← Back </button>
					{/if}

					<div class="nav-spacer"></div>

					{#if currentStep < 3}
						<button
							class="btn-primary"
							onclick={nextStep}
							disabled={isLoadingProfile}
							title={isLoadingProfile ? 'Loading profile...' : ''}
						>
							Continue to {currentStep === 1 ? 'Payment' : 'Review'}
						</button>
					{:else}
						<button class="btn-primary checkout-btn" onclick={placeOrder}>
							Confirm Order - ${total.toFixed(2)}
						</button>
					{/if}
				</div>
			</div>

			<!-- Order Summary Sidebar -->
			<div class="order-summary">
				<div class="summary-card">
					<h3>Order Summary</h3>

					<!-- Order Items -->
					<div class="order-items">
						{#each checkoutItems as item}
							<div class="order-item">
								<div class="item-image">
									<img src={item.image} alt={item.name} />
									<span class="item-quantity">{item.quantity}</span>
								</div>
								<div class="item-details">
									<h4>{item.name}</h4>
									<p>Size: {item.size}, Color: {item.color}</p>
									<span class="item-price">${(item.price * item.quantity).toFixed(2)}</span>
								</div>
							</div>
						{/each}
					</div>

					<!-- Promo Code -->
					<div class="promo-section">
						<div class="promo-input">
							<input
								type="text"
								placeholder="Discount code"
								bind:value={promoCode}
								disabled={isPromoApplied}
							/>
							<button
								class="apply-btn"
								onclick={applyPromoCode}
								disabled={isPromoApplied || !promoCode.trim()}
							>
								Apply
							</button>
						</div>
						{#if isPromoApplied}
							<div class="promo-applied">
								✓ Discount applied: {promoDiscount}% off
							</div>
						{/if}
					</div>

					<!-- Price Breakdown -->
					<div class="price-breakdown">
						<div class="price-row">
							<span>Subtotal</span>
							<span>${subtotal.toFixed(2)}</span>
						</div>
						<div class="price-row">
							<span>Shipping</span>
							<span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
						</div>
						<div class="price-row">
							<span>Tax</span>
							<span>${tax.toFixed(2)}</span>
						</div>
						{#if discount > 0}
							<div class="price-row discount">
								<span>Discount</span>
								<span>-${discount.toFixed(2)}</span>
							</div>
						{/if}
						<div class="price-divider"></div>
						<div class="price-row total">
							<span>Total</span>
							<span>${total.toFixed(2)}</span>
						</div>
					</div>

					<!-- Security Features -->
					<div class="security-features">
						<div class="security-item">
							<span class="security-icon">🔒</span>
							<span>256-bit SSL encryption</span>
						</div>
						<div class="security-item">
							<span class="security-icon">🛡️</span>
							<span>Secure payment processing</span>
						</div>
						<div class="security-item">
							<span class="security-icon">📦</span>
							<span>Free returns within 30 days</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</main>

<Footer />

<style>
	.checkout-page {
		background: #fafafa;
		min-height: 100vh;
		padding: 80px 0 40px;
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 24px;
	}

	.breadcrumb {
		margin-bottom: 30px;
		font-size: 14px;
		color: #666;
	}

	.breadcrumb a {
		color: #059669;
		text-decoration: none;
	}

	.breadcrumb a:hover {
		text-decoration: underline;
	}

	.separator {
		margin: 0 8px;
		color: #ccc;
	}

	.current {
		color: #333;
		font-weight: 500;
	}

	/* Progress Steps */
	.progress-steps {
		display: flex;
		justify-content: center;
		margin-bottom: 40px;
		position: relative;
	}

	.progress-steps::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 20%;
		right: 20%;
		height: 2px;
		background: #e5e7eb;
		z-index: 1;
	}

	.step {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		z-index: 2;
		background: #fafafa;
		padding: 0 20px;
	}

	.step-number {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		background: #e5e7eb;
		color: #9ca3af;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		margin-bottom: 8px;
		transition: all 0.3s ease;
	}

	.step.active .step-number {
		background: #059669;
		color: white;
	}

	.step.completed .step-number {
		background: #059669;
		color: white;
	}

	.step.completed .step-number::after {
		content: '✓';
	}

	.step-label {
		font-size: 14px;
		font-weight: 500;
		color: #6b7280;
	}

	.step.active .step-label {
		color: #059669;
	}

	/* Layout */
	.checkout-layout {
		display: grid;
		grid-template-columns: 1fr 400px;
		gap: 40px;
	}

	/* Loading Profile */
	.loading-profile {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 40px;
		background: #f9fafb;
		border-radius: 8px;
		margin-bottom: 24px;
	}

	.spinner {
		width: 40px;
		height: 40px;
		border: 3px solid #e5e7eb;
		border-top-color: #059669;
		border-radius: 50%;
		animation: spin 0.8s linear infinite;
		margin-bottom: 16px;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.loading-profile p {
		color: #6b7280;
		font-size: 14px;
	}

	/* Profile Info Badge */
	.profile-info {
		margin-bottom: 24px;
	}

	.profile-badge {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 16px;
		background: #f0fdf4;
		border: 1px solid #bbf7d0;
		border-radius: 8px;
		color: #059669;
		font-size: 14px;
		font-weight: 500;
	}

	.profile-badge svg {
		flex-shrink: 0;
	}

	/* Main Content */
	.checkout-main {
		background: white;
		border-radius: 12px;
		padding: 32px;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
	}

	.step-content {
		margin-bottom: 32px;
	}

	.step-header {
		margin-bottom: 32px;
		text-align: center;
	}

	.step-header h2 {
		font-size: 28px;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 8px;
	}

	.step-header p {
		color: #6b7280;
		font-size: 16px;
	}

	/* Forms */
	.checkout-form,
	.payment-form {
		max-width: 720px;
		margin: 0 auto;
	}

	.form-section {
		margin-bottom: 28px;
		padding: 24px;
		background: #f9fdfb;
		border: 1px solid #e8f5e9;
		border-radius: 12px;
	}

	.form-section.preferences-section {
		background: transparent;
		border: none;
		padding: 0;
	}

	.section-header {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 20px;
		padding-bottom: 14px;
		border-bottom: 1px solid #e0ece3;
	}

	.section-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		background: #059669;
		color: white;
		border-radius: 8px;
		flex-shrink: 0;
	}

	.section-header h3 {
		font-size: 17px;
		font-weight: 600;
		color: #09240f;
		margin: 0;
	}

	.form-section h3 {
		font-size: 17px;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 16px;
	}

	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}

	.form-row.cols-3 {
		grid-template-columns: 1fr 1fr 1fr;
	}

	/* Floating label form group */
	.form-group {
		margin-bottom: 18px;
	}

	.form-group.floating {
		position: relative;
	}

	.form-group.floating input,
	.form-group.floating select {
		width: 100%;
		padding: 18px 16px 8px;
		border: 1.5px solid #d4ddd7;
		border-radius: 10px;
		font-size: 14px;
		background: #fff;
		color: #1a1a1a;
		transition:
			border-color 0.25s,
			box-shadow 0.25s,
			background 0.25s;
		appearance: none;
		-webkit-appearance: none;
	}

	.form-group.floating select {
		padding-right: 40px;
		cursor: pointer;
	}

	.form-group.select-group::after {
		content: '';
		position: absolute;
		right: 16px;
		top: 50%;
		transform: translateY(-50%);
		width: 0;
		height: 0;
		border-left: 5px solid transparent;
		border-right: 5px solid transparent;
		border-top: 6px solid #6b7280;
		pointer-events: none;
	}

	.form-group.floating label {
		position: absolute;
		top: 50%;
		left: 16px;
		transform: translateY(-50%);
		font-size: 14px;
		color: #8e9e93;
		pointer-events: none;
		transition: all 0.2s ease;
		background: transparent;
		padding: 0 2px;
		line-height: 1;
	}

	.form-group.floating input:focus + label,
	.form-group.floating input:not(:placeholder-shown) + label,
	.form-group.floating select:focus + label,
	.form-group.floating select:valid + label {
		top: 8px;
		transform: translateY(0);
		font-size: 11px;
		color: #059669;
		font-weight: 500;
	}

	.form-group.floating input:focus,
	.form-group.floating select:focus {
		outline: none;
		border-color: #059669;
		box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
		background: #fafffe;
	}

	.form-group.floating input:hover:not(:focus),
	.form-group.floating select:hover:not(:focus) {
		border-color: #a3c4ae;
	}

	.form-group.floating input.error {
		border-color: #ef4444;
		box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.08);
	}

	.form-group.floating input.error + label {
		color: #ef4444;
	}

	.req {
		color: #ef4444;
		font-weight: 600;
	}

	/* Legacy non-floating styles (fallback) */
	.form-group label {
		display: block;
		font-size: 14px;
		font-weight: 500;
		color: #374151;
		margin-bottom: 6px;
	}

	.form-group input,
	.form-group select {
		width: 100%;
		padding: 12px 16px;
		border: 1.5px solid #d4ddd7;
		border-radius: 10px;
		font-size: 14px;
		transition:
			border-color 0.25s,
			box-shadow 0.25s;
		background: #fff;
	}

	.form-group input:focus,
	.form-group select:focus {
		outline: none;
		border-color: #059669;
		box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
	}

	.form-group input.error {
		border-color: #ef4444;
		box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.08);
	}

	.error-message {
		display: block;
		color: #ef4444;
		font-size: 12px;
		margin-top: 5px;
		font-weight: 500;
	}

	/* Card brand icons in 3rd column */
	.card-icons {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		padding-top: 10px;
	}

	.card-brand {
		font-size: 13px;
		font-weight: 700;
		color: #6b7280;
		background: #f3f4f6;
		padding: 4px 8px;
		border-radius: 4px;
		letter-spacing: 0.5px;
	}

	/* Checkboxes */
	.checkbox-group {
		margin-bottom: 14px;
	}

	.checkbox-label {
		display: flex;
		align-items: center;
		gap: 12px;
		cursor: pointer;
		font-size: 14px;
		color: #4b5563;
		transition: color 0.2s;
	}

	.checkbox-label:hover {
		color: #1f2937;
	}

	.checkbox-label input[type='checkbox'] {
		display: none;
	}

	.checkmark {
		width: 20px;
		height: 20px;
		border: 2px solid #c5d1c9;
		border-radius: 5px;
		position: relative;
		transition: all 0.25s;
		flex-shrink: 0;
	}

	.checkbox-label:hover .checkmark {
		border-color: #059669;
	}

	.checkbox-label input[type='checkbox']:checked + .checkmark {
		background: #059669;
		border-color: #059669;
	}

	.checkbox-label input[type='checkbox']:checked + .checkmark::after {
		content: '✓';
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		color: white;
		font-size: 12px;
		font-weight: bold;
	}

	/* Payment Methods */
	.payment-methods {
		margin-bottom: 24px;
	}

	.payment-options {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
		gap: 12px;
		margin-bottom: 8px;
	}

	.payment-option {
		cursor: pointer;
	}

	.payment-option input[type='radio'] {
		display: none;
	}

	.payment-card {
		border: 2px solid #e5e7eb;
		border-radius: 10px;
		padding: 14px 10px;
		text-align: center;
		transition: all 0.25s;
	}

	.payment-card:hover {
		border-color: #a3c4ae;
		background: #fafffe;
	}

	.payment-option input[type='radio']:checked + .payment-card {
		border-color: #059669;
		background: #f0fdf4;
		box-shadow: 0 0 0 3px rgba(5, 150, 105, 0.1);
	}

	.payment-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 6px;
		min-height: 28px;
	}

	.payment-icon svg {
		border-radius: 5px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.payment-card span {
		font-size: 13px;
		font-weight: 500;
		color: #374151;
		display: block;
	}

	/* Payment detail section */
	.payment-detail-section {
		min-height: 60px;
	}

	/* Digital Payment Info */
	.digital-payment-info {
		text-align: center;
		padding: 28px;
		background: #f9fafb;
		border: 1px solid #e8f0eb;
		border-radius: 12px;
		margin-bottom: 24px;
	}

	.digital-payment-info p {
		color: #4b5563;
		font-size: 14px;
		line-height: 1.6;
	}

	/* COD specific styles */
	.cod-info {
		background: #f0fdf4;
		border-color: #bbf7d0;
	}

	.cod-icon-wrap {
		margin-bottom: 8px;
	}

	.cod-info h4 {
		font-size: 17px;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 6px;
	}

	.cod-features {
		list-style: none;
		padding: 0;
		margin: 14px auto 0;
		max-width: 280px;
		text-align: left;
	}

	.cod-features li {
		font-size: 14px;
		color: #166534;
		padding: 4px 0;
	}

	.payment-logo {
		margin-bottom: 16px;
		display: flex;
		justify-content: center;
	}

	.payment-logo-img {
		height: 44px;
		width: auto;
		border-radius: 8px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
	}

	/* Order Review */
	.order-review {
		max-width: 600px;
		margin: 0 auto;
	}

	.review-section {
		margin-bottom: 24px;
		padding: 20px;
		border: 1px solid #e5e7eb;
		border-radius: 8px;
	}

	.review-section h3 {
		font-size: 16px;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 12px;
	}

	.address-display p {
		margin-bottom: 4px;
		color: #4b5563;
		font-size: 14px;
	}

	.payment-display p {
		color: #4b5563;
		font-size: 14px;
	}

	/* Navigation */
	.checkout-navigation {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-top: 32px;
		padding-top: 24px;
		border-top: 1px solid #e5e7eb;
	}

	.nav-spacer {
		flex: 1;
	}

	.btn-primary,
	.btn-secondary {
		padding: 12px 24px;
		border-radius: 8px;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s;
		border: none;
		font-size: 14px;
	}

	.btn-primary {
		background: #059669;
		color: white;
	}

	.btn-primary:hover {
		background: #047857;
	}

	.btn-secondary {
		background: #f3f4f6;
		color: #4b5563;
		border: 1px solid #d1d5db;
	}

	.btn-secondary:hover {
		background: #e5e7eb;
	}

	.checkout-btn {
		font-size: 16px;
		padding: 16px 32px;
	}

	/* Order Summary Sidebar */
	.order-summary {
		position: sticky;
		top: 100px;
		height: fit-content;
	}

	.summary-card {
		background: white;
		border-radius: 12px;
		padding: 24px;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
	}

	.summary-card h3 {
		font-size: 20px;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 20px;
	}

	/* Order Items */
	.order-items {
		margin-bottom: 24px;
	}

	.order-item {
		display: flex;
		gap: 12px;
		margin-bottom: 16px;
		padding-bottom: 16px;
		border-bottom: 1px solid #f3f4f6;
	}

	.order-item:last-child {
		border-bottom: none;
		margin-bottom: 0;
		padding-bottom: 0;
	}

	.item-image {
		position: relative;
		width: 60px;
		height: 60px;
		border-radius: 8px;
		overflow: hidden;
		flex-shrink: 0;
	}

	.item-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.item-quantity {
		position: absolute;
		top: -6px;
		right: -6px;
		background: #059669;
		color: white;
		border-radius: 50%;
		width: 20px;
		height: 20px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 10px;
		font-weight: 600;
	}

	.item-details {
		flex: 1;
	}

	.item-details h4 {
		font-size: 14px;
		font-weight: 600;
		color: #09240f;
		margin-bottom: 4px;
		line-height: 1.3;
	}

	.item-details p {
		font-size: 12px;
		color: #6b7280;
		margin-bottom: 4px;
	}

	.item-price {
		font-size: 14px;
		font-weight: 600;
		color: #059669;
	}

	/* Promo Section */
	.promo-section {
		margin-bottom: 24px;
	}

	.promo-input {
		display: flex;
		gap: 8px;
		margin-bottom: 8px;
	}

	.promo-input input {
		flex: 1;
		padding: 10px 12px;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		font-size: 14px;
	}

	.apply-btn {
		background: #059669;
		color: white;
		border: none;
		padding: 10px 16px;
		border-radius: 6px;
		font-weight: 600;
		cursor: pointer;
		transition: background 0.2s;
		font-size: 14px;
	}

	.apply-btn:hover:not(:disabled) {
		background: #047857;
	}

	.apply-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.promo-applied {
		color: #059669;
		font-size: 12px;
		font-weight: 500;
	}

	/* Price Breakdown */
	.price-breakdown {
		margin-bottom: 24px;
	}

	.price-row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 8px;
		font-size: 14px;
		color: #4b5563;
	}

	.price-row.discount {
		color: #059669;
	}

	.price-row.total {
		font-size: 18px;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 0;
	}

	.price-divider {
		height: 1px;
		background: #e5e7eb;
		margin: 16px 0;
	}

	/* Security Features */
	.security-features {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.security-item {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 12px;
		color: #6b7280;
	}

	.security-icon {
		font-size: 14px;
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.checkout-layout {
			grid-template-columns: 1fr 350px;
			gap: 30px;
		}

		.payment-options {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 768px) {
		.checkout-page {
			padding: 60px 0 20px;
		}

		.container {
			padding: 0 16px;
		}

		.checkout-layout {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.checkout-main {
			padding: 20px;
		}

		.order-summary {
			position: static;
			order: -1;
		}

		.form-row {
			grid-template-columns: 1fr;
		}

		.form-row.cols-3 {
			grid-template-columns: 1fr;
		}

		.form-section {
			padding: 16px;
		}

		.progress-steps {
			margin-bottom: 20px;
		}

		.step {
			padding: 0 10px;
		}

		.step-number {
			width: 32px;
			height: 32px;
			font-size: 14px;
		}

		.step-label {
			font-size: 12px;
		}

		.checkout-navigation {
			flex-direction: column;
			gap: 12px;
		}

		.nav-spacer {
			display: none;
		}

		.btn-primary,
		.btn-secondary {
			width: 100%;
		}
	}

	@media (min-width: 769px) and (max-width: 1024px) {
		.form-row.cols-3 {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (max-width: 480px) {
		.checkout-main,
		.summary-card {
			padding: 16px;
		}

		.form-section {
			padding: 12px;
			border-radius: 8px;
		}

		.section-icon {
			width: 30px;
			height: 30px;
		}

		.step-header h2 {
			font-size: 22px;
		}

		.payment-options {
			grid-template-columns: 1fr;
		}

		.item-details h4 {
			font-size: 13px;
		}
	}
</style>
