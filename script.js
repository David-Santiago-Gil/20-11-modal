/**
 * Seleccionamos todos los elementos que vamos a manipular en el DOM
 */
const modal = document.querySelector(".modal"); // El modal (sección)
const overlay = document.querySelector(".overlay"); // El fondo oscuro (div)
const openModalBtn = document.querySelector(".btn-open"); // Botón para abrir el modal
const closeModalBtn = document.querySelector(".btn-close"); // Botón para cerrar dentro del modal


/*
 * Función para ABRIR el modal
 */
const openModal = function () {
    // 1. Quitamos la clase "hidden" para mostrar el modal y el overlay
    modal.classList.remove("hidden"); // Muestra el modal
    overlay.classList.remove("hidden"); // Muestra el overlay
};

/*
 * Función para CERRAR el modal
 */
const closeModal = function () {
    // 1. Añadimos la clase "hidden" para ocultar el modal y el overlay
    modal.classList.add("hidden"); // Oculta el modal
    overlay.classList.add("hidden"); // Oculta el overlay
};


// ----------------------------------------------------
//          MANEJO DE EVENTOS (LISTENERS)
// ----------------------------------------------------

/**
 * 1. Evento: Abrir el modal
 * Cuando el usuario hace click en el botón "Abrir Modal"
 */
openModalBtn.addEventListener("click", openModal);

/**
 * 2. Evento: Cerrar el modal con el botón 'X'
 * Botón de cerrar dentro del modal
 */
closeModalBtn.addEventListener("click", closeModal);

/**
 * 3. Evento: Cerrar modal haciendo clic en el overlay
 * Al hacer clic en el fondo oscuro
 */
overlay.addEventListener("click", closeModal);

/**
 * 4. Evento: Cerrar modal con la tecla Escape
 * Solo funciona si el modal está abierto
 */
document.addEventListener("keydown", function (e) {
    // Comprueba si la tecla presionada es "Escape" y si el modal NO tiene la clase "hidden"
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
        closeModal(); // Llama a la función de cierre
    }
});

