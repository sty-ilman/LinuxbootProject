<script>
    import { ChevronsUpDown } from '@lucide/svelte';
    import { BadgeCheck } from '@lucide/svelte';
    import { onMount } from 'svelte'
    let { data, color, step} = $props()

    let extraInfo = $state(false)
    let extraInfoContent = $state({title: '', blocks: []})

    const parseText = (str) => {
        if (!str) return "";

        str = str.replace(/\*\*(.+?)\*\*/g, "<b  class='text-bold cursor-pointer'>$1</b>");
        str = str.replace(/`(.+?)`/g, "<span class='code'>$1</span>");
        str = str.replace(/\+(.+?)\+/g, "<i class='text-green-400'>$1</i>");

        return str;
    }

    const attachListener = () => {
        let bolds = document.querySelectorAll("b")
        bolds.forEach(bold => {
            let moreinfo = document.getElementById('moreinfo')
            bold.addEventListener('click', ()=>{
                moreinfo.style.bottom = "1rem"
                extraInfo = true

                for (let info of data.extra) {
                    if (info.title === bold.textContent)
                        extraInfoContent = {...info}
                }
            })
        })
    }

    const goDown = () => {
        let moreinfo = document.getElementById('moreinfo')
        if (extraInfo) {
            moreinfo.style.bottom = "-37.5%"
            extraInfo = false
        }
        else {
            moreinfo.style.bottom = "1rem"
            extraInfo = true
        }
    
    }

    onMount(()=>{
        attachListener()
    })

    $effect(()=>{
        attachListener()
    })
    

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

{#if data.extra !== undefined}
<div id="moreinfo"  class="w-3/10 h-2/5 fixed left-4 -bottom-3/8 transition-all duration-300">
    <button onclick={goDown}  class={`hover:bg-gray-500 px-3 py-1 absolute left-3/7 -top-4 bg-white rounded-xl text-TextBlack z-1`}> <ChevronsUpDown/> </button>
    <div  class={`overflow-scroll absolute w-full h-full px-3 py-4 text-white rounded-xl border-2 ${color}`}>
        <p class="text-2xl font-bold pb-8">{extraInfoContent.title}</p>
        {@render getContent(extraInfoContent)}
    </div>
</div>
{/if}