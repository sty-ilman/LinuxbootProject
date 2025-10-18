<script>
    let { data, color, step} = $props()

</script>


<div  class={`relative cursor-pointer transition-all duration-500 w-full h-6/8
                flex justify-center items-center overflow-hidden
                rounded-2xl ${color} border-2 px-4
                animate-wgrow
                text-white`}
    >
    <div class="text-white h-7/8 overflow-y-scroll flex flex-col gap-4 justify-start">
        <p class="text-3xl font-bold pb-8">
            {data.title} ({step})
        </p>
        {#each data.content as c}        
            <p> {@html c} </p>
        {/each}

    </div>
</div>