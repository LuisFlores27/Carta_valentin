const envelope = document.getElementById("envelope");
const seal = document.getElementById("seal");
const letter = document.getElementById("letter");
const frase = document.querySelector(".frase-arriba");

let opened = false;

// Abrir solo al hacer click en el sello
seal.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    envelope.classList.add("open");

    // Ocultar la frase al mismo tiempo que la carta
    frase.classList.add("hide-frase");

    setTimeout(() => {
        envelope.classList.add("fade-out");
    }, 800);

    setTimeout(() => {
        letter.classList.add("show-letter");
    }, 1800);
});
