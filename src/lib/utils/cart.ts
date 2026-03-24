import { cartStore } from '$lib/stores/cart';
import { get } from 'svelte/store';
import { isLoggedIn, accessToken } from '$lib/stores/auth';
import { PUBLIC_BASE_URL } from '$env/static/public';
import type { CartItem } from '$lib/stores/cart';
import { showToast } from '$lib/stores/toast';

export interface AddToCartOptions {
	quantity?: number;
	showNotification?: boolean;
	onSuccess?: (message: string) => void;
	onError?: (error: string) => void;
}

/**
 * Fetch and sync cart from server
 */
export async function syncCartFromServer(
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
	}
): Promise<boolean> {
	try {
		const logged = get(isLoggedIn);
		if (!logged) {
			return false;
		}

		const token = get(accessToken) || (typeof localStorage !== 'undefined' ? localStorage.getItem('access') || localStorage.getItem('token') : null);
		console.log('Syncing cart from server, token:', token);
		if (!token) {
			return false;
		}

		const url = `${PUBLIC_BASE_URL || ''}/api/cart/`;
		const headers: Record<string, string> = { 'Content-Type': 'application/json' };
		headers['Authorization'] = `Bearer ${token}`;

		const res = await fetch(url, { method: 'GET', headers });
		if (!res.ok) {
			const err = await res.json().catch(() => null);
			callbacks?.onError?.(err?.error || err?.detail || `Server returned ${res.status}`);
			return false;
		}

		const data = await res.json().catch(() => null);
		console.log('Cart data from server:', data);
		
		if (data && data.success && data.cart) {
			// Map server cart items to local cart format
			const items = data.cart.items || [];
			const serverCart = {
				items: items.map((item: any) => ({
					id: item.product?.id || item.id,
					name: item.product?.name || 'Product',
					slug: item.product?.slug || '',
					seo_slug: item.product?.seo_slug || '',
					image: item.product?.image || item.product?.images?.[0]?.image || '',
					price: parseFloat(item.price || item.product?.sale_price || item.product?.regular_price || 0),
					quantity: item.quantity,
					sku: item.product?.sku,
					stock_status: item.product?.stock_status,
					max_quantity: item.product?.max_quantity
				}))
			};
			
			// Sync local store with server data
			cartStore.syncFromServer(serverCart);
			callbacks?.onSuccess?.('Cart synced from server');
			return true;
		}
		
		return false;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to sync cart';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Add a product to cart with optional callbacks
 * Professional implementation with proper error handling
 */
export async function addToCart(
	product: {
		id: number;
		name: string;
		slug: string;
		seo_slug: string;
		featured_image?: string;
		image?: string;
		sale_price?: string | number | null;
		regular_price: string | number;
		sku?: string;
		stock_status?: string;
		max_quantity?: number;
	},
	options: AddToCartOptions = {}
): Promise<boolean> {
	const {
		quantity = 1,
		onSuccess,
		onError
	} = options;

	// Validate product quickly
	if (!product || !product.id) {
		onError?.('Invalid product');
		return false;
	}

	if (quantity <= 0 || quantity > 99) {
		onError?.('Invalid quantity. Must be between 1 and 99.');
		return false;
	}

	// If user is logged in, persist to server first
	try {
		const logged = get(isLoggedIn);
		if (logged) {
			const token = get(accessToken) || (typeof localStorage !== 'undefined' ? localStorage.getItem('access') || localStorage.getItem('token') : null);
			const url = `${PUBLIC_BASE_URL || ''}/api/cart/add/`;
			const body = { product_id: product.id, quantity };
			const headers: Record<string, string> = { 'Content-Type': 'application/json' };
			if (token) headers['Authorization'] = `Bearer ${token}`;

			const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
			if (!res.ok) {
				const err = await res.json().catch(() => null);
				onError?.(err?.error || err?.detail || `Server returned ${res.status}`);
				return false;
			}

			// success — update local cart store to reflect server state
			const data = await res.json().catch(() => null);
			
			// If API returns cart data, update local store with server data
			if (data && data.success && data.cart) {
				// Clear existing cart and sync with server
				const items = data.cart.items || [];
				const serverCart = {
					items: items.map((item: any) => ({
						id: item.product?.id || item.id,
						name: item.product?.name || 'Product',
						slug: item.product?.slug || '',
						seo_slug: item.product?.seo_slug || '',
						image: item.product?.image || item.product?.images?.[0]?.image || '',
						price: parseFloat(item.price || item.product?.sale_price || item.product?.regular_price || 0),
						quantity: item.quantity,
						sku: item.product?.sku,
						stock_status: item.product?.stock_status,
						max_quantity: item.product?.max_quantity
					}))
				};
				
				// Sync local store with server data
				cartStore.syncFromServer(serverCart);
				onSuccess?.(`${product.name} added to cart!`);
				return true;
			}
			
			// Fallback: just update local store
			const result = cartStore.addItem(product, quantity);
			if (result.success) {
				onSuccess?.(result.message);
				return true;
			} else {
				onError?.(result.message);
				return false;
			}
		} else {
			// Not logged in -> local-only (legacy behavior)
			const result = cartStore.addItem(product, quantity);
			if (result.success) {
				onSuccess?.(result.message);
				return true;
			} else {
				onError?.(result.message);
				return false;
			}
		}
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to add to cart';
		onError?.(errorMsg);
		return false;
	}
}

/**
 * Remove a product from cart
 */
export function removeFromCart(
	productId: number,
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
	}
): boolean {
	try {
		const result = cartStore.removeItem(productId);
		
		if (result.success) {
			callbacks?.onSuccess?.(result.message);
		} else {
			callbacks?.onError?.(result.message);
		}
		
		return result.success;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to remove from cart';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Update product quantity in cart
 */
export function updateCartQuantity(
	productId: number,
	quantity: number,
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
	}
): boolean {
	try {
		const result = cartStore.updateQuantity(productId, quantity);
		
		if (result.success) {
			callbacks?.onSuccess?.(result.message);
		} else {
			callbacks?.onError?.(result.message);
		}
		
		return result.success;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to update quantity';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Increment product quantity
 */
export function incrementCartItem(
	productId: number,
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
	}
): boolean {
	try {
		const result = cartStore.incrementQuantity(productId);
		
		if (result.success) {
			callbacks?.onSuccess?.(result.message);
		} else {
			callbacks?.onError?.(result.message);
		}
		
		return result.success;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to increment quantity';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Decrement product quantity
 */
export function decrementCartItem(
	productId: number,
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
	}
): boolean {
	try {
		const result = cartStore.decrementQuantity(productId);
		
		if (result.success) {
			callbacks?.onSuccess?.(result.message);
		} else {
			callbacks?.onError?.(result.message);
		}
		
		return result.success;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to decrement quantity';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Clear the entire cart with confirmation
 */
export function clearCart(
	skipConfirmation: boolean = false,
	callbacks?: {
		onSuccess?: (message: string) => void;
		onError?: (error: string) => void;
		onCancel?: () => void;
	}
): boolean {
	try {
		if (!skipConfirmation) {
			const confirmed = confirm('Are you sure you want to clear your cart?');
			if (!confirmed) {
				callbacks?.onCancel?.();
				return false;
			}
		}

		const result = cartStore.clear();
		
		if (result.success) {
			callbacks?.onSuccess?.(result.message);
		} else {
			callbacks?.onError?.(result.message);
		}
		
		return result.success;
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : 'Failed to clear cart';
		callbacks?.onError?.(errorMsg);
		return false;
	}
}

/**
 * Check if product is in cart
 */
export function isInCart(productId: number): boolean {
	return cartStore.hasItem(productId);
}

/**
 * Get quantity of product in cart
 */
export function getCartQuantity(productId: number): number {
	return cartStore.getItemQuantity(productId);
}

/**
 * Get specific cart item
 */
export function getCartItem(productId: number): CartItem | undefined {
	return cartStore.getItem(productId);
}

/**
 * Get all cart items
 */
export function getCartItems(): CartItem[] {
	const cart = get(cartStore);
	return cart.items;
}

/**
 * Get cart total count
 */
export function getCartCount(): number {
	const cart = get(cartStore);
	return cart.items.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Get cart total price
 */
export function getCartTotal(): number {
	const cart = get(cartStore);
	return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
}

/**
 * Format price for display
 */
export function formatPrice(price: number, currency: string = 'Rs.'): string {
	return `${currency} ${price.toLocaleString('en-NP', { 
		minimumFractionDigits: 2, 
		maximumFractionDigits: 2 
	})}`;
}

/**
 * Validate cart before checkout
 */
export function validateCart(): { valid: boolean; message: string } {
	const cart = get(cartStore);
	
	if (cart.items.length === 0) {
		return { valid: false, message: 'Your cart is empty' };
	}

	// Check for invalid items
	for (const item of cart.items) {
		if (item.quantity <= 0) {
			return { valid: false, message: `Invalid quantity for ${item.name}` };
		}
		
		if (item.price <= 0) {
			return { valid: false, message: `Invalid price for ${item.name}` };
		}

		if (item.stock_status === 'out_of_stock') {
			return { valid: false, message: `${item.name} is out of stock` };
		}
	}

	return { valid: true, message: 'Cart is valid' };
}

/**
 * Common handler for Add to Cart buttons
 * Simplified function with automatic toast notifications
 * 
 * Usage:
 * <button onclick={() => handleAddToCart(product)}>Add to Cart</button>
 * 
 * @param product - Product object with id, name, slug, etc.
 * @param quantity - Number of items to add (default: 1)
 * @returns Promise<boolean> - Returns true if successful
 */
export async function handleAddToCart(
	product: {
		id: number;
		name: string;
		slug: string;
		seo_slug: string;
		featured_image?: string;
		image?: string;
		sale_price?: string | number | null;
		sales_price?: string | number | null;
		regular_price: string | number;
		sku?: string;
		stock_status?: string;
		max_quantity?: number;
	},
	quantity: number = 1
): Promise<boolean> {
	// Check stock status
	if (product.stock_status === 'out_of_stock') {
		showToast('This product is out of stock', 'error');
		return false;
	}

	try {
		const success = await addToCart(product, {
			quantity,
			onSuccess: (message) => {
				showToast(`${product.name} added to cart`, 'success');
			},
			onError: (error) => {
				showToast(error || 'Failed to add to cart', 'error');
			}
		});

		return success;
	} catch (error) {
		showToast('Failed to add to cart', 'error');
		return false;
	}
}

/**
 * Common handler for Remove from Cart buttons with toast notification
 * 
 * @param productId - ID of the product to remove
 * @param productName - Name of the product (for notification)
 * @returns boolean - Returns true if successful
 */
export function handleRemoveFromCart(productId: number, productName?: string): boolean {
	try {
		const success = removeFromCart(productId, {
			onSuccess: (message) => {
				showToast(productName ? `${productName} removed from cart` : message, 'success');
			},
			onError: (error) => {
				showToast(error || 'Failed to remove from cart', 'error');
			}
		});

		return success;
	} catch (error) {
		showToast('Failed to remove from cart', 'error');
		return false;
	}
}

/**
 * Common handler for updating cart quantity with toast notification
 * 
 * @param productId - ID of the product
 * @param quantity - New quantity
 * @param productName - Name of the product (for notification)
 * @returns boolean - Returns true if successful
 */
export function handleUpdateQuantity(
	productId: number,
	quantity: number,
	productName?: string
): boolean {
	try {
		const success = updateCartQuantity(productId, quantity, {
			onSuccess: (message) => {
				showToast(productName ? `${productName} quantity updated` : message, 'success');
			},
			onError: (error) => {
				showToast(error || 'Failed to update quantity', 'error');
			}
		});

		return success;
	} catch (error) {
		showToast('Failed to update quantity', 'error');
		return false;
	}
}

