import { transitionTo } from "./transition.js";

const envelope = document.getElementById("letter");
const envelopeScene = document.getElementById("envelopeScene");
const letterScene = document.getElementById("letterScene");
const letterContent = document.getElementById("letterContent");
const continueBtn = document.getElementById("continueBtn");

const currentPage = window.location.pathname
    .split("/")
    .pop();

const match = currentPage.match(/chapter(\d+)/);

const chapter = match ? Number(match[1]) : 1;

let opened = false;

/* ======================================
   LOAD LETTER
====================================== */

async function loadLetter(){

    const response = await fetch(
        `../../data/chapter${chapter}.txt`
    );

    const text = await response.text();

    typeWriter(text);

}

/* ======================================
   OPEN ENVELOPE
====================================== */

envelope.addEventListener("click", () => {

    if(opened) return;
    opened = true;

    // Start SVG animation
    envelope.classList.add("open");

    // Wait for the envelope animation
    setTimeout(() => {

        envelopeScene.style.opacity = "0";

    }, 1300);

    // Remove the envelope screen
    setTimeout(() => {

        envelopeScene.style.display = "none";

        letterScene.classList.add("show");

        loadLetter();

    }, 1800);

});

/* ======================================
   TYPEWRITER
====================================== */

function typeWriter(text){

    let index = 0;

    function type(){

        if(index >= text.length){

            continueBtn.classList.add("show");
            return;

        }

        const char = text.charAt(index);

        letterContent.textContent += char;

        letterContent.scrollTop =
            letterContent.scrollHeight;

        index++;

        // Natural pauses
        let speed = 25;

        if(char === ",") speed = 120;
        if(char === ".") speed = 250;
        if(char === "!") speed = 250;
        if(char === "?") speed = 250;
        if(char === "\n") speed = 180;

        setTimeout(type, speed);

    }

    type();

}

/* ======================================
   CONTINUE
====================================== */

continueBtn.addEventListener("click", () => {

    localStorage.setItem("chapter", chapter);

    transitionTo("../progress.html");

});