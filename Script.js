// Esperar a que todo el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {

    // 1. Interactividad del botón de contacto (solo existe en Index.html)
    const btnContacto = document.getElementById("btn-contacto");

    if (btnContacto) {
        btnContacto.addEventListener("click", () => {
            alert("¡Gracias por el interés! Puedes escribirme directamente a: moragfa09@gmail.com");
        });
    }

    // 2. Lógica dinámica para la sección de Habilidades (solo en Habilidades.html)
    const skillItems = document.querySelectorAll(".skill-item");
    const skillDetail = document.getElementById("skill-detail");

    skillItems.forEach(item => {
        item.addEventListener("click", () => {
            // Obtener el nivel guardado en el atributo 'data-level'
            const nivel = item.getAttribute("data-level");
            const nombreHabilidad = item.textContent;

            // Actualizar el texto del detalle dinámicamente
            skillDetail.innerHTML = `Nivel en <strong>${nombreHabilidad}</strong>: <span style="color: var(--color-acento-oscuro);">${nivel}</span>`;

            // Resaltar visualmente la habilidad seleccionada
            skillItems.forEach(el => el.classList.remove("seleccionado"));
            item.classList.add("seleccionado");
        });
    });

    // 3. Año actual automático en el footer (en todas las páginas)
    const anioSpan = document.getElementById("anio");
    if (anioSpan) {
        anioSpan.textContent = new Date().getFullYear();
    }

});
