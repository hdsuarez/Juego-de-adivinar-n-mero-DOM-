// 1. Número secreto. En esta seccion de codigo es donde me da los numeros al azar. 
// Utiliza Math.floor: Genera un número aleatorio y guárdalo como número secreto.
// Math.random: devuelve un número aleatorio decimal entre 0 y 1.
let numeroSecreto = Math.floor(Math.random() * 10) + 1;

// 2. Selección de elementos
let entrada = document.querySelector("#entrada");
let botonIntentar = document.querySelector("#intentar");
let mensaje = document.querySelector("#mensaje");
let botonReiniciar = document.querySelector("#reiniciar");

// 3. Evento intentar
botonIntentar.addEventListener("click", function () {

    let numeroUsuario = Number(entrada.value);

    if (numeroUsuario < numeroSecreto) {
        mensaje.textContent = "Muy bajo";
        mensaje.className = "error";
    }
    else if (numeroUsuario > numeroSecreto) {
        mensaje.textContent = "Muy alto";
        mensaje.className = "error";
    }
    else {
        mensaje.textContent = "¡Correcto!";
        mensaje.className = "correcto";
    }
});

// 4. Reiniciar juego
botonReiniciar.addEventListener("click", function () {
    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    mensaje.textContent = "";
    entrada.value = "";
});
