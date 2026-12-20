import { transitionTo } from "./transition.js";

async function loadConfig(){

    const response =
    await fetch("../data/config.json");

    return await response.json();

}

const button =
document.getElementById("finishBtn");

button.addEventListener("click",async()=>{

    const config =
    await loadConfig();

    transitionTo(
        config.links.lastSurprise
    );

});