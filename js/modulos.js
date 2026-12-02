//este archivo contiene todas las funciones en la que intervienen los datos
//funciones que efectivamente desarrollan el CRUD (Create, read, update, delete) de los datos involucrados
//en este caso los productos almacenados en MockAPI y el carrito en el localStorage

const API_URL = "https://6a73b2ae15e0453fe1b424e6.mockapi.io/productos"

// lista de productos cargada desde MockAPI
let productos = []

// 1. cargar todos los registros (GET)
const obtenerProductos = () => {
    fetch(API_URL, {
        method: 'GET',
        headers: { 'content-type': 'application/json' },
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`Error ${res.status}`)
        }
        return res.json()
    })
    .then(items => {
        productos = items
        mostrarProductos(productos)
    })
    .catch(error => {
        console.error('Error fetching productos:', error)
        mostrarMensaje("Error al cargar los productos")
    })
}

//funcion Listado de todos los registros de Productos
//si recibe una lista (resultado de una busqueda) muestra esa, sino muestra todos los cargados
const mostrarProductos = (lista = productos) => {
    let contenedorProductos = document.querySelector('#listadoProductos')
    contenedorProductos.innerHTML = ''

    lista.forEach(p => {
        contenedorProductos.innerHTML += `<div class="producto">
            <div class="info">
                <p>Nombre: ${p.nombre}</p>
                <p>Precio: $${p.precio}</p>
                <p>Seccion: ${p.seccion}</p>
            </div>
            <div class="botones">
                <button class="btn-agregar-carrito" onclick="agregarAlCarrito('${p.id}')">Agregar al carrito</button>
                <button class="btn-modificar" onclick="mostrarFormModificar('${p.id}')">Modificar</button>
                <button class="btn-eliminar" onclick="eliminarProducto('${p.id}')">Eliminar</button>
            </div>
        </div>`
    })
}

// 3. crear nuevo registro (POST)
const agregarProducto = (nuevoProducto) => {
    fetch(API_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(nuevoProducto)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`Error ${res.status}`)
        }
        return res.json()
    })
    .then(producto => {
        console.log('Producto creado:', producto)
        mostrarMensaje("nuevo producto agregado")
        obtenerProductos()
    })
    .catch(error => {
        console.error('Error al crear producto:', error)
        mostrarMensaje("Error al agregar el producto")
    })
}

// Filtros: buscar Productos por nombre y/o seccion
const buscarProducto = (productoABuscar) => {
    const url = new URL(API_URL)
    if (productoABuscar.nombreABuscar.trim() !== "") {
        url.searchParams.append('nombre', productoABuscar.nombreABuscar.trim())
    }
    if (productoABuscar.seccionABuscar.trim() !== "") {
        url.searchParams.append('seccion', productoABuscar.seccionABuscar.trim())
    }

    fetch(url, {
        method: 'GET',
        headers: { 'content-type': 'application/json' },
    })
    .then(res => {
        // MockAPI suele responder 404 cuando el filtro no encuentra nada
        if (res.status === 404) {
            return []
        }
        if (!res.ok) {
            throw new Error(`Error ${res.status}`)
        }
        return res.json()
    })
    .then(productosEncontrados => {
        console.log(productosEncontrados)
        mostrarProductos(productosEncontrados)
    })
    .catch(error => {
        console.error('Error fetching productos:', error)
        mostrarMensaje("Error al buscar productos")
    })
}

// 5. eliminar un registro a base de un id (DELETE)
const eliminarProducto = (id) => {
    if (confirm("Seguro desea eliminar?")) {
        fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: { 'content-type': 'application/json' },
        })
        .then(res => {
            if (!res.ok) {
                throw new Error(`Error ${res.status}`)
            }
            return res.json()
        })
        .then(producto => {
            console.log(`${producto.id} registro eliminado`)

            // Si el producto estaba en el carrito, tambien lo eliminamos
            let carrito = JSON.parse(localStorage.getItem("carrito")) || []
            carrito = carrito.filter(p => p.id != id)
            localStorage.setItem("carrito", JSON.stringify(carrito))

            obtenerProductos()
            mostrarCarrito()
            mostrarMensaje('registro eliminado')
        })
        .catch(error => {
            console.error('Error al eliminar producto:', error)
            mostrarMensaje("Error al eliminar el producto")
        })
    }
}

