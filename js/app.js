(function () {
    "use strict";

    function crearTarjeta(titulo, idTitulo, cifra, texto, textoEnlace, rutaEnlace) {
        var tarjeta = document.createElement("section");
        tarjeta.className = "tarjeta";
        tarjeta.setAttribute("aria-labelledby", idTitulo);

        var encabezado = document.createElement("h2");
        encabezado.id = idTitulo;
        encabezado.textContent = titulo;
        tarjeta.appendChild(encabezado);

        var valor = document.createElement("p");
        valor.className = "tarjeta__cifra";
        valor.textContent = cifra;
        tarjeta.appendChild(valor);

        var descripcion = document.createElement("p");
        descripcion.className = "tarjeta__texto";
        descripcion.textContent = texto;
        tarjeta.appendChild(descripcion);

        if (textoEnlace) {
            var enlace = document.createElement("a");
            enlace.className = "tarjeta__enlace";
            enlace.href = rutaEnlace;
            enlace.textContent = textoEnlace;
            tarjeta.appendChild(enlace);
        }

        return tarjeta;
    }

    document.addEventListener("DOMContentLoaded", function () {
        var cuerpo = document.body;
        if (cuerpo.getAttribute("data-vista") !== "dashboard") {
            return;
        }

        var sesion;
        try {
            sesion = JSON.parse(sessionStorage.getItem("sesion"));
        } catch (error) {
            return;
        }

        if (
            !sesion ||
            typeof sesion !== "object" ||
            Array.isArray(sesion) ||
            (sesion.perfil !== "admin" && sesion.perfil !== "user")
        ) {
            return;
        }

        var principal = document.getElementById("contenido");
        var titulo = principal ? principal.querySelector("h1") : null;
        if (!principal || !titulo) {
            return;
        }

        var nombre = typeof sesion.nombre === "string" ? sesion.nombre.trim() : "";
        if (!nombre) {
            nombre = typeof sesion.usuario === "string" ? sesion.usuario : "";
        }

        var fila = document.createElement("div");
        fila.className = "panel-encabezado";

        titulo.textContent = sesion.perfil === "admin" ? "Panel de administrador" : "Panel de usuario";
        titulo.setAttribute("tabindex", "-1");
        fila.appendChild(titulo);

        var bienvenida = document.createElement("p");
        bienvenida.className = "panel-bienvenida";
        bienvenida.textContent = "Bienvenido, " + nombre;
        fila.appendChild(bienvenida);

        principal.insertBefore(fila, principal.firstChild);

        if (sesion.perfil === "user") {
            var pedidos = window.Datos.listarPedidos();
            var cantidadPedidos = pedidos.length;
            var ultimoPedido = cantidadPedidos > 0 ? pedidos[cantidadPedidos - 1].numero : null;
            var tarjetas = document.createElement("div");
            tarjetas.className = "panel-tarjetas";

            tarjetas.appendChild(crearTarjeta(
                "Pedidos Ingresados",
                "titulo-tarjeta-pedidos",
                String(cantidadPedidos),
                "registrados",
                "Ver pedidos",
                "pedidos-ingresados.html"
            ));

            tarjetas.appendChild(crearTarjeta(
                "Último pedido",
                "titulo-tarjeta-ultimo",
                ultimoPedido === null ? "–" : String(ultimoPedido),
                ultimoPedido === null ? "sin pedidos" : "ingresado",
                ultimoPedido === null ? "" : "Ver pedido " + ultimoPedido,
                "pedidos-ingresados.html"
            ));

            principal.insertBefore(tarjetas, fila.nextSibling);
        } else if (sesion.perfil === "admin") {
            var cantidadProductos;
            var cantidadPorProcesar;
            // La fila ya está insertada; un fallo de lectura no impide mostrar el encabezado.
            try {
                cantidadProductos = window.Datos.listarProductos().length;
                cantidadPorProcesar = window.Datos.listarPedidosPorProcesar().length;
            } catch (error) {
                console.error("No se pudieron cargar las cifras del dashboard admin.", error);
                return;
            }

            var tarjetasAdmin = document.createElement("div");
            tarjetasAdmin.className = "panel-tarjetas";

            tarjetasAdmin.appendChild(crearTarjeta(
                "Productos",
                "titulo-tarjeta-productos",
                String(cantidadProductos),
                "registrados",
                "Ir a productos",
                "productos.html"
            ));

            tarjetasAdmin.appendChild(crearTarjeta(
                "Procesamiento de Pedido",
                "titulo-tarjeta-procesamiento",
                String(cantidadPorProcesar),
                "pedidos por procesar",
                "Ir a procesamiento",
                "procesamiento.html"
            ));

            principal.insertBefore(tarjetasAdmin, fila.nextSibling);
        }
    });
}());