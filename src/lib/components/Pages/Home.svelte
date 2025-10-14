<script>
    import Card from "../Card.svelte";
    import Lines from "../Lines.svelte";
    import {Settings} from '@lucide/svelte'
    import {CopyCheck} from '@lucide/svelte'
    import {Power} from '@lucide/svelte'
    import {SquareChartGantt} from '@lucide/svelte'
    import {FlameKindling} from '@lucide/svelte'
    import {ArrowBigDownDash} from '@lucide/svelte'

</script>


<main class="flex justify-center items-center w-full h-full">
    <Lines />
    <Lines right={false}/>

    <div class="grid grid-cols-4 gap-4 max-w-7/12">
        <Card Icon={Power} title={"Cold Boot State"} subtitle={"Stillness. Circuits asleep beneath cold metal."}/>
        <Card Icon={CopyCheck} title={"Power-On Sequence"} subtitle={"A deep breath, the first in ages, as the machine remembers how to live."}/>
        <Card Icon={Settings} title={"BIOS/UEFI"} subtitle={"Old routines awaken, tracing the edges of forgotten memory."}/>
        <Card Icon={ArrowBigDownDash} title={"BootLoader"} subtitle={"A quiet decision, where to begin, and what to become."}/>
        <Card Icon={SquareChartGantt} position={"col-span-2"} title={"Kernel"} subtitle={"From silence, control emerges, an intelligence begins to move."}/>
        <Card Icon={FlameKindling} position={"col-span-2"} title={"Init"} subtitle={"Chaos begins, a symphony of awakening."}/>
    </div>
</main>