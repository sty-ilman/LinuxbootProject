<script>
    let { data, color, step} = $props()

</script>


<div  class={`relative cursor-pointer transition-all duration-500 w-full h-6/8
                flex justify-center items-center overflow-hidden
                rounded-2xl ${color} border-2 px-4
                animate-wgrow
                text-white`}
    >
    <div class="text-white h-7/8 overflow-y-scroll flex flex-col gap-4 justify-start">
        <p class="text-3xl font-bold pb-8">
            {data.title} ({step})
        </p>

        {@render getContent(data)}

    </div>
</div>

{#snippet getContent(data)}
    <div>
        {#each data.blocks as b}        
            {#if b.type === "span"}
                <span>{b.content}</span>
            {:else if b.type === "list"}
                <ul class="list-disc list-outside pl-6">
                    {#each b.content as c}
                        <li>{@html c}</li>
                    {/each}
                </ul>
            {:else if b.type === "bold"}
                <b class="text-red-400">{b.content}</b>
            {:else if b.type === "code"}
                <span class="code">{b.content}</span>
            {:else if b.type === "newline"}
                <br> <br> <span>{b.content}</span>
            {/if}
        {/each}
    </div>
{/snippet}