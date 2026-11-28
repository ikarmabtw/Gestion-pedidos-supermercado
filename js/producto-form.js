"use strict";

(function () {
    "use strict";

    if (document.body.getAttribute("data-vista") !== "producto-form") {
        return;
    }

    var formulario = document.getElementById("form-producto");
    var idsCampos = ["numero", "nombre", "cantidad", "valor", "estado"];
    var productoOriginal = null;
    var modoEdicion = false;
    var estaEnUso = false;
    // Permite terminar de escribir el valor antes de bloquearlo al salir del campo.
    var valorEnEdicion = false;

    function leerParametroEditar() {
        var parametros = new URLSearchParams(window.location.search);
        var valor = parametros.get("editar");

        if (valor === null) {
            return null;
        }
        if (!/^[1-9]\d*$/.test(valor)) {
            window.history.replaceState(null, "", window.location.pathname);
            return null;
        }

        var producto = window.Datos.obtenerProducto(Number(valor));
        if (!producto) {
            window.history.replaceState(null, "", window.location.pathname);
            return null;
        }
        return producto;
    }

    function obtenerCampo(id) {
        return document.getElementById(id);
    }

    function obtenerEntrada(id) {
        return obtenerCampo(id).parentElement;
    }

    function limpiarContenido(elemento) {
        while (elemento.firstChild) {
            elemento.removeChild(elemento.firstChild);
        }
    }

    function quitarError(id) {
        var campo = obtenerCampo(id);
        var entrada = obtenerEntrada(id);
        var mensaje = document.getElementById("error-" + id);
        var icono = entrada.querySelector(".form-pedido__alerta-entrada");

        entrada.classList.remove("login__entrada--error");
        campo.removeAttribute("aria-invalid");
        if (id === "estado") {
            campo.setAttribute("aria-describedby", "nota-estado");
        } else {
            campo.removeAttribute("aria-describedby");
        }
        if (icono) {
            icono.remove();
        }
        limpiarContenido(mensaje);
    }

    function marcarError(id, texto) {
        var campo = obtenerCampo(id);
        var entrada = obtenerEntrada(id);
        var mensaje = document.getElementById("error-" + id);
        var raiz = document.body.getAttribute("data-raiz") || "";
        var iconoEntrada = entrada.querySelector(".form-pedido__alerta-entrada");
        var iconoMensaje = document.createElement("img");

        entrada.classList.add("login__entrada--error");
        campo.setAttribute("aria-invalid", "true");
        campo.setAttribute("aria-describedby", id === "estado"
            ? "error-estado nota-estado"
            : mensaje.id);

        if (!iconoEntrada) {
            iconoEntrada = document.createElement("img");
            iconoEntrada.className = "form-pedido__alerta-entrada";
            iconoEntrada.alt = "";
            iconoEntrada.setAttribute("aria-hidden", "true");
            iconoEntrada.src = raiz + "assets/img/alerta.svg";
            entrada.appendChild(iconoEntrada);
        }

        limpiarContenido(mensaje);
        iconoMensaje.src = raiz + "assets/img/alerta.svg";
        iconoMensaje.alt = "";
        iconoMensaje.setAttribute("aria-hidden", "true");
        mensaje.appendChild(iconoMensaje);
        mensaje.appendChild(document.createTextNode(texto));
    }

    function resultado(valido, mensaje) {
        return { valido: valido, mensaje: valido ? "" : mensaje };
    }

    function validarNumero() {
        var texto = obtenerCampo("numero").value.trim();
        if (modoEdicion) {
            return resultado(true, "");
        }
        if (texto === "") {
            return resultado(false, "Campo obligatorio.");
        }
        if (!/^[1-9]\d{0,5}$/.test(texto)) {
            return resultado(false,
                "Ingrese un número entero de hasta 6 dígitos, sin ceros a la izquierda.");
        }
        if (window.Datos.obtenerProducto(Number(texto))) {
            return resultado(false, "Ya existe un producto con ese número.");
        }
        return resultado(true, "");
    }

    function validarNombre() {
        var texto = obtenerCampo("nombre").value.trim();
        if (texto === "") {
            return resultado(false, "Campo obligatorio.");
        }
        if (texto.length > 255) {
            return resultado(false, "Máximo 255 caracteres.");
        }
        if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .,\-\/()%°]+$/.test(texto) ||
            !/[A-Za-zÁÉÍÓÚáéíóúÑñÜü]/.test(texto)) {
            return resultado(false,
                "Nombre inválido. Use letras, números y . , - / ( ) % °");
        }
        return resultado(true, "");
    }

    function validarCantidad() {
        var texto = obtenerCampo("cantidad").value.trim();
        if (texto === "") {
            return resultado(false, "Campo obligatorio.");
        }
        if (!/^\d+$/.test(texto)) {
            return resultado(false, "Ingrese un número entero entre 0 y 100000.");
        }
        var cantidad = Number(texto);
        if (!Number.isInteger(cantidad) || cantidad < 0 || cantidad > 100000) {
            return resultado(false, "Ingrese un número entero entre 0 y 100000.");
        }
        return resultado(true, "");
    }

    function validarValor() {
        // En uso, el dato original es la fuente confiable aunque el DOM se manipule.
        var texto = modoEdicion && estaEnUso && productoOriginal
            ? String(productoOriginal.valor)
            : obtenerCampo("valor").value.trim();
        if (texto === "") {
            return resultado(false, "Campo obligatorio.");
        }

        var digitos = texto.replace(/\D/g, "");
        var valor = Number(digitos);
        if (!digitos || !Number.isFinite(valor) || valor < 1 || valor > 9999999) {
            return resultado(false, "Ingrese un valor entre $1 y $9.999.999.");
        }
        return resultado(true, "");
    }

    function validarEstado() {
        var estado = obtenerCampo("estado").value;
        if (estado === "") {
            return resultado(false, "Campo obligatorio.");
        }
        if (estado !== "Habilitado" && estado !== "Deshabilitado") {
            return resultado(false, "Campo obligatorio.");
        }
        return resultado(true, "");
    }

    var validadores = {
        numero: validarNumero,
        nombre: validarNombre,
        cantidad: validarCantidad,
        valor: validarValor,
        estado: validarEstado
    };

    function validarCampo(id) {
        var estado = validadores[id]();
        if (estado.valido) {
            quitarError(id);
        } else {
            marcarError(id, estado.mensaje);
        }
        var vacioConDatoGuardado = id === "valor" && modoEdicion &&
            estaEnUso && Boolean(productoOriginal);
        return {
            valido: estado.valido,
            vacio: obtenerCampo(id).value.trim() === "" &&
                !(id === "numero" && modoEdicion) &&
                !vacioConDatoGuardado
        };
    }

    function primerCampoConError() {
        var primerId = idsCampos.find(function (id) {
            return obtenerCampo(id).getAttribute("aria-invalid") === "true";
        });
        return primerId ? obtenerCampo(primerId) : null;
    }

    function enfocarPrimerError() {
        var campo = primerCampoConError();
        if (campo) {
            campo.focus();
        }
    }

    function limpiarNotas() {
        document.getElementById("nota-estado").textContent = "";
    }

    function cambiarBloqueo(id, bloqueado) {
        var campo = obtenerCampo(id);
        var entrada = obtenerEntrada(id);
        var icono = entrada.querySelector(".form-producto__candado");
        var raiz = document.body.getAttribute("data-raiz") || "";

        if (bloqueado) {
            campo.readOnly = true;
            campo.setAttribute("aria-readonly", "true");
            campo.setAttribute("tabindex", "-1");
            campo.classList.add("form-producto__entrada--bloqueada");
            entrada.classList.add("form-producto__entrada--bloqueada");
            if (!icono) {
                icono = document.createElement("img");
                icono.className = "form-producto__candado";
                icono.src = raiz + "assets/img/candado.svg";
                icono.alt = "";
                icono.setAttribute("aria-hidden", "true");
                entrada.appendChild(icono);
            }
        } else {
            campo.readOnly = false;
            campo.removeAttribute("aria-readonly");
            campo.removeAttribute("tabindex");
            campo.classList.remove("form-producto__entrada--bloqueada");
            entrada.classList.remove("form-producto__entrada--bloqueada");
            if (icono) {
                icono.remove();
            }
        }
    }

    function actualizarBloqueos() {
        var campoNumero = obtenerCampo("numero");
        var campoCantidad = obtenerCampo("cantidad");
        var campoValor = obtenerCampo("valor");
        var campoEstado = obtenerCampo("estado");
        var opcionHabilitado = campoEstado.querySelector('option[value="Habilitado"]');
        var opcionDeshabilitado = campoEstado.querySelector('option[value="Deshabilitado"]');
        var cantidadTexto = campoCantidad.value.trim();
        var cantidadCero = cantidadTexto !== "" && Number(cantidadTexto) === 0;
        var notas = [];

        estaEnUso = modoEdicion &&
            window.Datos.productoEnUso(productoOriginal.numero);

        if (cantidadCero) {
            campoEstado.value = "Deshabilitado";
        }

        opcionHabilitado.disabled = cantidadCero;
        opcionDeshabilitado.disabled = estaEnUso;
        cambiarBloqueo("numero", modoEdicion);

        var valorBloqueado = estaEnUso ||
            (campoEstado.value === "Deshabilitado" &&
                campoValor.value.trim() !== "" && !valorEnEdicion);
        cambiarBloqueo("valor", valorBloqueado);

        if (estaEnUso) {
            notas.push("Producto en uso: no se puede modificar el valor ni deshabilitar");
        }
        if (cantidadCero) {
            notas.push("Con cantidad 0 el producto se deshabilita automáticamente");
        }
        document.getElementById("nota-estado").textContent = notas.join("\n");

        if (campoEstado.getAttribute("aria-invalid") === "true" &&
            cantidadCero && campoEstado.value === "Deshabilitado") {
            validarCampo("estado");
        }
    }

    function cargarProducto(producto) {
        obtenerCampo("numero").value = String(producto.numero);
        obtenerCampo("nombre").value = producto.nombre;
        obtenerCampo("cantidad").value = String(producto.cantidad);
        obtenerCampo("valor").value = window.Validaciones.formatearCLP(producto.valor);
        obtenerCampo("estado").value = producto.estado;
        idsCampos.forEach(quitarError);
        actualizarBloqueos();
    }

    function inicializarVista() {
        if (document.documentElement.hidden) {
            return;
        }

        var titulo = document.getElementById("titulo-producto");
        productoOriginal = leerParametroEditar();
        modoEdicion = productoOriginal !== null;

        if (modoEdicion) {
            titulo.textContent = "Editar Producto";
            document.title = "Editar Producto | Gestión de Pedidos";
            cargarProducto(productoOriginal);
            titulo.focus();
            return;
        }

        titulo.textContent = "Ingresar Producto";
        document.title = "Ingresar Producto | Gestión de Pedidos";
        actualizarBloqueos();
    }

    function limpiarCaracteres(texto, id) {
        if (id === "nombre") {
            return texto.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü0-9 .,\-\/()%°]/g, "");
        }
        if (id === "valor") {
            return texto.replace(/[^0-9$.]/g, "");
        }
        return texto.replace(/\D/g, "");
    }

    function filtrarEntrada(campo, id) {
        var original = campo.value;
        var inicio = campo.selectionStart;
        var fin = campo.selectionEnd;
        var textoLimpio = limpiarCaracteres(original, id);

        if (original !== textoLimpio) {
            campo.value = textoLimpio;
            campo.setSelectionRange(
                limpiarCaracteres(original.slice(0, inicio), id).length,
                limpiarCaracteres(original.slice(0, fin), id).length
            );
        }
    }

    function pegarTexto(evento, campo, id) {
        if (!evento.clipboardData) {
            return;
        }

        evento.preventDefault();
        var inicio = campo.selectionStart;
        var fin = campo.selectionEnd;
        var antes = campo.value.slice(0, inicio);
        var despues = campo.value.slice(fin);
        var textoPegado = limpiarCaracteres(evento.clipboardData.getData("text"), id);
        var espacioDisponible = campo.maxLength - antes.length - despues.length;

        textoPegado = textoPegado.slice(0, Math.max(0, espacioDisponible));
        campo.value = antes + textoPegado + despues;
        var posicion = antes.length + textoPegado.length;
        campo.setSelectionRange(posicion, posicion);
        campo.dispatchEvent(new Event("input", { bubbles: true }));
    }

    function validarFormulario() {
        var vacios = [];
        var errores = [];

        idsCampos.forEach(function (id) {
            var estado = validarCampo(id);
            if (!estado.valido) {
                errores.push(id);
            }
            if (estado.vacio) {
                vacios.push(id);
            }
        });

        if (modoEdicion && estaEnUso && productoOriginal.estado === "Habilitado" &&
            Number(obtenerCampo("cantidad").value) > 0 &&
            obtenerCampo("estado").value === "Deshabilitado") {
            marcarError("estado", "Producto en uso: no se puede deshabilitar.");
            if (errores.indexOf("estado") === -1) {
                errores.push("estado");
            }
        }

        return { valido: errores.length === 0, vacios: vacios };
    }

    function guardarProducto(evento) {
        evento.preventDefault();
        actualizarBloqueos();

        var validacion = validarFormulario();
        if (validacion.vacios.length > 0) {
            window.Modal.mostrar({
                tipo: "error",
                titulo: "Campos obligatorios",
                mensaje: "Debe completar los campos obligatorios para continuar.",
                textoAceptar: "Aceptar",
                alCerrar: enfocarPrimerError
            });
            return;
        }
        if (!validacion.valido) {
            enfocarPrimerError();
            return;
        }

        var numero = modoEdicion
            ? Number(productoOriginal.numero)
            : Number(obtenerCampo("numero").value.trim());
        var cantidad = Number(obtenerCampo("cantidad").value.trim());
        var valor = modoEdicion && estaEnUso
            ? Number(productoOriginal.valor)
            : Number(obtenerCampo("valor").value.replace(/\D/g, ""));
        var estado = cantidad === 0
            ? "Deshabilitado"
            : obtenerCampo("estado").value;
        var productoGuardado = window.Datos.guardarProducto({
            numero: numero,
            nombre: obtenerCampo("nombre").value.trim(),
            cantidad: cantidad,
            valor: valor,
            estado: estado
        });
        var editado = modoEdicion;

        window.Modal.mostrar({
            tipo: "exito",
            titulo: editado ? "Producto actualizado" : "Producto guardado",
            mensaje: "Producto " + productoGuardado.numero +
                (editado ? " actualizado" : " guardado") + " con éxito.",
            textoAceptar: "Aceptar",
            alAceptar: function () {
                window.location.replace("productos.html");
            }
        });
    }

    function limpiarFormulario() {
        var campoNumero = obtenerCampo("numero");
        var campoValor = obtenerCampo("valor");
        
        // Solo el producto en uso conserva el valor; si el bloqueo era por Estado, se vacía igual.
        var valorBloqueado = estaEnUso;

        obtenerCampo("nombre").value = "";
        obtenerCampo("cantidad").value = "";
        obtenerCampo("estado").value = "";
        if (!campoNumero.readOnly) {
            campoNumero.value = "";
        }
        if (!valorBloqueado) {
            campoValor.value = "";
        }

        idsCampos.forEach(quitarError);
        limpiarNotas();
        actualizarBloqueos();
        var primerEditable = idsCampos.find(function (id) {
            var campo = obtenerCampo(id);
            return !campo.readOnly && !campo.disabled;
        });
        if (primerEditable) {
            obtenerCampo(primerEditable).focus();
        }
    }

    function confirmarBorrado() {
        window.Modal.mostrar({
            tipo: "confirmar",
            titulo: "Vaciar formulario",
            mensaje: "¿Desea vaciar los campos?",
            textoCancelar: "Cancelar",
            textoAceptar: "Confirmar",
            alAceptar: limpiarFormulario
        });
    }

    function confirmarVolver() {
        window.Modal.mostrar({
            tipo: "confirmar",
            titulo: "Descartar cambios",
            mensaje: "¿Está seguro de que desea descartar los cambios? Los datos ingresados no se guardarán.",
            textoCancelar: "Cancelar",
            textoAceptar: "Confirmar",
            alAceptar: function () {
                window.location.replace("productos.html");
            }
        });
    }

    idsCampos.forEach(function (id) {
        var campo = obtenerCampo(id);
        campo.addEventListener("input", function () {
            if (campo.tagName !== "SELECT") {
                filtrarEntrada(campo, id);
            }
            if (id === "cantidad" || id === "valor") {
                actualizarBloqueos();
            }
            if (campo.getAttribute("aria-invalid") === "true") {
                validarCampo(id);
            }
        });
        campo.addEventListener("blur", function () {
            if (id === "valor") {
                valorEnEdicion = false;
            }
            if (campo.value.trim() === "") {
                if (id === "valor") {
                    actualizarBloqueos();
                }
                return;
            }
            validarCampo(id);
            if (id === "valor" && !campo.readOnly) {
                var digitos = campo.value.replace(/\D/g, "");
                var estadoValor = validarValor();
                if (estadoValor.valido) {
                    campo.value = window.Validaciones.formatearCLP(Number(digitos));
                }
            }
            if (id === "valor") {
                actualizarBloqueos();
            }
        });
        if (campo.tagName !== "SELECT") {
            campo.addEventListener("paste", function (evento) {
                pegarTexto(evento, campo, id);
            });
        }
    });

    obtenerCampo("valor").addEventListener("focus", function () {
        var campo = obtenerCampo("valor");
        if (!campo.readOnly) {
            valorEnEdicion = true;
            campo.value = campo.value.replace(/\D/g, "");
            campo.setSelectionRange(campo.value.length, campo.value.length);
        }
    });

    obtenerCampo("estado").addEventListener("change", function () {
        actualizarBloqueos();
        if (obtenerCampo("estado").getAttribute("aria-invalid") === "true") {
            validarCampo("estado");
        }
    });
    obtenerCampo("cantidad").addEventListener("change", actualizarBloqueos);
    formulario.addEventListener("submit", guardarProducto);
    document.getElementById("btn-borrar").addEventListener("click", confirmarBorrado);
    document.getElementById("btn-volver").addEventListener("click", confirmarVolver);

    document.addEventListener("DOMContentLoaded", inicializarVista);
}());
