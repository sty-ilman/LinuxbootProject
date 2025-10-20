<script>
    import Card from "../Card.svelte";
    import Lines from "../Lines.svelte";
    import {Settings} from '@lucide/svelte'
    import {CopyCheck} from '@lucide/svelte'
    import {Power} from '@lucide/svelte'
    import {SquareChartGantt} from '@lucide/svelte'
    import {FlameKindling} from '@lucide/svelte'
    import {ArrowBigDownDash} from '@lucide/svelte'


    const cardSyleList = [
        {
            title: "Cold Boot State",
            subtitle: "Stillness. Circuits asleep beneath cold metal.",
            Icon: Power,
            position: "",
            color: "text-off",
            startingPoint: 0
        },
        {
            title: "Power-on Sequence",
            subtitle: "A deep breath, the first in ages, as the machine remembers how to live.",
            Icon: CopyCheck,
            position: "",
            color: "text-on",
            startingPoint: 2
        },
        {
            title: "BIOS/UEFI",
            subtitle: "Old routines awaken, tracing the edges of forgotten memory.",
            Icon: Settings,
            position: "",
            color: "text-uefi",
            startingPoint: 5
        },
        {
            title: "BootLoader",
            subtitle: "A quiet decision, where to begin, and what to become.",
            Icon: ArrowBigDownDash,
            position: "",
            color: "text-bootloader",
            startingPoint: 11
        },
        {
            title: "Kernel",
            subtitle: "From silence, control emerges, an intelligence begins to move.",
            Icon: SquareChartGantt,
            position: "col-span-2",
            color: "text-kernel",
            startingPoint: 16
        },
        {
            title: "Init",
            subtitle: "Chaos begins, a symphony of awakening.",
            Icon: FlameKindling,
            position: "col-span-2",
            color: "text-init",
            startingPoint: 23
        }
    ]



</script>


<main class="my-main">
    <Lines />
    <Lines right={false}/>

    <div class="grid grid-cols-4 gap-4 max-w-7/12">
        {#each cardSyleList as {title, subtitle, Icon, position, color, startingPoint} (title)}
            <Card {title} {subtitle} {Icon} {position} {color} {startingPoint}/>
        {/each}
    </div>
</main>