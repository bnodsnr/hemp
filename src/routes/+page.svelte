<script lang="ts">
	import CategoryNav from '$lib/components/CategoryNav.svelte';
	import HeroBanner from '$lib/components/HeroBanner.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import FlashSales from '$lib/components/FlashSales.svelte';
	import TrendingProducts from '$lib/components/TrendingProducts.svelte';
	import PromoBanners from '$lib/components/PromoBanners.svelte';
	import AllProducts from '$lib/components/AllProducts.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import HempInfo from '$lib/components/HempInfo.svelte';
	import LatestPosts from '$lib/components/LatestPosts.svelte';
	import TestimonialSection from '$lib/components/TestimonialSection.svelte';

	const { data } = $props();

	const heroBannersData = data?.heroBannersData || [];
	const promoBannersData = data?.promoBannersData || [];
	const categories = data?.categoriesData || [];
	const trendingProducts = data?.trendingData || [];
	const allproducts = data?.allProductsData || [];
	const flashSalesData = data?.flashSalesData || [];
	const blogsData = data?.blogsData || [];
	const settingsData = data?.settingsData || [];
	const testimonialsData = data?.testimonialsData || [];
	const bestSellersData = data?.bestSellersData?.products || data?.bestSellersData || [];
</script>

<Topbar />

<HeroBanner {heroBannersData} />
<CategoryNav {categories} />
<TrendingProducts {trendingProducts} />
<HempInfo />
<AllProducts {allproducts} />
<!-- <BestSeller {bestSellersData} /> -->
<PromoBanners {promoBannersData} />
<FlashSales {flashSalesData} />
<TestimonialSection {testimonialsData} />
<LatestPosts {blogsData} />
<Footer />
