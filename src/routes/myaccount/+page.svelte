<script lang="ts">
	import { onMount } from 'svelte';
	import { fade, slide } from 'svelte/transition';
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import { isLoggedIn, user } from '$lib/stores/auth';
	import { PUBLIC_BASE_URL } from '$env/static/public';

	interface Address {
		id: number;
		address_type: 'shipping' | 'billing';
		full_name: string;
		phone: string;
		email: string;
		address_line1: string;
		address_line2: string;
		city: string;
		state: string;
		postal_code: string;
		country: string;
		is_default: boolean;
	}

	interface Profile {
		id: number;
		user_email: string;
		user_name: string;
		date_of_birth: string;
		gender: string;
		avatar: string;
	}

	let userProfile: Profile | null = $state(null);
	let addresses: Address[] = $state([]);
	let shippingAddresses: Address[] = $state([]);
	let billingAddresses: Address[] = $state([]);
	let isLoading = $state(true);
	let activeTab = $state('account');
	let isEditing = $state(false);

	const orderHistory = [
		{
			id: 'ORD-001',
			date: '2025-10-30',
			status: 'Delivered',
			total: 129.99,
			items: [
				{ name: 'CBD Oil Tincture', quantity: 2, price: 49.99 },
				{ name: 'Hemp Body Lotion', quantity: 1, price: 30.01 }
			]
		},
		{
			id: 'ORD-002',
			date: '2025-10-15',
			status: 'Processing',
			total: 89.99,
			items: [{ name: 'Hemp Protein Powder', quantity: 1, price: 89.99 }]
		}
	];

	onMount(async () => {
		if ($isLoggedIn) {
			await Promise.all([fetchProfile(), fetchAddresses()]);
		}
		isLoading = false;
	});

	async function fetchProfile() {
		try {
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;
			if (!token) return;

			const url = `${PUBLIC_BASE_URL || ''}/api/profile/`;
			const headers: Record<string, string> = { 'Content-Type': 'application/json' };
			headers['Authorization'] = `Bearer ${token}`;

			const res = await fetch(url, { method: 'GET', headers });
			if (res.ok) {
				const data = await res.json();
				if (data.success && data.profile) {
					userProfile = data.profile;
				}
			}
		} catch (error) {
			console.error('Failed to fetch profile:', error);
		}
	}

	async function fetchAddresses() {
		try {
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;
			if (!token) return;

			const url = `${PUBLIC_BASE_URL || ''}/api/addresses/`;
			const headers: Record<string, string> = { 'Content-Type': 'application/json' };
			headers['Authorization'] = `Bearer ${token}`;

			const res = await fetch(url, { method: 'GET', headers });
			if (res.ok) {
				const data = await res.json();
				if (data.success && data.addresses) {
					addresses = data.addresses;
					shippingAddresses = addresses.filter((addr) => addr.address_type === 'shipping');
					billingAddresses = addresses.filter((addr) => addr.address_type === 'billing');
				}
			}
		} catch (error) {
			console.error('Failed to fetch addresses:', error);
		}
	}

	function formatAddress(addr: Address): string {
		return `${addr.address_line1}${addr.address_line2 ? ', ' + addr.address_line2 : ''}, ${addr.city}, ${addr.state} ${addr.postal_code}, ${addr.country}`;
	}

	// Address form state
	let showShippingForm = $state(false);
	let showBillingForm = $state(false);
	let editingAddressId: number | null = $state(null);
	let isSavingAddress = $state(false);
	let addressFormErrors: Record<string, string> = $state({});

	function getEmptyAddressForm(type: 'shipping' | 'billing') {
		return {
			address_type: type,
			full_name: '',
			phone: '',
			email: '',
			address_line1: '',
			address_line2: '',
			city: '',
			state: '',
			postal_code: '',
			country: 'Nepal',
			is_default: false
		};
	}

	let shippingForm = $state(getEmptyAddressForm('shipping'));
	let billingForm = $state(getEmptyAddressForm('billing'));

	function openShippingForm(address?: Address) {
		if (address) {
			editingAddressId = address.id;
			shippingForm = { ...address };
		} else {
			editingAddressId = null;
			shippingForm = getEmptyAddressForm('shipping');
		}
		addressFormErrors = {};
		showShippingForm = true;
	}

	function openBillingForm(address?: Address) {
		if (address) {
			editingAddressId = address.id;
			billingForm = { ...address };
		} else {
			editingAddressId = null;
			billingForm = getEmptyAddressForm('billing');
		}
		addressFormErrors = {};
		showBillingForm = true;
	}

	function cancelShippingForm() {
		showShippingForm = false;
		editingAddressId = null;
		shippingForm = getEmptyAddressForm('shipping');
		addressFormErrors = {};
	}

	function cancelBillingForm() {
		showBillingForm = false;
		editingAddressId = null;
		billingForm = getEmptyAddressForm('billing');
		addressFormErrors = {};
	}

	function validateAddressForm(form: typeof shippingForm): boolean {
		addressFormErrors = {};
		if (!form.full_name.trim()) addressFormErrors.full_name = 'Full name is required';
		if (!form.phone.trim()) addressFormErrors.phone = 'Phone number is required';
		if (!form.address_line1.trim()) addressFormErrors.address_line1 = 'Address is required';
		if (!form.city.trim()) addressFormErrors.city = 'City is required';
		if (!form.postal_code.trim()) addressFormErrors.postal_code = 'Postal code is required';
		return Object.keys(addressFormErrors).length === 0;
	}

	async function saveAddress(form: typeof shippingForm) {
		if (!validateAddressForm(form)) return;

		isSavingAddress = true;
		try {
			const token =
				typeof localStorage !== 'undefined'
					? localStorage.getItem('access') || localStorage.getItem('token')
					: null;
			if (!token) return;

			const baseUrl = PUBLIC_BASE_URL || '';
			const headers: Record<string, string> = {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`
			};

			const isEdit = editingAddressId !== null;
			const url = isEdit
				? `${baseUrl}/api/addresses/${editingAddressId}/`
				: `${baseUrl}/api/addresses/`;
			const method = isEdit ? 'PUT' : 'POST';

			const res = await fetch(url, {
				method,
				headers,
				body: JSON.stringify(form)
			});

			if (res.ok) {
				await fetchAddresses();
				if (form.address_type === 'shipping') {
					cancelShippingForm();
				} else {
					cancelBillingForm();
				}
			} else {
				const data = await res.json();
				alert(`Failed to save address: ${JSON.stringify(data)}`);
			}
		} catch (error) {
			console.error('Error saving address:', error);
			alert('Failed to save address. Please try again.');
		} finally {
			isSavingAddress = false;
		}
	}
</script>

<Topbar />
<main class="my-account-page">
	<div class="container">
		<h1 class="page-title">My Account</h1>

		<!-- Navigation Tabs -->
		<div class="tabs">
			<button
				class="tab-button {activeTab === 'account' ? 'active' : ''}"
				onclick={() => (activeTab = 'account')}>Account Details</button
			>
			<button
				class="tab-button {activeTab === 'orders' ? 'active' : ''}"
				onclick={() => (activeTab = 'orders')}>Orders</button
			>
			<button
				class="tab-button {activeTab === 'addresses' ? 'active' : ''}"
				onclick={() => (activeTab = 'addresses')}>Addresses</button
			>
			<button
				class="tab-button {activeTab === 'settings' ? 'active' : ''}"
				onclick={() => (activeTab = 'settings')}>Settings</button
			>
		</div>

		<!-- Account Details Tab -->
		{#if activeTab === 'account'}
			<div class="card" transition:fade>
				<div class="card-header">
					<h2>Account Details</h2>
					<button class="button primary" onclick={() => (isEditing = !isEditing)}>
						{isEditing ? 'Save Changes' : 'Edit Profile'}
					</button>
				</div>

				{#if isLoading}
					<p>Loading profile...</p>
				{:else if userProfile}
					<div class="form-grid">
						{#if isEditing}
							<div class="form-group">
								<div class="form-field">
									<label for="name">Full Name</label>
									<input type="text" id="name" bind:value={userProfile.user_name} />
								</div>
								<div class="form-field">
									<label for="email">Email</label>
									<input type="email" id="email" value={userProfile.user_email} disabled />
								</div>
								<div class="form-field">
									<label for="dob">Date of Birth</label>
									<input type="date" id="dob" bind:value={userProfile.date_of_birth} />
								</div>
								<div class="form-field">
									<label for="gender">Gender</label>
									<select id="gender" bind:value={userProfile.gender}>
										<option value="">Select...</option>
										<option value="male">Male</option>
										<option value="female">Female</option>
										<option value="other">Other</option>
										<option value="prefer_not_to_say">Prefer not to say</option>
									</select>
								</div>
							</div>
						{:else}
							<div class="info-group">
								<div class="info-field">
									<span class="label">Full Name</span>
									<span class="value">{userProfile.user_name || 'Not set'}</span>
								</div>
								<div class="info-field">
									<span class="label">Email</span>
									<span class="value">{userProfile.user_email}</span>
								</div>
								<div class="info-field">
									<span class="label">Date of Birth</span>
									<span class="value">{userProfile.date_of_birth || 'Not set'}</span>
								</div>
								<div class="info-field">
									<span class="label">Gender</span>
									<span class="value">{userProfile.gender || 'Not set'}</span>
								</div>
							</div>
						{/if}
					</div>
				{:else}
					<p>Unable to load profile. Please try again later.</p>
				{/if}
			</div>
		{/if}

		<!-- Orders Tab -->
		{#if activeTab === 'orders'}
			<div class="card" transition:fade>
				<h2>Order History</h2>
				<div class="orders-list">
					{#each orderHistory as order}
						<div class="order-card">
							<div class="order-header">
								<div>
									<h3>Order #{order.id}</h3>
									<p class="date">Placed on {order.date}</p>
								</div>
								<span class="status {order.status.toLowerCase()}">
									{order.status}
								</span>
							</div>
							<div class="order-items">
								{#each order.items as item}
									<div class="order-item">
										<span>{item.quantity}x {item.name}</span>
										<span>${item.price.toFixed(2)}</span>
									</div>
								{/each}
							</div>
							<div class="order-total">
								<span>Total</span>
								<span>${order.total.toFixed(2)}</span>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Addresses Tab -->
		{#if activeTab === 'addresses'}
			<div class="card" transition:fade>
				<h2>My Addresses</h2>

				{#if isLoading}
					<p>Loading addresses...</p>
				{:else}
					<div class="address-grid">
						<!-- Shipping Addresses -->
						<div class="address-section">
							<h3>Shipping Addresses</h3>
							{#if shippingAddresses.length > 0}
								{#each shippingAddresses as address}
									<div class="address-card">
										<div class="address-header">
											<h4>{address.full_name}</h4>
											{#if address.is_default}
												<span class="default-badge">Default</span>
											{/if}
											<button class="button text" onclick={() => openShippingForm(address)}
												>Edit</button
											>
										</div>
										<p class="address-text">
											{formatAddress(address)}
										</p>
										<p class="contact-info">
											Phone: {address.phone}
											{#if address.email}
												<br />Email: {address.email}
											{/if}
										</p>
									</div>
								{/each}
							{:else}
								<p class="no-data">No shipping address saved yet.</p>
							{/if}

							{#if showShippingForm}
								<div class="address-form-card" transition:slide>
									<div class="address-form-header">
										<span class="form-icon">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24"
												stroke-width="1.5"
												stroke="currentColor"
												width="18"
												height="18"
												><path
													stroke-linecap="round"
													stroke-linejoin="round"
													d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
												/></svg
											>
										</span>
										<h4>{editingAddressId ? 'Edit' : 'New'} Shipping Address</h4>
									</div>

									<div class="addr-form-row cols-3">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-name"
												bind:value={shippingForm.full_name}
												placeholder=" "
												class={addressFormErrors.full_name ? 'error' : ''}
											/>
											<label for="ship-name">Full Name <span class="req">*</span></label>
											{#if addressFormErrors.full_name}<span class="field-error"
													>{addressFormErrors.full_name}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="tel"
												id="ship-phone"
												bind:value={shippingForm.phone}
												placeholder=" "
												class={addressFormErrors.phone ? 'error' : ''}
											/>
											<label for="ship-phone">Phone <span class="req">*</span></label>
											{#if addressFormErrors.phone}<span class="field-error"
													>{addressFormErrors.phone}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="email"
												id="ship-email"
												bind:value={shippingForm.email}
												placeholder=" "
											/>
											<label for="ship-email">Email</label>
										</div>
									</div>

									<div class="addr-form-row">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-addr1"
												bind:value={shippingForm.address_line1}
												placeholder=" "
												class={addressFormErrors.address_line1 ? 'error' : ''}
											/>
											<label for="ship-addr1">Address Line 1 <span class="req">*</span></label>
											{#if addressFormErrors.address_line1}<span class="field-error"
													>{addressFormErrors.address_line1}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-addr2"
												bind:value={shippingForm.address_line2}
												placeholder=" "
											/>
											<label for="ship-addr2">Address Line 2</label>
										</div>
									</div>

									<div class="addr-form-row cols-3">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-city"
												bind:value={shippingForm.city}
												placeholder=" "
												class={addressFormErrors.city ? 'error' : ''}
											/>
											<label for="ship-city">City <span class="req">*</span></label>
											{#if addressFormErrors.city}<span class="field-error"
													>{addressFormErrors.city}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-state"
												bind:value={shippingForm.state}
												placeholder=" "
											/>
											<label for="ship-state">State / Province</label>
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="ship-postal"
												bind:value={shippingForm.postal_code}
												placeholder=" "
												class={addressFormErrors.postal_code ? 'error' : ''}
											/>
											<label for="ship-postal">Postal Code <span class="req">*</span></label>
											{#if addressFormErrors.postal_code}<span class="field-error"
													>{addressFormErrors.postal_code}</span
												>{/if}
										</div>
									</div>

									<div class="addr-form-row">
										<div class="addr-form-group floating select-wrapper">
											<select id="ship-country" bind:value={shippingForm.country}>
												<option value="Nepal">🇳🇵 Nepal</option>
												<option value="India">🇮🇳 India</option>
												<option value="Bangladesh">🇧🇩 Bangladesh</option>
												<option value="Bhutan">🇧🇹 Bhutan</option>
											</select>
											<label for="ship-country">Country</label>
										</div>
										<div class="addr-form-group addr-checkbox">
											<label class="addr-check-label">
												<input type="checkbox" bind:checked={shippingForm.is_default} />
												<span class="addr-checkmark"></span>
												Set as default shipping address
											</label>
										</div>
									</div>

									<div class="addr-form-actions">
										<button class="button secondary" onclick={cancelShippingForm} type="button"
											>Cancel</button
										>
										<button
											class="button primary"
											onclick={() => saveAddress(shippingForm)}
											type="button"
											disabled={isSavingAddress}
										>
											{#if isSavingAddress}Saving...{:else}{editingAddressId ? 'Update' : 'Save'} Address{/if}
										</button>
									</div>
								</div>
							{/if}

							{#if !showShippingForm}
								<button class="button primary add-addr-btn" onclick={() => openShippingForm()}>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke-width="2"
										stroke="currentColor"
										width="16"
										height="16"
										><path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M12 4.5v15m7.5-7.5h-15"
										/></svg
									>
									Add Shipping Address
								</button>
							{/if}
						</div>

						<!-- Billing Addresses -->
						<div class="address-section">
							<h3>Billing Addresses</h3>
							{#if billingAddresses.length > 0}
								{#each billingAddresses as address}
									<div class="address-card">
										<div class="address-header">
											<h4>{address.full_name}</h4>
											{#if address.is_default}
												<span class="default-badge">Default</span>
											{/if}
											<button class="button text" onclick={() => openBillingForm(address)}
												>Edit</button
											>
										</div>
										<p class="address-text">
											{formatAddress(address)}
										</p>
										<p class="contact-info">
											Phone: {address.phone}
											{#if address.email}
												<br />Email: {address.email}
											{/if}
										</p>
									</div>
								{/each}
							{:else}
								<p class="no-data">No billing address saved yet.</p>
							{/if}

							{#if showBillingForm}
								<div class="address-form-card" transition:slide>
									<div class="address-form-header">
										<span class="form-icon billing">
											<svg
												xmlns="http://www.w3.org/2000/svg"
												fill="none"
												viewBox="0 0 24 24"
												stroke-width="1.5"
												stroke="currentColor"
												width="18"
												height="18"
												><path
													stroke-linecap="round"
													stroke-linejoin="round"
													d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
												/></svg
											>
										</span>
										<h4>{editingAddressId ? 'Edit' : 'New'} Billing Address</h4>
									</div>

									<div class="addr-form-row cols-3">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-name"
												bind:value={billingForm.full_name}
												placeholder=" "
												class={addressFormErrors.full_name ? 'error' : ''}
											/>
											<label for="bill-name">Full Name <span class="req">*</span></label>
											{#if addressFormErrors.full_name}<span class="field-error"
													>{addressFormErrors.full_name}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="tel"
												id="bill-phone"
												bind:value={billingForm.phone}
												placeholder=" "
												class={addressFormErrors.phone ? 'error' : ''}
											/>
											<label for="bill-phone">Phone <span class="req">*</span></label>
											{#if addressFormErrors.phone}<span class="field-error"
													>{addressFormErrors.phone}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="email"
												id="bill-email"
												bind:value={billingForm.email}
												placeholder=" "
											/>
											<label for="bill-email">Email</label>
										</div>
									</div>

									<div class="addr-form-row">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-addr1"
												bind:value={billingForm.address_line1}
												placeholder=" "
												class={addressFormErrors.address_line1 ? 'error' : ''}
											/>
											<label for="bill-addr1">Address Line 1 <span class="req">*</span></label>
											{#if addressFormErrors.address_line1}<span class="field-error"
													>{addressFormErrors.address_line1}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-addr2"
												bind:value={billingForm.address_line2}
												placeholder=" "
											/>
											<label for="bill-addr2">Address Line 2</label>
										</div>
									</div>

									<div class="addr-form-row cols-3">
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-city"
												bind:value={billingForm.city}
												placeholder=" "
												class={addressFormErrors.city ? 'error' : ''}
											/>
											<label for="bill-city">City <span class="req">*</span></label>
											{#if addressFormErrors.city}<span class="field-error"
													>{addressFormErrors.city}</span
												>{/if}
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-state"
												bind:value={billingForm.state}
												placeholder=" "
											/>
											<label for="bill-state">State / Province</label>
										</div>
										<div class="addr-form-group floating">
											<input
												type="text"
												id="bill-postal"
												bind:value={billingForm.postal_code}
												placeholder=" "
												class={addressFormErrors.postal_code ? 'error' : ''}
											/>
											<label for="bill-postal">Postal Code <span class="req">*</span></label>
											{#if addressFormErrors.postal_code}<span class="field-error"
													>{addressFormErrors.postal_code}</span
												>{/if}
										</div>
									</div>

									<div class="addr-form-row">
										<div class="addr-form-group floating select-wrapper">
											<select id="bill-country" bind:value={billingForm.country}>
												<option value="Nepal">🇳🇵 Nepal</option>
												<option value="India">🇮🇳 India</option>
												<option value="Bangladesh">🇧🇩 Bangladesh</option>
												<option value="Bhutan">🇧🇹 Bhutan</option>
											</select>
											<label for="bill-country">Country</label>
										</div>
										<div class="addr-form-group addr-checkbox">
											<label class="addr-check-label">
												<input type="checkbox" bind:checked={billingForm.is_default} />
												<span class="addr-checkmark"></span>
												Set as default billing address
											</label>
										</div>
									</div>

									<div class="addr-form-actions">
										<button class="button secondary" onclick={cancelBillingForm} type="button"
											>Cancel</button
										>
										<button
											class="button primary"
											onclick={() => saveAddress(billingForm)}
											type="button"
											disabled={isSavingAddress}
										>
											{#if isSavingAddress}Saving...{:else}{editingAddressId ? 'Update' : 'Save'} Address{/if}
										</button>
									</div>
								</div>
							{/if}

							{#if !showBillingForm}
								<button class="button primary add-addr-btn" onclick={() => openBillingForm()}>
									<svg
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
										stroke-width="2"
										stroke="currentColor"
										width="16"
										height="16"
										><path
											stroke-linecap="round"
											stroke-linejoin="round"
											d="M12 4.5v15m7.5-7.5h-15"
										/></svg
									>
									Add Billing Address
								</button>
							{/if}
						</div>
					</div>
				{/if}
			</div>
		{/if}

		<!-- Settings Tab -->
		{#if activeTab === 'settings'}
			<div class="card" transition:fade>
				<h2>Account Settings</h2>
				<div class="settings-content">
					<!-- Password Change -->
					<div class="settings-section">
						<h3>Change Password</h3>
						<div class="form-group">
							<div class="form-field">
								<label for="current-password">Current Password</label>
								<input type="password" id="current-password" />
							</div>
							<div class="form-field">
								<label for="new-password">New Password</label>
								<input type="password" id="new-password" />
							</div>
							<div class="form-field">
								<label for="confirm-password">Confirm New Password</label>
								<input type="password" id="confirm-password" />
							</div>
							<button class="button primary">Update Password</button>
						</div>
					</div>
					<!-- Notification Preferences -->
					<div class="settings-section">
						<h3>Notification Preferences</h3>
						<div class="checkbox-group">
							<label class="checkbox-field">
								<input type="checkbox" checked />
								<span>Order updates</span>
							</label>
							<label class="checkbox-field">
								<input type="checkbox" checked />
								<span>Promotional emails</span>
							</label>
							<label class="checkbox-field">
								<input type="checkbox" />
								<span>Newsletter</span>
							</label>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</main>
<Footer />

<style>
	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 20px;
	}

	.my-account-page {
		padding: 32px 0;
	}

	.page-title {
		font-size: 28px;
		font-weight: bold;
		margin-bottom: 32px;
	}

	.tabs {
		display: flex;
		border-bottom: 1px solid #e5e5e5;
		margin-bottom: 32px;
	}

	.tab-button {
		padding: 12px 16px;
		border: none;
		background: none;
		cursor: pointer;
		font-size: 16px;
		position: relative;
	}

	.tab-button.active {
		color: #16a34a;
		border-bottom: 2px solid #16a34a;
	}

	.card {
		background: white;
		border-radius: 8px;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		padding: 24px;
		margin-bottom: 24px;
	}

	.card h2 {
		font-size: 24px;
		font-weight: 600;
		margin-bottom: 24px;
	}

	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 24px;
	}

	.button {
		padding: 8px 16px;
		border-radius: 4px;
		border: none;
		cursor: pointer;
		font-size: 14px;
		font-weight: 500;
		transition: background-color 0.3s;
	}

	.button.primary {
		background-color: #16a34a;
		color: white;
	}

	.button.primary:hover {
		background-color: #15803d;
	}

	.button.text {
		background: none;
		color: #16a34a;
	}

	.button.text:hover {
		background-color: rgba(22, 163, 74, 0.1);
	}

	.form-grid {
		display: grid;
		gap: 24px;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.form-field {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.form-field label {
		font-size: 14px;
		font-weight: 500;
		color: #4b5563;
	}

	input[type='text'],
	input[type='email'],
	input[type='tel'],
	input[type='password'] {
		padding: 8px 12px;
		border: 1px solid #d1d5db;
		border-radius: 4px;
		font-size: 16px;
	}

	input[type='text']:focus,
	input[type='email']:focus,
	input[type='tel']:focus,
	input[type='password']:focus {
		outline: none;
		border-color: #16a34a;
		box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.2);
	}

	.info-group {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.info-field {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.info-field .label {
		font-size: 14px;
		color: #4b5563;
	}

	.info-field .value {
		font-size: 16px;
	}

	.orders-list {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.order-card {
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		padding: 16px;
	}

	.order-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 16px;
	}

	.order-header h3 {
		font-weight: 600;
	}

	.date {
		font-size: 14px;
		color: #6b7280;
	}

	.status {
		padding: 4px 12px;
		border-radius: 999px;
		font-size: 14px;
	}

	.status.delivered {
		background-color: #dcfce7;
		color: #166534;
	}

	.status.processing {
		background-color: #fef9c3;
		color: #854d0e;
	}

	.order-items {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.order-item {
		display: flex;
		justify-content: space-between;
		font-size: 14px;
	}

	.order-total {
		display: flex;
		justify-content: space-between;
		margin-top: 16px;
		padding-top: 16px;
		border-top: 1px solid #e5e5e5;
		font-weight: 600;
	}

	.address-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 32px;
	}

	.address-section {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.address-section h3 {
		font-size: 20px;
		font-weight: 600;
		margin-bottom: 8px;
	}

	.address-card {
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		padding: 16px;
		margin-bottom: 12px;
	}

	.address-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}

	.address-header h4 {
		font-weight: 600;
		font-size: 16px;
	}

	.default-badge {
		padding: 2px 8px;
		background-color: #dcfce7;
		color: #166534;
		border-radius: 4px;
		font-size: 12px;
		font-weight: 500;
	}

	.address-text {
		font-size: 14px;
		line-height: 1.6;
		color: #4b5563;
		margin-bottom: 8px;
	}

	.contact-info {
		font-size: 14px;
		color: #6b7280;
	}

	.no-data {
		color: #9ca3af;
		font-style: italic;
		padding: 16px 0;
	}

	input[type='date'],
	select {
		padding: 8px 12px;
		border: 1px solid #d1d5db;
		border-radius: 4px;
		font-size: 16px;
	}

	input[type='date']:focus,
	select:focus {
		outline: none;
		border-color: #16a34a;
		box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.2);
	}

	.settings-content {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}

	.settings-section {
		border-bottom: 1px solid #e5e5e5;
		padding-bottom: 32px;
	}

	.settings-section:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.settings-section h3 {
		font-weight: 600;
		margin-bottom: 16px;
	}

	.checkbox-group {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.checkbox-field {
		display: flex;
		align-items: center;
		gap: 8px;
		cursor: pointer;
	}

	.checkbox-field input[type='checkbox'] {
		width: 16px;
		height: 16px;
	}

	/* Address Form Card */
	.address-form-card {
		background: #f9fdfb;
		border: 1.5px solid #d4e8da;
		border-radius: 12px;
		padding: 24px;
		margin-bottom: 16px;
	}

	.address-form-header {
		display: flex;
		align-items: center;
		gap: 10px;
		margin-bottom: 20px;
		padding-bottom: 14px;
		border-bottom: 1px solid #e0ece3;
	}

	.form-icon {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		background: #16a34a;
		color: white;
		border-radius: 8px;
		flex-shrink: 0;
	}

	.form-icon.billing {
		background: #0d9488;
	}

	.address-form-header h4 {
		font-size: 16px;
		font-weight: 600;
		color: #09240f;
		margin: 0;
	}

	/* Address form grid rows */
	.addr-form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
		margin-bottom: 4px;
	}

	.addr-form-row.cols-3 {
		grid-template-columns: 1fr 1fr 1fr;
	}

	/* Floating label group */
	.addr-form-group {
		margin-bottom: 14px;
	}

	.addr-form-group.floating {
		position: relative;
	}

	.addr-form-group.floating input,
	.addr-form-group.floating select {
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
		box-sizing: border-box;
	}

	.addr-form-group.floating select {
		padding-right: 40px;
		cursor: pointer;
	}

	.addr-form-group.select-wrapper::after {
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

	.addr-form-group.floating label {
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

	.addr-form-group.floating input:focus + label,
	.addr-form-group.floating input:not(:placeholder-shown) + label,
	.addr-form-group.floating select:focus + label,
	.addr-form-group.floating select:valid + label {
		top: 8px;
		transform: translateY(0);
		font-size: 11px;
		color: #16a34a;
		font-weight: 500;
	}

	.addr-form-group.floating input:focus,
	.addr-form-group.floating select:focus {
		outline: none;
		border-color: #16a34a;
		box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.1);
		background: #fafffe;
	}

	.addr-form-group.floating input:hover:not(:focus),
	.addr-form-group.floating select:hover:not(:focus) {
		border-color: #a3c4ae;
	}

	.addr-form-group.floating input.error {
		border-color: #ef4444;
		box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.08);
	}

	.addr-form-group.floating input.error + label {
		color: #ef4444;
	}

	.req {
		color: #ef4444;
		font-weight: 600;
	}

	.field-error {
		display: block;
		color: #ef4444;
		font-size: 12px;
		margin-top: 4px;
		font-weight: 500;
	}

	/* Checkbox inside address form */
	.addr-checkbox {
		display: flex;
		align-items: center;
	}

	.addr-check-label {
		display: flex;
		align-items: center;
		gap: 10px;
		cursor: pointer;
		font-size: 14px;
		color: #4b5563;
		transition: color 0.2s;
	}

	.addr-check-label:hover {
		color: #1f2937;
	}

	.addr-check-label input[type='checkbox'] {
		display: none;
	}

	.addr-checkmark {
		width: 20px;
		height: 20px;
		border: 2px solid #c5d1c9;
		border-radius: 5px;
		position: relative;
		transition: all 0.25s;
		flex-shrink: 0;
	}

	.addr-check-label:hover .addr-checkmark {
		border-color: #16a34a;
	}

	.addr-check-label input[type='checkbox']:checked + .addr-checkmark {
		background: #16a34a;
		border-color: #16a34a;
	}

	.addr-check-label input[type='checkbox']:checked + .addr-checkmark::after {
		content: '\2713';
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		color: white;
		font-size: 12px;
		font-weight: bold;
	}

	/* Form actions */
	.addr-form-actions {
		display: flex;
		justify-content: flex-end;
		gap: 12px;
		margin-top: 8px;
		padding-top: 16px;
		border-top: 1px solid #e5ece8;
	}

	.button.secondary {
		background: #f3f4f6;
		color: #4b5563;
		border: 1px solid #d1d5db;
	}

	.button.secondary:hover {
		background: #e5e7eb;
	}

	.button.primary:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	/* Add address button */
	.add-addr-btn {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	@media (max-width: 768px) {
		.tabs {
			overflow-x: auto;
			white-space: nowrap;
			-webkit-overflow-scrolling: touch;
		}

		.address-grid {
			grid-template-columns: 1fr;
		}

		.addr-form-row {
			grid-template-columns: 1fr;
		}

		.addr-form-row.cols-3 {
			grid-template-columns: 1fr;
		}

		.address-form-card {
			padding: 16px;
		}

		.addr-form-actions {
			flex-direction: column;
		}

		.addr-form-actions .button {
			width: 100%;
		}
	}

	@media (min-width: 769px) and (max-width: 1024px) {
		.addr-form-row.cols-3 {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
