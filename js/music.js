let currentMusic = null;

export function playMusic(path){

    if(currentMusic){
        currentMusic.pause();
    }

    currentMusic = new Audio(path);

    currentMusic.loop = true;
    currentMusic.volume = 0.5;

    document.addEventListener("click", () => {

        currentMusic.play()
            .catch(error => {
                console.log("Music blocked:", error);
            });

    }, {once:true});

}