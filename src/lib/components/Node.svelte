<script>
    let { data, color, step} = $props()

    const parseText = (str) => {
        if (!str) return "";

        str = str.replace(/\*\*(.+?)\*\*/g, "<b class='text-bold'>$1</b>");
        str = str.replace(/`(.+?)`/g, "<span class='code'>$1</span>");

        return str;
    }


</script>


<div  class={`relative transition-all duration-500 w-full h-6/8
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
            {#if b.type === "p"}
                <p>{@html parseText(b.content)}</p>
            {:else if b.type === "list"}
                <ul class="list-disc list-outside pl-6">
                    {#each b.content as c}
                        <li>{@html parseText(c)}</li>
                    {/each}
                </ul>
            {:else if b.type === "codeblock"}
                <br> 
                <p class="codeblock">
                    {#each b.content as c}
                        {c} <br/>
                    {/each}
                </p>
            {/if}
        {/each}
    </div>
{/snippet}