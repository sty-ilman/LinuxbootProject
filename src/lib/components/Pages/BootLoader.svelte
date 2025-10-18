<script>
    import { ArrowBigLeftDash } from "@lucide/svelte";
    import { ArrowBigRightDash } from "@lucide/svelte";
    import Lines from "../Lines.svelte";
    import Node from "../Node.svelte";

    import data from "../../../assets/json/data.json"

    const borderColors = [
        "border-off", "border-on", "border-uefi", "border-bootloader", "border-kernel", "border-init"
    ]
    const bgColors = [
        "bg-off", "bg-on", "bg-uefi", "bg-bootloader", "bg-kernel", "bg-init"
    ]
    const strokeColors = [
        "stroke-off", "stroke-on", "stroke-uefi", "stroke-bootloader", "stroke-kernel", "stroke-init"
    ]
    const fillColors = [
        "fill-off", "fill-on", "fill-uefi", "fill-bootloader", "fill-kernel", "fill-init"
    ]
    let colorStep = $state(0)

    let vanish = $state(false)    
    let node = $state(0)
    let nodesTotal = data.length

    
    const incrementNode = () => {
        if (node < nodesTotal-1)
            node += 1
    }
    const decrementNode = () => {
        if (node > 0)
            node -= 1
    }
    const blink = () => {
        vanish = !vanish
        setTimeout(()=>{ vanish = !vanish }, 150)
    }

    const getColorStep = (node) => {
        if (node > 12)
            return 5
        else if (node > 9)
            return 4
        else if (node > 8)
            return 3
        else if (node > 7)
            return 2
        else if (node > 1 )
            return 1
        else return 0
    }

    $effect(()=>{
        colorStep = getColorStep(node)
    })

</script>


<main class="my-main">
    <Lines stroke={strokeColors[colorStep]} fill={fillColors[colorStep]} />
    <Lines stroke={strokeColors[colorStep]} fill={fillColors[colorStep]} right={false}/>

    <div  class="w-full h-screen z-1 grid grid-cols-3 place-items-center">
        <button onclick={()=> {blink(); decrementNode();}} class={`arrow-button ${bgColors[colorStep]}`}> <ArrowBigLeftDash/> </button>

        {#if !vanish}
            <Node data={data[node]} color={borderColors[colorStep]} step={node}/>
        {:else}     
            <div class="flex justify-center items-center w-full h-7/8 gap-20">
                <div  class="w-auto h-6/8 flex justify-center items-center">
                    <div class={`bolt ${bgColors[colorStep]}`}></div>
                </div>
                <div  class="w-auto h-6/8 flex justify-center items-center">
                    <div class={`bolt ${bgColors[colorStep]}`}></div>
                </div>
                <div  class="auto h-6/8 flex justify-center items-center">
                    <div class={`bolt ${bgColors[colorStep]}`}></div>
                </div>
            </div> 
        {/if}

        <button onclick={()=> {blink(); incrementNode();}} class={`arrow-button ${bgColors[colorStep]}`}> <ArrowBigRightDash/> </button>        
    </div>
</main>
