<script>
    let {
            line = 0,
            start=true,
            end=true,
            color="red",
            absolute=true,
            top="",
            bottom="",
            left="",
            right="",
            rotate=""
        } = $props()

</script>

<main class={`${absolute ? "absolute" : ""}
            ${top ? top : ""} ${bottom ? bottom : ""} ${left ? left : ""} ${right ? right : ""}
            ${rotate ? rotate : ""}`}>
    {#if line === 0}
        <svg width="558" height="110" viewBox="0 0 558 110" fill="none">
            <path d="M551 103H404L339 55H259H170L123 7H7" stroke={color} stroke-width="4"/>
            {#if start}
                <circle cx="551" cy="103" r="7" fill={color}/>
            {/if}
            {#if end}
                <circle cx="7" cy="7" r="7" fill={color}/>
            {/if}
        </svg>

    {:else if line === 1}
        <svg width="477" height="34" viewBox="0 0 477 34" fill="none">
            <path d="M470 27H247L220 7H7" stroke={color} stroke-width="4"/>
            {#if start}
                <circle cx="470" cy="27" r="7" fill={color}/>
            {/if}
            {#if end}
                <circle cx="7" cy="7" r="7" fill={color}/>
            {/if}
        </svg>

    {:else if line === 2}
        <svg width="682" height="74" viewBox="0 0 682 74" fill="none">
            <path d="M675 7H410L338 67H7" stroke={color} stroke-width="4"/>
            {#if start}
                <circle cx="675" cy="7" r="7" fill={color}/>
            {/if}
            {#if end}
                <circle cx="7" cy="67" r="7" fill={color}/>
            {/if}
        </svg>

    {:else if line ===3}
        <svg width="572" height="67" viewBox="0 0 572 67" fill="none">
            <path d="M565 31.6226H388L359 65H206L124 7H7" stroke={color} stroke-width="4"/>
            {#if start}
                <circle cx="565" cy="31" r="7" fill={color}/>
            {/if}
            {#if end}
                <circle cx="7" cy="7" r="7" fill={color}/>
            {/if}
        </svg>

    {:else}
        <svg width="491" height="57" viewBox="0 0 491 57" fill="none">
            <path d="M484 50H325L266 7H7" stroke={color} stroke-width="4"/>
            {#if start}
                <circle cx="484" cy="50" r="7" fill={color}/>
            {/if}
            {#if end}
                <circle cx="7" cy="7" r="7" fill={color}/>
            {/if}
        </svg>
    {/if}

</main>

<style>


</style>