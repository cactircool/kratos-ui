<script lang="ts">
	import Flow from "$lib/components/Flow.svelte";
	const { data } = $props();
</script>

<Flow flow={data.flow} submissionText="Register" />
