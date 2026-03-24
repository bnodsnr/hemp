import { writable, derived, get } from 'svelte/store';
import { browser } from '$app/environment';

export interface CartItem {
	id: number;
	name: string;
	slug: string;
	seo_slug: string;
	image: string;
	price: number;
	quantity: number;
	max_quantity?: number;
	sku?: string;
	stock_status?: string;
}

interface CartStore {
	items: CartItem[];
	lastUpdated: number;
}

const CART_STORAGE_KEY = 'hemp_cart';
const MAX_CART_ITEMS = 100;
const MAX_ITEM_QUANTITY = 99;

// Initialize cart from localStorage
function initCart(): CartStore {
	if (browser) {
		try {
			const stored = localStorage.getItem(CART_STORAGE_KEY);
			if (stored) {
				const parsed = JSON.parse(stored);
				// Validate the structure
				if (parsed.items && Array.isArray(parsed.items)) {
					return parsed;
				}
			}
		} catch (e) {
			console.error('Failed to parse cart from localStorage:', e);
			// Clear invalid data
			localStorage.removeItem(CART_STORAGE_KEY);
		}
	}
	return { items: [], lastUpdated: Date.now() };
}

// Create the cart store
function createCartStore() {
	const { subscribe, set, update } = writable<CartStore>(initCart());

	// Save to localStorage whenever cart changes
	if (browser) {
		subscribe((cart) => {
			try {
				localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
				// Dispatch custom event for cart updates
				window.dispatchEvent(new CustomEvent('cartUpdated', { 
					detail: { 
						count: cart.items.reduce((sum, item) => sum + item.quantity, 0),
						items: cart.items 
					} 
				}));
			} catch (e) {
				console.error('Failed to save cart to localStorage:', e);
			}
		});
	}

	return {
		subscribe,

		// Add item to cart
		addItem: (product: {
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
		}, quantity: number = 1): { success: boolean; message: string } => {
			let result = { success: false, message: '' };

			update((cart) => {
				// Validate quantity
				if (quantity <= 0) {
					result.message = 'Quantity must be greater than 0';
					return cart;
				}

				if (quantity > MAX_ITEM_QUANTITY) {
					result.message = `Maximum quantity per item is ${MAX_ITEM_QUANTITY}`;
					return cart;
				}

				// Check total items limit
				if (cart.items.length >= MAX_CART_ITEMS) {
					result.message = `Cart is full. Maximum ${MAX_CART_ITEMS} items allowed`;
					return cart;
				}

				// Calculate price
				const price = product.sale_price 
					? parseFloat(String(product.sale_price))
					: parseFloat(String(product.regular_price));

				if (isNaN(price) || price < 0) {
					result.message = 'Invalid product price';
					return cart;
				}

				// Get image
				const image = product.featured_image || product.image || '';

				const existingIndex = cart.items.findIndex((item) => item.id === product.id);
				
				if (existingIndex >= 0) {
					// Update quantity if item exists
					const newQuantity = cart.items[existingIndex].quantity + quantity;
					
					// Check max quantity
					const maxQty = product.max_quantity || MAX_ITEM_QUANTITY;
					if (newQuantity > maxQty) {
						result.message = `Cannot add more. Maximum quantity for this product is ${maxQty}`;
						return cart;
					}

					cart.items[existingIndex].quantity = newQuantity;
					result.success = true;
					result.message = `Updated quantity to ${newQuantity}`;
				} else {
					// Add new item
					cart.items.push({
						id: product.id,
						name: product.name,
						slug: product.slug,
						seo_slug: product.seo_slug,
						image,
						price,
						quantity,
						max_quantity: product.max_quantity,
						sku: product.sku,
						stock_status: product.stock_status
					});
					result.success = true;
					result.message = quantity === 1 
						? 'Product added to cart' 
						: `${quantity} items added to cart`;
				}

				cart.lastUpdated = Date.now();
				return cart;
			});

			return result;
		},

		// Remove item from cart
		removeItem: (productId: number): { success: boolean; message: string } => {
			let found = false;
			update((cart) => {
				const initialLength = cart.items.length;
				cart.items = cart.items.filter((item) => item.id !== productId);
				found = cart.items.length < initialLength;
				if (found) {
					cart.lastUpdated = Date.now();
				}
				return cart;
			});
			return {
				success: found,
				message: found ? 'Item removed from cart' : 'Item not found in cart'
			};
		},

		// Update item quantity
		updateQuantity: (productId: number, quantity: number): { success: boolean; message: string } => {
			let result = { success: false, message: '' };

			update((cart) => {
				const item = cart.items.find((item) => item.id === productId);
				
				if (!item) {
					result.message = 'Item not found in cart';
					return cart;
				}

				if (quantity <= 0) {
					// Remove item if quantity is 0 or negative
					cart.items = cart.items.filter((item) => item.id !== productId);
					result.success = true;
					result.message = 'Item removed from cart';
				} else if (quantity > MAX_ITEM_QUANTITY) {
					result.message = `Maximum quantity is ${MAX_ITEM_QUANTITY}`;
					return cart;
				} else if (item.max_quantity && quantity > item.max_quantity) {
					result.message = `Maximum quantity for this product is ${item.max_quantity}`;
					return cart;
				} else {
					item.quantity = quantity;
					result.success = true;
					result.message = 'Quantity updated';
				}

				cart.lastUpdated = Date.now();
				return cart;
			});

			return result;
		},

		// Increment item quantity
		incrementQuantity: (productId: number): { success: boolean; message: string } => {
			const cart = get(cartStore);
			const item = cart.items.find((item) => item.id === productId);
			if (!item) {
				return { success: false, message: 'Item not found' };
			}
			return cartStore.updateQuantity(productId, item.quantity + 1);
		},

		// Decrement item quantity
		decrementQuantity: (productId: number): { success: boolean; message: string } => {
			const cart = get(cartStore);
			const item = cart.items.find((item) => item.id === productId);
			if (!item) {
				return { success: false, message: 'Item not found' };
			}
			return cartStore.updateQuantity(productId, item.quantity - 1);
		},

		// Clear entire cart
		clear: (): { success: boolean; message: string } => {
			set({ items: [], lastUpdated: Date.now() });
			return { success: true, message: 'Cart cleared' };
		},

		// Check if product is in cart
		hasItem: (productId: number): boolean => {
			const cart = get(cartStore);
			return cart.items.some((item) => item.id === productId);
		},

		// Get quantity of specific product
		getItemQuantity: (productId: number): number => {
			const cart = get(cartStore);
			const item = cart.items.find((item) => item.id === productId);
			return item ? item.quantity : 0;
		},

		// Get specific item
		getItem: (productId: number): CartItem | undefined => {
			const cart = get(cartStore);
			return cart.items.find((item) => item.id === productId);
		},

		// Sync cart from server response
		syncFromServer: (serverCart: any): void => {
			set({
				items: serverCart.items || [],
				lastUpdated: Date.now()
			});
		}
	};
}

export const cartStore = createCartStore();

// Derived stores for computed values
export const cartCount = derived(cartStore, ($cart) =>
	$cart.items.reduce((total, item) => total + item.quantity, 0)
);

export const cartTotal = derived(cartStore, ($cart) =>
	$cart.items.reduce((total, item) => total + item.price * item.quantity, 0)
);

export const cartItems = derived(cartStore, ($cart) => $cart.items);

export const cartItemCount = derived(cartStore, ($cart) => $cart.items.length);

// Helper functions (exported for convenience)
export function isInCart(productId: number): boolean {
	return cartStore.hasItem(productId);
}

export function getCartQuantity(productId: number): number {
	return cartStore.getItemQuantity(productId);
}

export function getCartItem(productId: number): CartItem | undefined {
	return cartStore.getItem(productId);
}
