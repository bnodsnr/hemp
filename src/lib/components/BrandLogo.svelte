<script lang="ts">
	let { logo } = $props();
	import { getImageUrl } from '$lib/utils/image';
</script>

<a href="/" class="logo" aria-label="Home">
	<div class="logo-icon">
		{#if logo}
			<img src={getImageUrl(logo)} alt="Himalayan Hemp Heaven Logo" />
		{:else}
			<img src="/logo.png" alt="Himalayan Hemp Heaven Logo" />
		{/if}
	</div>
	<div class="logo-text-container">
		<span class="logo-text-main">HIMALAYAN</span>
		<span class="logo-text-sub">HEMP HEAVEN</span>
	</div>
</a>

<style>
	.logo {
		display: flex;
		align-items: center;
		text-decoration: none;
		color: inherit;
		/* gap: 15px; */
		/* padding: 8px 12px; */
		/* border-radius: 12px; */
		transition: all 0.3s ease;
		cursor: pointer;
	}

	/* .logo:hover {
		background: #09240f;
		transform: translateY(-1px);
	} */

	.logo-icon {
		width: 65px;
		height: 65px;
		border-radius: 8px;
		flex-shrink: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		/* box-shadow: 0 2px 8px rgba(29, 181, 132, 0.2); */
		/* background: white; */
	}

	.logo-icon img {
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.logo-text-container {
		display: flex;
		flex-direction: column;
		line-height: 1;
	}

	.logo-text-main {
		font-size: 20px;
		font-weight: 900;
		color: #0b5d1e;
		letter-spacing: 1.2px;
		margin-bottom: 1px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
		font-family:
			'Inter',
			-apple-system,
			BlinkMacSystemFont,
			sans-serif;
	}

	.logo-text-sub {
		font-size: 18px;
		font-weight: 800;
		color: #0b5d1e;
		letter-spacing: 1px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
		font-family:
			'Inter',
			-apple-system,
			BlinkMacSystemFont,
			sans-serif;
	}
</style>
