<script>
    import Lines from "../Lines.svelte";
</script>

<main class="flex justify-center items-center">
    <button>
        Start
    </button>

    <Lines line={1} top={"top-0"} rotate={"rotate-90"}/>
</main>

<style>
    main{
        width: 100%;
        height: 100%;
        background-color: var(--clrBg1);

        
        > button {
            background-color: rgb(41, 110, 171);
            width: 16rem;
            height: 16rem;
            border-radius: 100%;


            font-size: 2rem;
            font-weight: bold;
            color: rgb(138, 0, 0);
            text-shadow: black;
        }
    }
</style>