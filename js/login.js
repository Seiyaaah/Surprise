import { transitionTo } from "./transition.js";

let enteredPin = "";

export function initializeLogin(config){

    const display = document.getElementById("pinDisplay");

    const buttons =
        document.querySelectorAll(".keypad button");

    function updateDisplay(){

        display.textContent =
            "● ".repeat(enteredPin.length) +
            "○ ".repeat(4-enteredPin.length);

    }

    function loginSuccess(){

        transitionTo(config.login.nextPage);

    }

    function checkPin(){

        if(enteredPin===config.login.pin){

            loginSuccess();

        }else{

            enteredPin="";

            updateDisplay();

            alert("Wrong PIN ❤️");

        }

    }

    updateDisplay();

    buttons.forEach(button=>{

        button.addEventListener("click",()=>{

            const value=button.textContent;

            if(value==="⌫"){

                enteredPin=enteredPin.slice(0,-1);

                updateDisplay();

                return;

            }

            if(value==="❤"){

                checkPin();

                return;

            }

            if(enteredPin.length<4){

                enteredPin+=value;

                updateDisplay();

            }

        });

    });

}