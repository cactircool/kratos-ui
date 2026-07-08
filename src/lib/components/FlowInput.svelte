<script lang="ts">
	import type { UiNode, UiText } from "@ory/kratos-client";

	const { node, submissionText }: { node: UiNode; submissionText: string } =
		$props();
</script>

{#snippet input(node: UiNode, ph?: string)}
	{@const attr = node.attributes}
	{#if attr.type === "submit"}
		<input type="submit" value={submissionText} />
	{:else}
		<div class="field">
			<input
				type={attr.type}
				name={attr.name}
				value={attr.value}
				required={attr.required}
				disabled={attr.disabled}
				onclick={attr.onclick}
				placeholder={ph}
			/>
		</div>
	{/if}
{/snippet}

{@render input(node, node?.meta?.label?.text)}

{#each node.messages.filter((m: UiText) => m.type === "error") as msg, i (i)}
	<!-- errors -->
	<p {...msg.attributes as any}></p>
{/each}

{#each node.messages.filter((m: UiText) => m.type === "info") as msg, i (i)}
	<!-- info -->
	<p {...msg.attributes as any}></p>
{/each}

{#each node.messages.filter((m: UiText) => m.type === "success") as msg, i (i)}
	<!-- successes -->
	<p {...msg.attributes as any}></p>
{/each}
