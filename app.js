/**
 * Inicializa las tarjetas y la ventana
 * emergente de los recuerdos.
 */
function iniciarRecuerdos() {
    const tarjetas =
        document.querySelectorAll(".tarjeta-recuerdo");

    const modal =
        document.getElementById("modalRecuerdo");

    const modalImagen =
        document.getElementById("modalImagen");

    const modalTitulo =
        document.getElementById("modalTitulo");

    const modalTexto =
        document.getElementById("modalTexto");

    const cerrarModal =
        document.getElementById("cerrarModal");

    const cerrarModalBoton =
        document.getElementById("cerrarModalBoton");

    /*
     * Verifica que todos los elementos
     * necesarios existan en el HTML.
     */
    if (
        tarjetas.length === 0 ||
        !modal ||
        !modalImagen ||
        !modalTitulo ||
        !modalTexto ||
        !cerrarModal ||
        !cerrarModalBoton
    ) {
        console.error(
            "No se pudieron encontrar los elementos de la ventana de recuerdos."
        );

        return;
    }

    let tarjetaSeleccionada = null;
    let overflowAnterior = "";

    /**
     * Abre la ventana y coloca la información
     * correspondiente a la tarjeta seleccionada.
     */
    function abrirRecuerdo(tarjeta) {
        const titulo =
            tarjeta.dataset.titulo || "Un recuerdo";

        const texto =
            tarjeta.dataset.texto || "";

        const imagen =
            tarjeta.dataset.imagen || "";

        const imagenTarjeta =
            tarjeta.querySelector("img");

        const descripcionImagen =
            imagenTarjeta?.getAttribute("alt") || titulo;

        tarjetaSeleccionada = tarjeta;

        modalTitulo.textContent = titulo;
        modalTexto.textContent = texto;

        modalImagen.src = imagen;
        modalImagen.alt = descripcionImagen;

        overflowAnterior =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        /*
         * Evita intentar abrir nuevamente
         * una ventana que ya está abierta.
         */
        if (typeof modal.showModal === "function") {
            if (!modal.open) {
                modal.showModal();
            }
        } else {
            modal.setAttribute("open", "");
        }

        window.setTimeout(() => {
            cerrarModal.focus();
        }, 50);
    }

    /**
     * Cierra la ventana emergente.
     */
    function cerrarRecuerdo() {
        if (
            !modal.open &&
            !modal.hasAttribute("open")
        ) {
            return;
        }

        if (typeof modal.close === "function") {
            modal.close();
        } else {
            modal.removeAttribute("open");
            restaurarPagina();
        }
    }

    /**
     * Devuelve la página a su estado normal.
     */
    function restaurarPagina() {
        document.body.style.overflow =
            overflowAnterior;

        if (tarjetaSeleccionada) {
            tarjetaSeleccionada.focus();
        }

        window.setTimeout(() => {
            modalImagen.removeAttribute("src");
        }, 250);
    }

    /**
     * Asigna el evento a todas las imágenes.
     */
    tarjetas.forEach((tarjeta) => {
        tarjeta.addEventListener("click", () => {
            abrirRecuerdo(tarjeta);
        });
    });

    /**
     * Botones para cerrar.
     */
    cerrarModal.addEventListener(
        "click",
        cerrarRecuerdo
    );

    cerrarModalBoton.addEventListener(
        "click",
        cerrarRecuerdo
    );

    /**
     * Cierra la ventana cuando se presiona
     * fuera del contenido.
     */
    modal.addEventListener("click", (evento) => {
        if (evento.target === modal) {
            cerrarRecuerdo();
        }
    });

    /**
     * Permite cerrar con la tecla Escape.
     */
    modal.addEventListener("cancel", (evento) => {
        evento.preventDefault();
        cerrarRecuerdo();
    });

    /**
     * Limpia y restaura la página
     * después de cerrar.
     */
    modal.addEventListener(
        "close",
        restaurarPagina
    );

    console.log(
        `Funcionando correctamente: ${tarjetas.length} recuerdos disponibles.`
    );
}

/*
 * Funciona tanto si JavaScript carga antes
 * como después del contenido HTML.
 */
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        iniciarRecuerdos,
        {
            once: true
        }
    );
} else {
    iniciarRecuerdos();
}