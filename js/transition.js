export function transitionTo(url){

    const transition = document.getElementById("pageTransition");

    if(!transition){

        window.location.href = url;
        return;

    }

    transition.classList.add("active");

    setTimeout(() => {

        window.location.href = url;

    },800);

}