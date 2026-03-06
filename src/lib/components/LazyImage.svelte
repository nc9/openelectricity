<script lang="ts">
	interface Props {
		src: string;
		alt?: string;
		width?: number | string;
		height?: number | string;
		eager?: boolean;
		loading?: 'lazy' | 'eager';
		class?: string;
		[key: string]: any;
	}

	let {
		src,
		alt = '',
		width,
		height,
		eager = false,
		loading,
		class: className = '',
		...rest
	}: Props = $props();

	let loadingAttr = $derived(loading || (eager ? 'eager' : 'lazy'));
</script>

<img {src} {alt} {width} {height} loading={loadingAttr} class={className} {...rest} />
