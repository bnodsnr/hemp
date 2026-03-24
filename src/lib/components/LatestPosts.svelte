<script lang="ts">
	import { getImageUrl } from '$lib/utils/image';
	const { blogsData } = $props();
	const posts = blogsData.map((blog) => ({
		id: blog.id,
		title: blog.title,
		excerpt: blog.content.slice(0, 150) + '...',
		image: getImageUrl(blog.image),
		category: blog.category,
		date: new Date(blog.published_at).toLocaleDateString('en-US', {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		}),
		readTime: `${Math.ceil(blog.content.split(' ').length / 200)} min read`,
		author: blog.author
	}));
</script>

<section class="latest-posts-section">
	<div class="container">
		<div class="section-header">
			<div class="header-content">
				<!-- <span class="section-badge">Latest Updates</span> -->
				<h2 class="section-title">Latest Updates</h2>
				<p class="section-subtitle">
					Stay informed about hemp innovations, sustainability, and wellness insights
				</p>
			</div>
			<!-- <a href="/blog" class="view-all-link">
				View All Posts
				<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
					<path d="M5 12h14M12 5l7 7-7margin: 0 0 20px 0; 7" stroke-width="2" />
				</svg>
			</a> -->
		</div>

		<div class="posts-grid">
			{#each posts as post}
				<article class="post-card">
					<a href="/blog/{post.id}" class="post-link">
						<div class="post-image-wrapper">
							<img src={post.image} alt={post.title} class="post-image" />
							<div class="post-overlay">
								<span class="read-more">Read Article</span>
							</div>
							<span class="post-category">{post.category}</span>
						</div>
						<div class="post-content">
							<div class="post-meta">
								<span class="post-date">{post.date}</span>
								<span class="meta-separator">•</span>
								<span class="post-read-time">{post.readTime}</span>
							</div>
							<h3 class="post-title">{post.title}</h3>
							<p class="post-excerpt">{post.excerpt}</p>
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
	</div>
</section>

<style>
	.latest-posts-section {
		padding: 40px 0;
		background: #f4fbf6;
		position: relative;
		overflow: hidden;
	}

	.container {
		max-width: 1280px;
		margin: 0 auto;
		padding: 0 24px;
		position: relative;
		z-index: 2;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		margin-bottom: 24px;
		gap: 30px;
	}

	.header-content {
		flex: 1;
		text-align: center;
	}

	.section-badge {
		display: inline-block;
		background: linear-gradient(135deg, #d4a574 0%, #c89960 100%);
		color: white;
		font-size: 0.8rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 1.5px;
		padding: 6px 16px;
		border-radius: 20px;
		margin-bottom: 16px;
		box-shadow: 0 4px 12px rgba(212, 165, 116, 0.3);
	}

	.section-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #0b5d1e;
		margin: 0 0 4px 0;
		line-height: 1.3;
		letter-spacing: -0.5px;
		text-align: center;
	}

	.section-subtitle {
		font-size: 1.05rem;
		color: #0b5d1e;
		/* max-width: 500px; */
		line-height: 1.6;
		text-align: center;
		margin: 0 auto;
	}

	.view-all-link {
		display: flex;
		align-items: center;
		gap: 8px;
		color: #09240f;
		text-decoration: none;
		font-weight: 600;
		font-size: 0.95rem;
		padding: 12px 24px;
		border: 2px solid #09240f;
		border-radius: 8px;
		transition: all 0.3s ease;
		white-space: nowrap;
	}

	.view-all-link:hover {
		background: #09240f;
		color: white;
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(9, 36, 15, 0.2);
	}

	.view-all-link:hover svg {
		transform: translateX(4px);
	}

	.view-all-link svg {
		transition: transform 0.3s ease;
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

	.read-more {
		background: white;
		color: #0b5d1e;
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

	.post-card:hover .read-more {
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
		color: #0b5d1e;
		margin-bottom: 12px;
	}

	.meta-separator {
		color: #0b5d1e;
	}

	.post-title {
		font-size: 1.25rem;
		font-weight: 700;
		color: #0b5d1e;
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
		color: #0b5d1e;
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
		background: linear-gradient(135deg, #0b5d1e 0%, #0b5d1e 100%);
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
		color: #0b5d1e;
		transition: transform 0.3s ease;
	}

	.post-card:hover .arrow-icon {
		transform: translateX(4px);
	}

	/* Responsive Design */
	@media (max-width: 1024px) {
		.posts-grid {
			grid-template-columns: repeat(2, 1fr);
			gap: 24px;
		}

		.section-header {
			flex-direction: column;
			align-items: flex-start;
		}

		.section-title {
			font-size: 2.2rem;
		}
	}

	@media (max-width: 768px) {
		.latest-posts-section {
			padding: 60px 0;
		}

		.posts-grid {
			grid-template-columns: 1fr;
			gap: 20px;
		}

		.section-title {
			font-size: 2rem;
		}

		.section-subtitle {
			font-size: 0.95rem;
		}

		.post-image-wrapper {
			height: 200px;
		}

		.view-all-link {
			width: 100%;
			justify-content: center;
		}
	}
</style>
