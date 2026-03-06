<script lang="ts">
	interface Props {
		src: string;
		alt?: string;
		width?: string | number;
		height?: string | number;
		eager?: boolean;
		loading?: 'lazy' | 'eager';
		class?: string;
	}

	let {
		src,
		alt = '',
		width = undefined,
		height = undefined,
		eager = false,
		loading = undefined,
		class: className = ''
	}: Props = $props();

	let loadingAttr = $derived(loading || (eager ? 'eager' : 'lazy'));
</script>

<img {src} {alt} {width} {height} loading={loadingAttr} class={className} />
