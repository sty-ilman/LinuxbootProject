import BootLoader from "../components/Pages/BootLoader.svelte"
import Home from "../components/Pages/Home.svelte"

export default {
    "/bootloader/:id": BootLoader,
    "/": Home
}