import { initializeLogin } from "./login.js";
import { createFloatingImages } from "./floating.js";
import { playMusic } from "./music.js";


async function loadConfig(){

    const response =
        await fetch("data/config.json");

    return await response.json();

}


async function initialize(){

    const config =
        await loadConfig();


    createFloatingImages(
        config.floatingImages
    );


    playMusic(
        config.music.login
    );


    initializeLogin(config);

}


initialize();