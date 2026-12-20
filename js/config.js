let config = null;

async function loadConfig(){

    const response = await fetch("../../config.json");

    if(!response.ok){
        throw new Error("Could not load config.json");
    }

    config = await response.json();

    return config;
}

export { config, loadConfig };