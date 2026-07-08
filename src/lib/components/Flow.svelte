<script lang="ts">
	import type { UiNode } from "@ory/kratos-client";
	import FlowInput from "$lib/components/FlowInput.svelte";

	const { flow, submissionText }: { flow: any; submissionText: string } =
		$props();
</script>

{#each flow.ui.nodes.filter((n: UiNode) => n.attributes.node_type === "script") as node, i (i)}
	<!-- load scripts -->
	<script {...node.attributes as any}></script>
{/each}

{#each flow.ui.nodes.filter((n: UiNode) => n.attributes.node_type === "img") as node, i (i)}
	<!-- qr codes -->
	<img {...node.attributes as any} />
{/each}

{#each flow.ui.nodes.filter((n: UiNode) => n.attributes.node_type === "text") as node, i (i)}
	<!-- text -->
	<p {...node.attributes as any}></p>
{/each}

<form method="POST">
	{#each flow.ui.nodes.filter((n: UiNode) => n.attributes.node_type === "input") as node, i (i)}
		<!-- inputs -->
		<FlowInput {node} {submissionText} />
	{/each}
</form>
