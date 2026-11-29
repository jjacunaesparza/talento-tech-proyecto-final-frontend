// -------------------------------------------------------------------------------------------------------------------
// Este modulo maneja la reproduccion de musica de fondo en la pagina web
// -------------------------------------------------------------------------------------------------------------------

const canciones = [
    "assets/audio/05-main-theme.mp3",
    "assets/audio/04-forest.mp3",
    "assets/audio/06-sky.mp3",
    "assets/audio/03-desert.mp3",
    "assets/audio/02-cave.mp3"
];

const player = document.getElementById("player");
const btnAudio = document.querySelector(".logo-3");

let indice = 0;

player.src = canciones[indice];

player.addEventListener("ended", () => {
    indice = (indice + 1) % canciones.length;
    player.src = canciones[indice];
    player.play();
});

btnAudio.addEventListener("click", () => {
    if (player.paused) {
        player.play();
    }
    else {
        player.pause();
    }
});