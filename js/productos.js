"use strict";

(function () {
    "use strict";

    if (document.body.getAttribute("data-vista") !== "productos") {
        return;
    }

    var contenedorTabla = document.getElementById("tabla-productos-contenedor");
    var ayudaSeleccion = document.getElementById("ayuda-seleccion");
    var botonIngresar = document.getElementById("btn-ingresar");
    var botonEditar = document.getElementById("btn-editar");
    var botonEliminar = document.getElementById("btn-eliminar");
    var titulo = document.getElementById("titulo-productos");
    var productos = [];
    var productoSeleccionado = null;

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
        tabla.className = "tabla-pedidos tabla-productos";

        var caption = document.createElement("caption");
        caption.className = "detalle-solo-lectores";
        caption.textContent = "Lista de productos";
        tabla.appendChild(caption);

        var encabezado = document.createElement("thead");
        var filaEncabezado = document.createElement("tr");
        var encabezadoSeleccion = crearEncabezado("", false);
        var textoSeleccion = document.createElement("span");
        textoSeleccion.className = "detalle-solo-lectores";
        textoSeleccion.textContent = "Seleccionar";
        encabezadoSeleccion.appendChild(textoSeleccion);
        filaEncabezado.appendChild(encabezadoSeleccion);
        filaEncabezado.appendChild(crearEncabezado("Producto Número", false));
        filaEncabezado.appendChild(crearEncabezado("Nombre", false));
        filaEncabezado.appendChild(crearEncabezado("Cantidad", true));
        filaEncabezado.appendChild(crearEncabezado("Valor", true));
        filaEncabezado.appendChild(crearEncabezado("Estado", false));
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
        var haySeleccion = productoSeleccionado !== null;
        botonEditar.disabled = !haySeleccion;
        botonEliminar.disabled = !haySeleccion;

        if (productos.length === 0 || haySeleccion) {
            ayudaSeleccion.classList.add("tabla-productos__ayuda-oculta");
        } else {
            ayudaSeleccion.classList.remove("tabla-productos__ayuda-oculta");
        }
    }

    function seleccionarFila(casilla, fila, producto) {
        if (casilla.checked) {
            var casillas = contenedorTabla.querySelectorAll(".tabla-pedidos__casilla");
            Array.prototype.forEach.call(casillas, function (otraCasilla) {
                otraCasilla.checked = false;
                otraCasilla.closest("tr").classList.remove(
                    "tabla-pedidos__fila--seleccionada"
                );
            });
            casilla.checked = true;
            fila.classList.add("tabla-pedidos__fila--seleccionada");
            productoSeleccionado = producto;
        } else if (productoSeleccionado &&
            Number(productoSeleccionado.numero) === Number(producto.numero)) {
            productoSeleccionado = null;
            fila.classList.remove("tabla-pedidos__fila--seleccionada");
        }

        actualizarBotones();
    }

    function agregarFilaProducto(cuerpo, producto) {
        var fila = document.createElement("tr");
        if (producto.estado === "Deshabilitado") {
            fila.classList.add("tabla-productos__fila--deshabilitada");
        }

        var celdaSeleccion = document.createElement("td");
        celdaSeleccion.className = "tabla-pedidos__celda-seleccion";
        var casilla = document.createElement("input");
        casilla.type = "checkbox";
        casilla.className = "tabla-pedidos__casilla";
        casilla.autocomplete = "off";
        casilla.setAttribute("aria-label", "Seleccionar producto " + producto.numero);
        casilla.addEventListener("change", function () {
            seleccionarFila(casilla, fila, producto);
        });
        celdaSeleccion.appendChild(casilla);
        fila.appendChild(celdaSeleccion);

        fila.appendChild(crearCelda(String(producto.numero), false));
        fila.appendChild(crearCelda(producto.nombre, false));
        fila.appendChild(crearCelda(String(producto.cantidad), true));
        fila.appendChild(crearCelda(
            window.Validaciones.formatearCLP(producto.valor),
            true
        ));
        fila.appendChild(crearCelda(producto.estado, false));
        cuerpo.appendChild(fila);
    }

    function dibujarTabla() {
        productos = window.Datos.listarProductos();
        productos.sort(function (a, b) {
            return Number(a.numero) - Number(b.numero);
        });
        productoSeleccionado = null;

        var elementosTabla = crearTabla();
        while (contenedorTabla.firstChild) {
            contenedorTabla.removeChild(contenedorTabla.firstChild);
        }

        if (productos.length === 0) {
            var filaVacia = document.createElement("tr");
            var celdaVacia = document.createElement("td");
            celdaVacia.colSpan = 6;
            celdaVacia.className = "tabla-pedidos__sin-pedidos";
            celdaVacia.textContent = "No hay productos registrados.";
            filaVacia.appendChild(celdaVacia);
            elementosTabla.cuerpo.appendChild(filaVacia);
        } else {
            productos.forEach(function (producto) {
                agregarFilaProducto(elementosTabla.cuerpo, producto);
            });
        }

        contenedorTabla.appendChild(elementosTabla.tabla);
        actualizarBotones();
    }

    function editarProducto() {
        if (!productoSeleccionado) {
            return;
        }
        window.location.href = "producto-form.html?editar=" + productoSeleccionado.numero;
    }

    function eliminarProducto() {
        if (!productoSeleccionado) {
            return;
        }

        var producto = productoSeleccionado;
        window.Modal.mostrar({
            tipo: "confirmar",
            titulo: "Eliminar producto",
            mensaje: "¿Está seguro de que desea eliminar el Producto " +
                producto.numero + " – " + producto.nombre + "?",
            textoCancelar: "Cancelar",
            textoAceptar: "Confirmar",
            alAceptar: function () {
                window.Datos.eliminarProducto(producto.numero);
                dibujarTabla();
                titulo.focus();
            }
        });
    }

    botonIngresar.addEventListener("click", function () {
        window.location.href = "producto-form.html";
    });
    botonEditar.addEventListener("click", editarProducto);
    botonEliminar.addEventListener("click", eliminarProducto);
    dibujarTabla();
}());