<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import Topbar from '$lib/components/Topbar.svelte';
	import type { PageData } from './$types';
	import { getImageUrl } from '$lib/utils/image';
	let { data }: { data: PageData } = $props();

	// Destructure data from page load
	const blogsData = data?.blogsData ?? [];
	const settingsData = data?.settingsData ?? {};

	// Safe featured post extraction using $derived for runes mode
	let featuredPost = $derived(blogsData && blogsData.length > 0 ? blogsData[0] : null);

	console.log('blogsData:', blogsData);
	console.log('featuredPost:', featuredPost);
</script>

<svelte:head>
	<title>Blog - Hemp Store</title>
	<meta
		name="description"
		content="Read the latest articles about hemp, sustainability, wellness, and more."
	/>
</svelte:head>

<Topbar />

<div class="blog-page">
	<!-- Hero Section -->
	<section class="hero-section">
		<div class="hero-content">
			<span class="hero-badge">Hemp Insights</span>
			<h1 class="hero-title">Stories, Insights & More</h1>
			<p class="hero-subtitle">
				Explore the world of hemp through articles on sustainability, wellness, fashion, and
				innovation
			</p>
		</div>
	</section>

	<!-- Featured Post -->
	{#if featuredPost}
		<section class="featured-section">
			<div class="container">
				<article class="featured-post">
					<a href="/blog/{featuredPost.id}" class="featured-link">
						<div class="featured-image-wrapper">
							<img
								src={getImageUrl(featuredPost.image)}
								alt={featuredPost.title}
								class="featured-image"
							/>
							<span class="featured-category">{featuredPost.category || 'Article'}</span>
						</div>
						<div class="featured-content">
							<div class="featured-meta">
								<span class="featured-date">{featuredPost.created_at || 'Recent'}</span>
								<span class="meta-separator">•</span>
							</div>
							<h2 class="featured-title">{featuredPost.title}</h2>
							<p class="featured-excerpt">{featuredPost.content}</p>
							<div class="featured-footer">
								<div class="featured-author">
									<div class="author-avatar-large">
										{featuredPost.author?.charAt(0) || 'A'}
									</div>
									<div class="author-details">
										<span class="author-name-large">{featuredPost.author || 'Author'}</span>
										<span class="author-role">Contributing Writer</span>
									</div>
								</div>
								<button class="read-more-btn">
									Read Full Article
									<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
										<path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" />
									</svg>
								</button>
							</div>
						</div>
					</a>
				</article>
			</div>
		</section>
	{/if}

	<!-- Blog Posts Grid -->
	<section class="posts-section">
		<div class="container">
			{#if blogsData.length === 0}
				<div class="no-results">
					<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
						<circle cx="11" cy="11" r="8" stroke-width="2" />
						<path d="m21 21-4.35-4.35" stroke-width="2" />
					</svg>
					<h3>No articles found</h3>
					<p>Try adjusting your search or filter to find what you're looking for.</p>
				</div>
			{:else}
				<div class="posts-grid">
					{#each blogsData as post}
						<article class="post-card">
							<a href="/blog/{post.id}" class="post-link">
								<div class="post-image-wrapper">
									<img src={getImageUrl(post.image)} alt={post.title} class="post-image" />
								</div>
								<div class="post-content">
									<h3 class="post-title">{post.title}</h3>
									<p class="post-excerpt">{post.content}</p>
									<div class="post-footer">
										<div class="author-info">
											<div class="author-avatar">
												{post.author.charAt(0)}
											</div>
											<span class="author-name">{post.author}</span>
										</div>
										<svg
											class="arrow-icon"
											width="20"
											height="20"
											viewBox="0 0 24 24"
											fill="none"
											stroke="currentColor"
										>
											<path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" />
										</svg>
									</div>
								</div>
							</a>
						</article>
					{/each}
				</div>
			{/if}
		</div>
	</section>
</div>

<Footer />

<style>
	.blog-page {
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
		color: #0b5d1e;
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
		max-width: 700px;
		margin: 0 auto;
		line-height: 1.6;
	}

	/* Filter Section */
	.filter-section {
		background: #f8f9fa;
		padding: 40px 0;
		border-bottom: 1px solid #e5e7eb;
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 24px;
	}

	.filter-wrapper {
		display: flex;
		gap: 24px;
		align-items: center;
		flex-wrap: wrap;
	}

	.search-box {
		position: relative;
		flex: 1;
		min-width: 280px;
		max-width: 400px;
	}

	.search-icon {
		position: absolute;
		left: 16px;
		top: 50%;
		transform: translateY(-50%);
		color: #9ca3af;
		pointer-events: none;
	}

	.search-input {
		width: 100%;
		padding: 14px 16px 14px 48px;
		border: 2px solid #e5e7eb;
		border-radius: 12px;
		font-size: 0.95rem;
		background: white;
		transition: all 0.3s ease;
	}

	.search-input:focus {
		outline: none;
		border-color: #d4a574;
		box-shadow: 0 0 0 3px rgba(212, 165, 116, 0.1);
	}

	.category-filter {
		display: flex;
		gap: 10px;
		flex-wrap: wrap;
		flex: 1;
	}

	.category-btn {
		padding: 10px 20px;
		border: 2px solid #e5e7eb;
		background: white;
		border-radius: 20px;
		font-size: 0.9rem;
		font-weight: 600;
		color: #6b7280;
		cursor: pointer;
		transition: all 0.3s ease;
		white-space: nowrap;
	}

	.category-btn:hover {
		border-color: #d4a574;
		color: #09240f;
	}

	.category-btn.active {
		background: #0b5d1e;
		border-color: #d4a574;
		color: white;
	}

	/* Featured Section */
	.featured-section {
		padding: 60px 0;
		background: linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%);
	}

	.featured-label {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		background: #0b5d1e;
		color: white;
		padding: 8px 20px;
		border-radius: 25px;
		font-weight: 700;
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		margin-bottom: 24px;
		box-shadow: 0 4px 12px rgba(212, 165, 116, 0.3);
	}

	.featured-post {
		background: white;
		border-radius: 20px;
		overflow: hidden;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
		border: 1px solid #e5e7eb;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.featured-post:hover {
		transform: translateY(-6px);
		box-shadow: 0 16px 48px rgba(0, 0, 0, 0.12);
	}

	.featured-link {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0;
		text-decoration: none;
		color: inherit;
	}

	.featured-image-wrapper {
		position: relative;
		overflow: hidden;
		height: 100%;
		background: #e5e7eb;
	}

	.featured-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.6s ease;
	}

	.featured-post:hover .featured-image {
		transform: scale(1.08);
	}

	.featured-category {
		position: absolute;
		top: 24px;
		left: 24px;
		background: rgba(212, 165, 116, 0.95);
		color: white;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		padding: 8px 18px;
		border-radius: 20px;
		backdrop-filter: blur(10px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
	}

	.featured-content {
		padding: 50px;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}

	.featured-meta {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 0.9rem;
		color: #9ca3af;
		margin-bottom: 20px;
	}

	.featured-title {
		font-size: 2.2rem;
		font-weight: 900;
		color: #09240f;
		margin-bottom: 16px;
		line-height: 1.3;
		letter-spacing: -0.5px;
	}

	.featured-excerpt {
		font-size: 1.05rem;
		color: #6b7280;
		line-height: 1.7;
		margin-bottom: 32px;
	}

	.featured-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 24px;
		border-top: 2px solid #e5e7eb;
	}

	.featured-author {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	.author-avatar-large {
		width: 48px;
		height: 48px;
		border-radius: 50%;
		background: #0b5d1e;
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: 1.1rem;
	}

	.author-details {
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.author-name-large {
		font-size: 1rem;
		font-weight: 700;
		color: #09240f;
	}

	.author-role {
		font-size: 0.85rem;
		color: #9ca3af;
	}

	.read-more-btn {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 14px 28px;
		background: #0b5d1e;
		color: white;
		border: none;
		border-radius: 25px;
		font-weight: 700;
		font-size: 0.9rem;
		cursor: pointer;
		transition: all 0.3s ease;
		box-shadow: 0 4px 16px rgba(212, 165, 116, 0.3);
	}

	.read-more-btn:hover {
		transform: translateX(4px);
		box-shadow: 0 6px 20px rgba(212, 165, 116, 0.4);
	}

	/* Posts Section */
	.posts-section {
		padding: 60px 0 80px;
		background: #ffffff;
	}

	.posts-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 32px;
	}

	.post-card {
		background: white;
		border-radius: 16px;
		overflow: hidden;
		transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
		border: 1px solid #e5e7eb;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	}

	.post-card:hover {
		transform: translateY(-8px);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
		border-color: #d4a574;
	}

	.post-link {
		text-decoration: none;
		color: inherit;
		display: block;
	}

	.post-image-wrapper {
		position: relative;
		overflow: hidden;
		height: 240px;
		background: #e5e7eb;
	}

	.post-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.5s ease;
	}

	.post-card:hover .post-image {
		transform: scale(1.1);
	}

	.post-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			180deg,
			transparent 0%,
			rgba(9, 36, 15, 0.3) 50%,
			rgba(9, 36, 15, 0.7) 100%
		);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.post-card:hover .post-overlay {
		opacity: 1;
	}

	.read-article-text {
		background: white;
		color: #09240f;
		padding: 12px 28px;
		border-radius: 25px;
		font-weight: 700;
		font-size: 0.9rem;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		transform: translateY(10px);
		transition: transform 0.3s ease;
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
	}

	.post-card:hover .read-article-text {
		transform: translateY(0);
	}

	.post-category {
		position: absolute;
		top: 16px;
		left: 16px;
		background: rgba(212, 165, 116, 0.95);
		color: white;
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		padding: 6px 14px;
		border-radius: 20px;
		backdrop-filter: blur(10px);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
	}

	.post-content {
		padding: 24px;
	}

	.post-meta {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 0.85rem;
		color: #9ca3af;
		margin-bottom: 12px;
	}

	.meta-separator {
		color: #d1d5db;
	}

	.post-title {
		font-size: 1.25rem;
		font-weight: 700;
		color: #09240f;
		margin-bottom: 12px;
		line-height: 1.4;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
		transition: color 0.3s ease;
	}

	.post-card:hover .post-title {
		color: #0b5d1e;
	}

	.post-excerpt {
		font-size: 0.95rem;
		color: #6b7280;
		line-height: 1.6;
		margin-bottom: 20px;
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}

	.post-footer {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding-top: 16px;
		border-top: 1px solid #e5e7eb;
	}

	.author-info {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.author-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: #0b5d1e;
		color: white;
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 700;
		font-size: 0.85rem;
	}

	.author-name {
		font-size: 0.9rem;
		color: #4b5563;
		font-weight: 600;
	}

	.arrow-icon {
		color: #d4a574;
		transition: transform 0.3s ease;
	}

	.post-card:hover .arrow-icon {
		transform: translateX(4px);
	}

	/* No Results */
	.no-results {
		text-align: center;
		padding: 80px 24px;
		color: #9ca3af;
	}

	.no-results svg {
		margin-bottom: 20px;
		opacity: 0.5;
	}

	.no-results h3 {
		font-size: 1.5rem;
		color: #4b5563;
		margin-bottom: 8px;
	}

	.no-results p {
		font-size: 1rem;
		color: #9ca3af;
	}

	/* Newsletter Section */
	.newsletter-section {
		padding: 80px 0;
		background: linear-gradient(135deg, #0a2710 0%, #09240f 100%);
	}

	.newsletter-card {
		background: rgba(255, 255, 255, 0.05);
		border: 2px solid rgba(212, 165, 116, 0.3);
		border-radius: 20px;
		padding: 50px;
		display: grid;
		grid-template-columns: auto 1fr auto;
		gap: 40px;
		align-items: center;
		backdrop-filter: blur(10px);
	}

	.newsletter-icon {
		width: 80px;
		height: 80px;
		background: #0b5d1e;
		border-radius: 16px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: white;
	}

	.newsletter-title {
		font-size: 2rem;
		font-weight: 900;
		color: white;
		margin-bottom: 8px;
	}

	.newsletter-text {
		font-size: 1rem;
		color: rgba(255, 255, 255, 0.8);
		line-height: 1.6;
		margin: 0;
	}

	.newsletter-form {
		display: flex;
		gap: 12px;
		min-width: 400px;
	}

	.newsletter-input {
		flex: 1;
		padding: 14px 20px;
		border: 2px solid rgba(255, 255, 255, 0.2);
		border-radius: 12px;
		background: rgba(255, 255, 255, 0.1);
		color: white;
		font-size: 0.95rem;
		transition: all 0.3s ease;
	}

	.newsletter-input::placeholder {
		color: rgba(255, 255, 255, 0.5);
	}

	.newsletter-input:focus {
		outline: none;
		border-color: #d4a574;
		background: rgba(255, 255, 255, 0.15);
	}

	.newsletter-btn {
		padding: 14px 28px;
		background: #0b5d1e;
		color: white;
		border: none;
		border-radius: 12px;
		font-weight: 700;
		font-size: 0.95rem;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 8px;
		transition: all 0.3s ease;
		white-space: nowrap;
	}

	.newsletter-btn:hover {
		transform: translateY(-2px);
		box-shadow: 0 8px 24px rgba(212, 165, 116, 0.4);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.posts-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 24px;
		}

		.featured-link {
			grid-template-columns: 1fr;
		}

		.featured-image-wrapper {
			height: 400px;
		}

		.featured-content {
			padding: 40px;
		}

		.newsletter-card {
			grid-template-columns: 1fr;
			gap: 30px;
			text-align: center;
		}

		.newsletter-form {
			min-width: auto;
		}
	}

	@media (max-width: 768px) {
		.hero-section {
			padding: 60px 0 40px;
		}

		.hero-title {
			font-size: 2.5rem;
		}

		.hero-subtitle {
			font-size: 1rem;
		}

		.filter-section {
			padding: 30px 0;
		}

		.filter-wrapper {
			flex-direction: column;
			align-items: stretch;
		}

		.search-box {
			max-width: 100%;
		}

		.category-filter {
			justify-content: center;
		}

		.posts-grid {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.featured-section {
			padding: 40px 0;
		}

		.featured-image-wrapper {
			height: 300px;
		}

		.featured-content {
			padding: 30px;
		}

		.featured-title {
			font-size: 1.6rem;
		}

		.featured-footer {
			flex-direction: column;
			gap: 20px;
			align-items: flex-start;
		}

		.posts-section {
			padding: 40px 0 60px;
		}

		.newsletter-section {
			padding: 60px 0;
		}

		.newsletter-card {
			padding: 30px;
		}

		.newsletter-icon {
			width: 60px;
			height: 60px;
		}

		.newsletter-title {
			font-size: 1.5rem;
		}

		.newsletter-form {
			flex-direction: column;
		}
	}
</style>
