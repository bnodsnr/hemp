<script lang="ts">
	import '../app.css';
	import '$lib/assets/styles/main.css';
	import favicon from '$lib/assets/favicon_hemp/android-chrome-192x192.png';
	import Toast from '$lib/components/Toast.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Global Toast Notifications -->
<Toast />

{@render children?.()}
