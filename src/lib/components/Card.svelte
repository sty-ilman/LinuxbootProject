<script>
    import { Loader } from "@lucide/svelte";

    let {position="", title="", subtitle="", Icon} = $props()

    let expend = $state(false);
    const expendedStyle = "fixed inset-0 w-screen h-screen z-20 bg-amber-400"
    const unexpendStyle = `bg-slate-500 opacity-20 min-w-60 h-80 rounded-2xl hover:bg-amber-400 hover:opacity-50
        flex flex-col justify-center items-center group p-2 hover:cursor-pointer hover:-translate-y-1 hover:animate-shake`

    const explode = (event) => {
        expend = true
        setTimeout(() => {window.location.href = "#/bootloader"}, 1000)
    }
</script>


<button onclick={explode} class={`${position} ${expend ? expendedStyle : unexpendStyle} transition duration-300 active:scale-300`}>
    {#if !expend}
        <Icon/>
        <p class="text-2xl font-bold group-hover:text-TextBlack">{title}</p>
        <p class="text-l text-TextBlack2 text-center">{subtitle}</p>
    {:else}
        <div class="animate-spin flex justify-center items-center">
            <Loader size={50}/>   
        </div>
        
    {/if}
</button>