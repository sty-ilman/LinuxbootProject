<script>
    import { ArrowBigDownDash } from "@lucide/svelte";
    import { ArrowBigUpDash } from "@lucide/svelte";
    import Lines from "../Lines.svelte";
    import Node from "../Node.svelte";

    import { fade, fly } from "svelte/transition";

    let vanish = $state(false)
    const blink = () => {
        vanish = !vanish
        setTimeout(()=>{ vanish = !vanish }, 150)
    }

</script>


<main class="my-main">
    <Lines color={"#43A7CC"} color2={"#80B9CF"} color3={"#ABC8D4"}/>
    <Lines color={"#43A7CC"} color2={"#80B9CF"} color3={"#ABC8D4"} right={false}/>

    <div  class="w-1/3 h-screen z-1 flex justify-around items-center flex-col">
        <button onclick={blink} class="arrow-button"> <ArrowBigUpDash/> </button>
        {#if !vanish}
            <Node color={"off"}/>
        {:else}     
        <div class="flex justify-center items-center w-full h-6/8 gap-20">
            <div  class="w-auto h-6/8 flex justify-center items-center">
                <div class="bolt"></div>
            </div>
            <div  class="w-auto h-6/8 flex justify-center items-center">
                <div class="bolt"></div>
            </div>
            <div  class="auto h-6/8 flex justify-center items-center">
                <div class="bolt"></div>
            </div>
        </div> 
        {/if}

        <button onclick={blink} class="arrow-button"> <ArrowBigDownDash/> </button>
    </div>
</main>
