<script>
    import Lines from "../Lines.svelte";
</script>

<main class="bg-bg1-100 flex justify-center items-center w-full h-screen relative" >
    <Lines />
    <Lines right={false}/>

    <div class="bg-amber-400 w-30 h-30 rounded-full absolute flex justify-center items-center animate-[ping_2s_ease-in-out_infinite]"></div>

    <button class="bg-bg1-100 hover:bg-TextBlack transition duration-500 w-40 h-40 rounded-full text-4xl font-bold text-TextBlack2 z-0 animate-grow absolute
    ">
        Start
    </button>


</main>

<style>

</style>