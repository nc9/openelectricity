<script lang="ts">
	interface Props {
		src: string;
		alt: string;
		width?: number | string;
		height?: number | string;
		loading?: 'lazy' | 'eager';
		className?: string;
	}

	let { src, alt, width, height, loading = 'lazy', className = '' }: Props = $props();
</script>

<img {src} {alt} {width} {height} {loading} class={className} />
