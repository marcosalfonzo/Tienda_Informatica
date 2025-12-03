const boton = document.getElementById("boton-enviar");
const tipo = document.getElementById("tipo");
const modelo = document.getElementById("modelo");
const marca = document.getElementById("marca");
const precio = document.getElementById("precio");
const capacidad = document.getElementById("capacidad");
const stock = document.getElementById("stock");


window.addEventListener("DOMContentLoaded", _ =>{
    boton.addEventListener("click", agregarProducto)
})

async function agregarProducto() {
    const producto = {
        tipo: parseInt(tipo.value),
        modelo: modelo.value,
        marca: parseInt(marca.value),
        precio: parseFloat(precio.value),
        capacidad: capacidad.value,
        stock: parseInt(stock.value)
    };

    try {
        const respuesta = await fetch('http://localhost:7050/productos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(producto)
        });

        const datos = await respuesta.json();
        if (datos.ok) {
            console.log("Producto agregado con éxito");
            window.location.href = './index.html';
        } else {
            console.error("Error en respuesta del servidor:", datos);
        }
    } catch (error) {
        console.error("💥 Error al enviar producto:", error);
    }
}