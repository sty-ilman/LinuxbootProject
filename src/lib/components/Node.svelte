<script>
    import { fade, fly } from "svelte/transition";

    let {color=""} = $props()

    let expand = $state(false)
    const changeSize = () => {
        expand = !expand
    }

</script>


<button  class={`relative cursor-pointer transition-all duration-500 h-6/8
                flex justify-center items-center
                rounded-2xl border-off border-2 px-4
                animate-wgrow
                text-white`}
    >
    <p class="text-white h-7/8 overflow-y-scroll">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, repellat.
    </p>
</button>