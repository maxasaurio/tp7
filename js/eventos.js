// este archivo responde a los evento del DOM,
// interactuando con el usuario y el modelo de datos desarrollado en modulos.js

document.addEventListener("DOMContentLoaded", () => {
    //1.cargamos listado de productos (desde MockAPI) y carrito (desde localStorage)
    obtenerProductos()
    mostrarCarrito()

    //2.Mostrar formulario para agregar Producto desde el boton "Agregar Producto"
    const btn_agregar = document.querySelector("#btn-agregar")
    btn_agregar.addEventListener("click", () => {
        document.querySelector("#form-agregar").style.display = "block";
    })

    //Ocultar formulario "Agregar producto" desde el boton "cerrar" o X
    document.querySelector(".btn-cerrar-formAgregar").addEventListener("click", (event) => {
        event.preventDefault();
        document.querySelector("#form-agregar").style.display = "none";
    })

    //evento "submit" formulario "AgregarProducto"
    const form_agregar = document.querySelector("#form-agregar")
    form_agregar.addEventListener("submit", (e) => {
        e.preventDefault()

        const nuevoProducto = {
            nombre: form_agregar.nombre.value.trim(),
            precio: Number(form_agregar.precio.value),
            seccion: form_agregar.seccion.value.trim()
        }

        agregarProducto(nuevoProducto)
        form_agregar.reset()
        form_agregar.style.display = "none"
    })

    //----------------------------------------------------------------------------------------------------------
    //El evento de mostraFormModificar y cerrar formulario queda dentro de la funcion mostrarFormModificar
    //porque el formulario se arma con los datos de cada producto
    //lo mismo para el boton eliminar queda dentro de la funcion mostrarProductos
    //----------------------------------------------------------------------------------------------------------

    //evento "submit" formulario buscar
    const form_buscar = document.querySelector("#form-buscar");
    form_buscar.addEventListener("submit", (e) => {
        e.preventDefault();

        const productoABuscar = {
            nombreABuscar: form_buscar.nombre.value,
            seccionABuscar: form_buscar.seccion.value
        }
        buscarProducto(productoABuscar)
    })

    //boton limpiar filtros
    const btn_filtros = document.querySelector('#btn-filtros')
    btn_filtros.addEventListener('click', (e) => {
        e.preventDefault();
        form_buscar.reset()
        obtenerProductos()
    })

    //evento "submit" formulario modificar
    const form_modificar = document.querySelector("#form-modificar")
    form_modificar.addEventListener("submit", (e) => {
        e.preventDefault()

        const nuevosDatos = {
            id: form_modificar.idProducto.value,
            nombreAModif: form_modificar.nombre.value.trim(),
            precioAModif: Number(form_modificar.precio.value),
            seccionAModif: form_modificar.seccion.value.trim()
        }
        modificarProducto(nuevosDatos)
        form_modificar.style.display = "none"
    })

    //boton vaciar carrito
    document.querySelector("#btn-vaciar").addEventListener("click", () => {
        vaciarCarrito()
    })

})