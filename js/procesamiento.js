"use strict";

(function () {
    "use strict";

    if (document.body.getAttribute("data-vista") !== "procesamiento") {
        return;
    }

    var contenedorTabla = document.getElementById("tabla-pendientes-contenedor");
    var ayudaSeleccion = document.getElementById("ayuda-seleccion");
    var paso1 = document.getElementById("paso1");
    var paso2 = document.getElementById("paso2");
    var tituloPaso1 = document.getElementById("titulo-paso1");
    var tituloPaso2 = document.getElementById("titulo-paso2");
    var botonProcesar = document.getElementById("btn-procesar");
    var botonVolver = document.getElementById("btn-volver");
    var botonAceptar = document.getElementById("btn-aceptar");
    var campoNombre = document.getElementById("ver-nombre");
    var campoRun = document.getElementById("ver-run");
    var campoTelefono = document.getElementById("ver-telefono");
    var campoCorreo = document.getElementById("ver-correo");
    var campoDireccion = document.getElementById("ver-direccion");
    var cuerpoDetalle = document.getElementById("detalle-lectura");
    var campoTotal = document.getElementById("ver-total");
    var selectorVb = document.getElementById("select-vb");
    var selectorEnviar = document.getElementById("select-enviar");
    var contenedorEnviar = document.getElementById("contenedor-enviar");
    var notaEnviar = document.getElementById("nota-enviar");
    var numeroSeleccionado = null;
    var pedidoAbierto = null;

    function crearEncabezado(texto, alineacionDerecha) {
        var encabezado = document.createElement("th");
        encabezado.scope = "col";
        encabezado.textContent = texto;
        if (alineacionDerecha) {
            encabezado.className = "tabla-pedidos__derecha";
        }
        return encabezado;
    }

    function crearTabla() {
        var tabla = document.createElement("table");
        tabla.className = "tabla-pedidos";

        var caption = document.createElement("caption");
        caption.className = "detalle-solo-lectores";
        caption.textContent = "Lista de pedidos por procesar";
        tabla.appendChild(caption);

        var encabezado = document.createElement("thead");
        var filaEncabezado = document.createElement("tr");
        var encabezadoSeleccion = crearEncabezado("", false);
        var textoSeleccion = document.createElement("span");
        textoSeleccion.className = "detalle-solo-lectores";
        textoSeleccion.textContent = "Seleccionar";
        encabezadoSeleccion.appendChild(textoSeleccion);
        filaEncabezado.appendChild(encabezadoSeleccion);
        filaEncabezado.appendChild(crearEncabezado("Número Pedido", false));
        filaEncabezado.appendChild(crearEncabezado("Nombre Completo", false));
        filaEncabezado.appendChild(crearEncabezado("Correo", false));
        filaEncabezado.appendChild(crearEncabezado("Teléfono", false));
        filaEncabezado.appendChild(crearEncabezado("Total", true));
        encabezado.appendChild(filaEncabezado);
        tabla.appendChild(encabezado);

        var cuerpo = document.createElement("tbody");
        tabla.appendChild(cuerpo);
        return { tabla: tabla, cuerpo: cuerpo };
    }

    function crearCelda(texto, alineacionDerecha) {
        var celda = document.createElement("td");
        celda.textContent = texto;
        if (alineacionDerecha) {
            celda.className = "tabla-pedidos__derecha";
        }
        return celda;
    }

    function actualizarBotones() {
        var haySeleccion = numeroSeleccionado !== null;
        botonProcesar.disabled = !haySeleccion;
        ayudaSeleccion.classList.toggle(
            "tabla-productos__ayuda-oculta",
            haySeleccion || contenedorTabla.querySelector("tbody tr[data-pedido]") === null
        );
    }

    function seleccionarFila(casilla, fila, pedido) {
        if (casilla.checked) {
            var casillas = contenedorTabla.querySelectorAll(".tabla-pedidos__casilla");
            Array.prototype.forEach.call(casillas, function (otraCasilla) {
                otraCasilla.checked = false;
                otraCasilla.closest("tr").classList.remove("tabla-pedidos__fila--seleccionada");
            });
            casilla.checked = true;
            fila.classList.add("tabla-pedidos__fila--seleccionada");
            numeroSeleccionado = pedido.numero;
        } else if (Number(numeroSeleccionado) === Number(pedido.numero)) {
            numeroSeleccionado = null;
            fila.classList.remove("tabla-pedidos__fila--seleccionada");
        }

        actualizarBotones();
    }

    function agregarFilaPedido(cuerpo, pedido) {
        var fila = document.createElement("tr");
        fila.setAttribute("data-pedido", String(pedido.numero));

        var celdaSeleccion = document.createElement("td");
        celdaSeleccion.className = "tabla-pedidos__celda-seleccion";
        var casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.className = "tabla-pedidos__casilla";
        casilla.autocomplete = "off";
        casilla.setAttribute("aria-label", "Seleccionar pedido " + pedido.numero);
        casilla.addEventListener("change", function () {
            seleccionarFila(casilla, fila, pedido);
        });
        celdaSeleccion.appendChild(casilla);
        fila.appendChild(celdaSeleccion);

        fila.appendChild(crearCelda(String(pedido.numero), false));
        fila.appendChild(crearCelda(pedido.nombre, false));
        fila.appendChild(crearCelda(pedido.correo, false));
        fila.appendChild(crearCelda(pedido.telefono, false));
        fila.appendChild(crearCelda(
            window.Validaciones.formatearCLP(pedido.total),
            true
        ));
        cuerpo.appendChild(fila);
    }

    function dibujarTabla() {
        var pedidos = window.Datos.listarPedidosPorProcesar();
        pedidos.sort(function (a, b) {
            return Number(a.numero) - Number(b.numero);
        });
        var elementosTabla = crearTabla();

        if (pedidos.length === 0) {
            var filaVacia = document.createElement("tr");
            var celdaVacia = document.createElement("td");
            celdaVacia.colSpan = 6;
            celdaVacia.className = "tabla-pedidos__sin-pedidos";
            celdaVacia.textContent = "No hay pedidos por procesar.";
            filaVacia.appendChild(celdaVacia);
            elementosTabla.cuerpo.appendChild(filaVacia);
        } else {
            pedidos.forEach(function (pedido) {
                agregarFilaPedido(elementosTabla.cuerpo, pedido);
            });
        }

        contenedorTabla.replaceChildren(elementosTabla.tabla);
        actualizarBotones();
    }

    function crearCeldaDetalle(texto, alinearDerecha) {
        var celda = document.createElement("td");
        celda.className = "tabla-detalle__celda tabla-detalle__celda--calculada";
        if (alinearDerecha) {
            celda.classList.add("tabla-detalle__texto-derecha");
        } else {
            celda.classList.add("procesamiento__celda-texto");
        }
        celda.textContent = texto;
        return celda;
    }

    function dibujarDetalle(detalle) {
        cuerpoDetalle.replaceChildren();
        if (!Array.isArray(detalle)) {
            return;
        }

        detalle.forEach(function (linea) {
            var fila = document.createElement("tr");
            fila.className = "tabla-detalle__fila";
            fila.appendChild(crearCeldaDetalle(String(linea.cantidad), true));
            fila.appendChild(crearCeldaDetalle(String(linea.producto), false));
            fila.appendChild(crearCeldaDetalle(
                window.Validaciones.formatearCLP(linea.valorUnitario),
                true
            ));
            fila.appendChild(crearCeldaDetalle(
                window.Validaciones.formatearCLP(linea.valorVenta),
                true
            ));
            cuerpoDetalle.appendChild(fila);
        });
    }

    function actualizarSelectores() {
        var vistoBuenoElegido = selectorVb.value !== "";
        selectorEnviar.disabled = !vistoBuenoElegido;
        contenedorEnviar.classList.toggle(
            "procesamiento__entrada--deshabilitada",
            !vistoBuenoElegido
        );
        notaEnviar.textContent = vistoBuenoElegido
            ? ""
            : "Seleccione V.B. para habilitar el destino.";
        botonAceptar.disabled = !vistoBuenoElegido || selectorEnviar.value === "";
    }

    function llenarDatosPedido(pedido) {
        tituloPaso2.textContent = "Procesamiento de Pedido N° " + pedido.numero;
        campoNombre.value = pedido.nombre || "";
        campoRun.value = pedido.run || "";
        campoTelefono.value = pedido.telefono || "";
        campoCorreo.value = pedido.correo || "";
        campoDireccion.value = pedido.direccion || "";
        dibujarDetalle(pedido.detalle);
        campoTotal.textContent = window.Validaciones.formatearCLP(
            window.Datos.calcularTotal(pedido.detalle)
        );
        selectorVb.value = "";
        selectorEnviar.value = "";
        actualizarSelectores();
    }

    function mostrarPaso1() {
        pedidoAbierto = null;
        numeroSeleccionado = null;
        paso2.hidden = true;
        paso1.hidden = false;
        dibujarTabla();
        tituloPaso1.focus();
    }

    function mostrarPaso2() {
        var pedido = window.Datos.obtenerPedido(numeroSeleccionado);
        if (!pedido) {
            numeroSeleccionado = null;
            dibujarTabla();
            return;
        }

        pedidoAbierto = pedido;
        paso1.hidden = true;
        paso2.hidden = false;
        llenarDatosPedido(pedidoAbierto);
        tituloPaso2.focus();
    }

    function procesarPedidoActual() {
        if (!pedidoAbierto || selectorVb.value === "" || selectorEnviar.value === "") {
            return;
        }

        var pedidoProcesado = window.Datos.procesarPedido(
            pedidoAbierto.numero,
            selectorVb.value,
            selectorEnviar.value
        );

        if (!pedidoProcesado) {
            mostrarPaso1();
            return;
        }

        window.Modal.mostrar({
            tipo: "exito",
            titulo: "Pedido procesado correctamente",
            mensaje: "Pedido N° " + pedidoProcesado.numero +
                " · V.B.: " + selectorVb.value +
                " · Enviado a: " + selectorEnviar.value,
            textoAceptar: "Aceptar",
            alAceptar: mostrarPaso1
        });
    }

    botonProcesar.addEventListener("click", mostrarPaso2);
    botonVolver.addEventListener("click", mostrarPaso1);
    botonAceptar.addEventListener("click", procesarPedidoActual);
    selectorVb.addEventListener("change", function () {
        if (selectorVb.value === "") {
            selectorEnviar.value = "";
        }
        actualizarSelectores();
    });
    selectorEnviar.addEventListener("change", actualizarSelectores);

    dibujarTabla();
}());