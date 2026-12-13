<script lang="ts">
	import '@fontsource-variable/bricolage-grotesque/wdth.css';
	import '@fontsource/instrument-serif/400.css';
	import '@fontsource/instrument-serif/400-italic.css';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#0a0a0b" />
	<meta name="color-scheme" content="dark" />
</svelte:head>

{@render children()}
