import { transitionTo } from "./transition.js";

const chapter =
Number(localStorage.getItem("chapter") || 1);

const title =
document.getElementById("progressTitle");

const text =
document.getElementById("progressText");

const button =
document.getElementById("continueBtn");

function revealPieces(){

    for(let i=1;i<=chapter;i++){

        const piece=
        document.getElementById(`piece${i}`);

        if(!piece) continue;

        setTimeout(()=>{

            piece.classList.add("show");

        },i*400);

    }

}

function updateText(){

    if(chapter<4){

        title.textContent=
        `❤️ Memory ${chapter} Restored ❤️`;

        text.innerHTML=`
        You've restored memory
        <strong>${chapter}</strong>
        of
        <strong>4</strong>.
        <br><br>

        Scan the next QR code
        to continue your journey ❤️
        `;

        button.textContent=
        "Continue →";

    }

    else{

        title.textContent=
        "❤️ Complete ❤️";

        text.innerHTML=`
        Every memory has been restored.

        <br><br>

        You're ready for the final surprise.
        ❤️
        `;

        button.textContent=
        "Final Memory ❤️";

    }

}

button.addEventListener("click",()=>{

    if(chapter<4){

        transitionTo("qr.html");

    }

    else{

        transitionTo("final.html");

    }

});

revealPieces();

setTimeout(updateText,2000);