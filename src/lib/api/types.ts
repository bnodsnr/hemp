/**
 * API response types
 */

export interface Product {
	id: string;
	name: string;
	price: number;
	originalPrice?: number;
	image: string;
	category?: string;
	rating?: number;
	reviews?: number;
	discount?: number;
	isNew?: boolean;
	isFeatured?: boolean;
}

export interface TrendingData {
	products: Product[];
	title?: string;
	subtitle?: string;
}

export interface FlashSale {
	id: string;
	product: Product;
	endTime: string;
	discount: number;
	soldCount?: number;
	totalCount?: number;
}

export interface FlashSalesData {
	sales: FlashSale[];
	endTime?: string;
	title?: string;
}

export interface PromoBanner {
	id: number;
	primary_text: string | null;
	secondary_text: string | null;
	title: string | null;
	image: string;
	link: string | null;
	button_text: string | null;
	button_link: string | null;
	is_active: boolean;
}

// The API returns the array directly after unwrapping the { success, message, data } wrapper
export type PromoBannersData = PromoBanner[];

export interface BestSellerData {
	products: Product[];
	title?: string;
}

export interface CollectionData {
	id: string;
	name: string;
	image: string;
	productCount?: number;
	link?: string;
}

export interface CollectionsData {
	collections: CollectionData[];
	title?: string;
}

export interface Subcategory {
	id: number;
	name: string;
	description: string;
	featured_image: string;
	category?: CategoryData;
}

export interface CategoryData {
	id: number;
	name: string;
	description: string;
	featured_image: string;
	subcategories?: Subcategory[];
	products?: any[];
	seo_slug: string;
	slug: string;
}

export interface BlogData {
	id: number;
	title: string;
	content: string;
	author: string;
	published_date: string;
	featured_image: string;
}

export interface SettingsData {
	address_line1: string;
	address_line2: string;
	city: string;
	state: string;
	postal_code: string;
	country: string;
	phone_number: string;
	email: string;
	working_hours: string;
	logo: string;
	favicon: string;
	map_embed_code: string;
	facebook_url: string | null;
	twitter_url: string | null;
	instagram_url: string | null;
	linkedin_url: string | null;
	tiktok_url: string | null;
	youtube_url: string | null;
}

export interface TestimonialData {
	id: string;
	name: string;
	designation: string;
	company: string;
	content: string;
	photo: string;
	rating: number;
}