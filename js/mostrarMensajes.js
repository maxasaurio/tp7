const mostrarMensaje = (mensaje, esError = false) => {
    const contenedorMensajes = document.querySelector(".mensajes")
    contenedorMensajes.style.display = 'block';
    contenedorMensajes.innerHTML = mensaje;
    contenedorMensajes.style.backgroundColor = esError ? "crimson" : "";
    contenedorMensajes.style.color = esError ? "white" : "";
    setTimeout(() => {contenedorMensajes.style.display = 'none';}, 2000)
}