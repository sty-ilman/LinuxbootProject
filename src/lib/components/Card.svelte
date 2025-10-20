<script>
    import { Loader } from "@lucide/svelte";

    let {position="", title="", subtitle="", Icon, color="amber-400", startingPoint=0} = $props()


    let expend = $state(false);
    const expendedStyle = `fixed inset-0 w-screen h-screen z-20 bg-bg1-100 duration-100`
    const unexpendStyle = `opacity-20 min-w-60 h-80 rounded-3xl duration-400
                        flex flex-col justify-center items-center p-2
                        hover:cursor-pointer hover:-translate-y-1 hover:animate-shake hover:opacity-60`

    const explode = (event) => {
        expend = true
        setTimeout(() => {window.location.href = "#/bootloader/"+startingPoint}, 1000)
    }
</script>


<button onclick={explode} class={`${position} ${expend ? expendedStyle : unexpendStyle} transition active:scale-300 ${color} `}>
    {#if !expend}
        <Icon/>
        <p class={`text-2xl font-bold ${color}`}> {title}</p>
        <p class={`text-l text-center ${color}`}>{subtitle}</p>
    {:else}
        <div class="animate-spin flex justify-center items-center">
            <Loader size={50}/>   
        </div>
        
    {/if}
</button>