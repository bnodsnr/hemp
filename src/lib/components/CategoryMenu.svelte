<script lang="ts">
	let categories = $state([
		{
			name: 'Men',
			icon: '👨',
			link: '/men',
			isActive: false
		},
		{
			name: 'Women',
			icon: '👩',
			link: '/women',
			isActive: false
		},
		{
			name: 'Hemp Wellness',
			icon: '🌿',
			link: '/hemp-wellness',
			isActive: false
		},
		{
			name: 'Hemp Pets',
			icon: '🐾',
			link: '/hemp-pets',
			isActive: false
		},
		{
			name: 'Accessories & Gifts',
			icon: '🎁',
			link: '/accessories-gifts',
			isActive: false
		},
		{
			name: 'Flash Sale',
			icon: '⚡',
			link: '/flash-sale',
			isActive: false,
			isSpecial: true
		}
	]);

	function handleCategoryClick(category: any) {
		// Reset all categories
		categories = categories.map((cat) => ({ ...cat, isActive: false }));
		// Set clicked category as active
		category.isActive = true;
		categories = [...categories];
	}
</script>

<nav class="category-menu">
	<div class="container">
		<div class="categories-list">
			{#each categories as category}
				<a
					href={category.link}
					class="category-item {category.isActive ? 'active' : ''} {category.isSpecial
						? 'special'
						: ''}"
					onclick={() => handleCategoryClick(category)}
				>
					<span class="category-icon">{category.icon}</span>
					<span class="category-name">{category.name}</span>
					{#if category.isSpecial}
						<span class="flash-indicator">🔥</span>
					{/if}
				</a>
			{/each}
		</div>
	</div>
</nav>

<style>
	.category-menu {
		background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
		/* background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%); */
		border-bottom: 1px solid #e5e7eb;
		padding: 16px 0;
		position: sticky;
		top: 0;
		z-index: 100;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 24px;
	}

	.categories-list {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		flex-wrap: wrap;
	}

	.category-item {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 12px 20px;
		border-radius: 50px;
		text-decoration: none;
		color: #6b7280;
		font-weight: 500;
		font-size: 0.95rem;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		background: white;
		border: 2px solid transparent;
		white-space: nowrap;
	}

	.category-item:hover {
		color: #09240f;
		background: #f0fdfa;
		border-color: #09240f;
		transform: translateY(-2px);
		box-shadow: 0 8px 25px rgba(0, 212, 170, 0.15);
	}

	.category-item.active {
		color: white;
		background: linear-gradient(135deg, #09240f 0%, #09240f 100%);
		border-color: #09240f;
		box-shadow: 0 8px 25px rgba(0, 212, 170, 0.3);
	}

	.category-item.special {
		background: linear-gradient(135deg, #09240f 0%, #09240f 100%);
		color: white;
		border-color: #fff;
		animation: pulse 2s infinite;
		position: relative;
		overflow: hidden;
	}

	.category-item.special::before {
		content: '';
		position: absolute;
		top: 0;
		left: -100%;
		width: 100%;
		height: 100%;
		background: linear-gradient(90deg, transparent, rgba(4, 34, 9, 0.3), transparent);
		animation: shimmer 3s infinite;
	}

	@keyframes pulse {
		0%,
		100% {
			box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
		}
		50% {
			box-shadow: 0 12px 35px rgba(220, 38, 38, 0.5);
			transform: translateY(-3px);
		}
	}

	@keyframes shimmer {
		0% {
			left: -100%;
		}
		100% {
			left: 100%;
		}
	}

	.category-item.special:hover {
		background: linear-gradient(135deg, #b91c1c 0%, #dc2626 100%);
		transform: translateY(-3px);
		box-shadow: 0 12px 35px rgba(220, 38, 38, 0.4);
	}

	.category-icon {
		font-size: 1.2rem;
		transition: transform 0.3s ease;
	}

	.category-item:hover .category-icon {
		transform: scale(1.2);
	}

	.category-item.special .category-icon {
		animation: bounce 1.5s infinite;
	}

	@keyframes bounce {
		0%,
		20%,
		50%,
		80%,
		100% {
			transform: translateY(0);
		}
		40% {
			transform: translateY(-4px);
		}
		60% {
			transform: translateY(-2px);
		}
	}

	.category-name {
		font-weight: 600;
		letter-spacing: -0.01em;
	}

	.flash-indicator {
		font-size: 0.875rem;
		animation: flicker 1s infinite alternate;
	}

	@keyframes flicker {
		0% {
			opacity: 1;
		}
		100% {
			opacity: 0.7;
		}
	}

	/* Responsive Design */
	@media (max-width: 768px) {
		.category-menu {
			padding: 12px 0;
		}

		.container {
			padding: 0 16px;
		}

		.categories-list {
			gap: 6px;
			justify-content: flex-start;
			overflow-x: auto;
			padding-bottom: 4px;
			scrollbar-width: none;
			-ms-overflow-style: none;
		}

		.categories-list::-webkit-scrollbar {
			display: none;
		}

		.category-item {
			padding: 10px 16px;
			font-size: 0.9rem;
			flex-shrink: 0;
		}

		.category-icon {
			font-size: 1.1rem;
		}
	}

	@media (max-width: 480px) {
		.category-item {
			padding: 8px 14px;
			font-size: 0.85rem;
		}

		.category-icon {
			font-size: 1rem;
		}

		.category-name {
			font-size: 0.85rem;
		}
	}

	/* Touch devices */
	@media (hover: none) {
		.category-item:hover {
			transform: none;
		}

		.category-item:active {
			transform: scale(0.95);
		}
	}
</style>