// 2. obtener un registro a base de un id (GET por id)
//funcion intermedia para modificar datos, carga datos guardados de un producto en el formulario y lo muestra
const mostrarFormModificar = (id) => {
    fetch(`${API_URL}/${id}`, {
        method: 'GET',
        headers: { 'content-type': 'application/json' },
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`Error ${res.status}`)
        }
        return res.json()
    })
    .then(producto => {
        document.querySelector('#form-modificar').innerHTML = `
            <div class="cerrar"><button type="button" class="btn-cerrar-formModif" onclick="document.querySelector('#form-modificar').style.display='none'">X</button></div>
            <h3>Modificar datos del producto ${producto.nombre}</h3>
            <p> Ingresar nombre, precio y/o seccion a modificar </p>
            <input type="hidden" name="idProducto" value="${producto.id}">
            <input type="text" name="nombre" value="${producto.nombre}" required>
            <input type="number" name="precio" value="${producto.precio}" required>
            <input type="text" name="seccion" value="${producto.seccion}" required>
            <input type="submit" value="Modificar">
        `
        document.querySelector('#form-modificar').style.display = 'block'
    })
    .catch(error => {
        console.error('Error fetching producto:', error)
        mostrarMensaje("Error al obtener los datos del producto")
    })
}

// 4. actualizar un registro (PUT)
const modificarProducto = (nuevosDatos) => {
    const datosActualizados = {
        nombre: nuevosDatos.nombreAModif,
        precio: nuevosDatos.precioAModif,
        seccion: nuevosDatos.seccionAModif
    }

    fetch(`${API_URL}/${nuevosDatos.id}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(datosActualizados)
    })
    .then(res => {
        if (!res.ok) {
            throw new Error(`Error ${res.status}`)
        }
        return res.json()
    })
    .then(producto => {
        console.log('registro actualizado:', producto)

        // Actualizar tambien en el carrito si ya estaba agregado
        let carrito = JSON.parse(localStorage.getItem("carrito")) || []
        const enCarrito = carrito.find(p => p.id == nuevosDatos.id)
        if (enCarrito) {
            enCarrito.nombre = producto.nombre
            enCarrito.precio = producto.precio
            enCarrito.seccion = producto.seccion
            localStorage.setItem("carrito", JSON.stringify(carrito))
            mostrarCarrito()
        }

        obtenerProductos()
        mostrarMensaje("Registro actualizado")
    })
    .catch(error => {
        console.error('Error al actualizar producto:', error)
        mostrarMensaje("Error al actualizar el producto")
    })
}

//=========================================
// CARRITO DE COMPRAS (LOCALSTORAGE) - igual que en el TP5
//=========================================

//funcion agregar un producto al carrito (si ya esta, suma la cantidad)
const agregarAlCarrito = (id) => {
    const producto = productos.find(p => p.id == id)
    if (!producto) return

    let carrito = JSON.parse(localStorage.getItem("carrito")) || []
    const existe = carrito.find(p => p.id == id)

    if (existe) {
        existe.cantidad++
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            seccion: producto.seccion,
            cantidad: 1
        })
    }

    localStorage.setItem("carrito", JSON.stringify(carrito))
    mostrarMensaje("Producto agregado al carrito")
    mostrarCarrito()
}

//funcion listado del carrito y total
const mostrarCarrito = () => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || []
    const contenedor = document.querySelector("#listadoCarrito")
    contenedor.innerHTML = ""

    let total = 0

    if (carrito.length === 0) {
        contenedor.innerHTML = "<p>El carrito esta vacio.</p>"
    }

    carrito.forEach(p => {
        total += p.precio * p.cantidad

        contenedor.innerHTML += `<div class="itemCarrito">
            <div>
                <p><b>${p.nombre}</b></p>
                <p>$${p.precio} x ${p.cantidad}</p>
            </div>
            <button onclick="eliminarDelCarrito(${p.id})">Eliminar</button>
        </div>`
    })

    document.querySelector("#total").textContent = "Total: $" + total
}

//funcion eliminar un producto del carrito
const eliminarDelCarrito = (id) => {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || []
    carrito = carrito.filter(p => p.id != id)
    localStorage.setItem("carrito", JSON.stringify(carrito))
    mostrarMensaje("Producto eliminado del carrito")
    mostrarCarrito()
}

//funcion vaciar el carrito
const vaciarCarrito = () => {
    localStorage.setItem("carrito", JSON.stringify([]))
    mostrarMensaje("Carrito vaciado")
    mostrarCarrito()
}