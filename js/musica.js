// -------------------------------------------------------------------------------------------------------------------
// Este modulo maneja la reproduccion de musica de fondo en la pagina web
// -------------------------------------------------------------------------------------------------------------------

const canciones = [  // Lista de canciones para reproducir en bucle
    "assets/audio/05-main-theme.mp3",
    "assets/audio/04-forest.mp3",
    "assets/audio/06-sky.mp3",
    "assets/audio/03-desert.mp3",
    "assets/audio/02-cave.mp3"
];

const player = document.getElementById("player");  // Elemento de audio que se utiliza para reproducir las canciones
const btnAudio = document.querySelector(".logo-3");  // Botón que permite al usuario reproducir o pausar la música de fondo

let indice = 0;

player.src = canciones[indice];  // Establece la primera canción como fuente del reproductor de audio

player.addEventListener("ended", () => {  // Cuando la canción actual termina, se pasa a la siguiente canción en la lista y se reproduce automáticamente
    indice = (indice + 1) % canciones.length;  // Se asegura de que el índice vuelva a 0 cuando se llega al final de la lista de canciones
    player.src = canciones[indice];
    player.play();  // Reproduce automáticamente la siguiente canción
});

btnAudio.addEventListener("click", () => {  // Permite al usuario reproducir o pausar la música de fondo al hacer clic en el botón
    if (player.paused) {
        player.play();
    }
    else {
        player.pause();
    }
});