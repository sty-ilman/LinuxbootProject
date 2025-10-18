<script>
    import { Loader } from "@lucide/svelte";

    let {position="", title="", subtitle="", Icon} = $props()


    let expend = $state(false);
    const expendedStyle = `fixed inset-0 w-screen h-screen z-20 bg-bg1-100 duration-100`
    const unexpendStyle = `opacity-20 min-w-60 h-80 rounded-3xl duration-400
                        flex flex-col justify-center items-center p-2
                        hover:cursor-pointer hover:-translate-y-1 hover:animate-shake hover:opacity-80`

    const explode = (event) => {
        expend = true
        setTimeout(() => {window.location.href = "#/bootloader"}, 1000)
    }
</script>


<button onclick={explode} class={`${position} ${expend ? expendedStyle : unexpendStyle} transition active:scale-300 text-amber-400 `}>
    {#if !expend}
        <Icon/>
        <p class={`text-2xl font-bold text-amber-400`}> {title}</p>
        <p class={`text-l text-center text-amber-400`}>{subtitle}</p>
    {:else}
        <div class="animate-spin flex justify-center items-center">
            <Loader size={50}/>   
        </div>
        
    {/if}
</button>