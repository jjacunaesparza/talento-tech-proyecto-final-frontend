// -------------------------------------------------------------------------------------------------------------------
// Modulo para el menú hamburguesa
// -------------------------------------------------------------------------------------------------------------------

const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("main-menu");

const setMenu = abierto => {  // Función para abrir/cerrar el menú y actualizar atributos ARIA
    menu.classList.toggle("open", abierto);  // Cambia la clase "open" según el estado del menú
    toggle.setAttribute("aria-expanded", abierto);  // Actualiza el atributo aria-expanded para indicar si el menú está abierto o cerrado
    toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");  // Actualiza el texto del atributo aria-label según el estado del menú
}

toggle.addEventListener("click", () => {  // Cambia el estado del menú al hacer clic en el botón hamburguesa
    setMenu(!menu.classList.contains("open"));
});

// Cierra el menú al tocar un link (útil para anclas como #catalogo)
menu.addEventListener("click", e => {  // Delegación de eventos: un solo listener para todos los enlaces del menú
    if (e.target.closest("a")) setMenu(false);  // Cierra el menú si se hace clic en un enlace
});