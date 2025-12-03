// BOTON DE BUSQUEDA, INPUT BUSCAR Y CONTENEDOR DE RESULTADOS
const boton = document.getElementById("boton");
const buscador = document.getElementById("buscador");
const resultados = document.getElementById("resultado");

//ATRIVUTOS
const id = document.getElementById("id");
const tipo = document.getElementById("tipo");
const modelo = document.getElementById("modelo");
const marca = document.getElementById("marca");
const precio = document.getElementById("precio");
const capacidad = document.getElementById("capacidad");
const stock = document.getElementById("stock");

// BOTONES PUT Y DELETE
const botonEliminar = document.getElementById("eliminar");
const botonModificar = document.getElementById("modificar");



'use strict';
//EVENTO  DE CLICK QUE EJECUTA UNA FUNCION PARA MOSTRAR UN PRODUCTO
boton.addEventListener("click",async function mostrarProducto(){

        const resultado = await fetch('http://localhost:7050/productos');
        const datos = await resultado.json();
        console.log(datos);

         let idBuscado = buscador.value;
        console.log("resultado de busqueda: " + idBuscado);
         
        let indicador = false;

        for(let i =0; i < datos.length; i++){
            if(parseInt(datos[i].id) === parseInt(idBuscado)){
            
                id.textContent = datos[i].id;
                tipo.textContent = datos[i].tipo;
                modelo.textContent = datos[i].modelo;
                marca.textContent = datos[i].marca;
                precio.textContent = datos[i].precio;
                capacidad.textContent = datos[i].capacidad;
                stock.textContent = datos[i].stock;

                indicador = true;
            }

        }
        if(!indicador){
            alert("NO SE ENCONTRO EL PRODUCTO");
        }

})



botonEliminar.addEventListener("click", async function eliminarProducto(){

        const idEliminar = parseInt(id.textContent);
        console.log("Eliminar producto en URL:", `http://localhost:7050/producto/${idEliminar}`);
            
        if(!idEliminar){
            alert("No hay un producto seleccionado para eliminar.");
            return;
        }

        const response = await fetch(
        `http://localhost:7050/producto/${idEliminar}`, {  
        method: 'DELETE', 
        headers: {
            'Content-Type': 'application/json',
        },
        });

    if (response.ok) {  // si status está en rango 200-299
        const datos = await response.json();
        alert("PRODUCTO ELIMINADO");

        id.textContent = "";
        tipo.textContent = "";
        modelo.textContent = "";
        marca.textContent = "";
        precio.textContent = "";
        capacidad.textContent = "";
        stock.textContent = "";
        buscador.value = "";
    } else {
        alert("Error al eliminar el producto");
    }
});



const modificarBtn = document.getElementById("modificar");
const eliminarBtn = document.getElementById("eliminar");

const idElem = document.getElementById("id");
const tipoElem = document.getElementById("tipo");
const modeloElem = document.getElementById("modelo");
const marcaElem = document.getElementById("marca");
const precioElem = document.getElementById("precio");
const capacidadElem = document.getElementById("capacidad");
const stockElem = document.getElementById("stock");

let editando = false;

modificarBtn.addEventListener("click", () => {
    if (!editando) {
        // Cambiar a modo edición: reemplazar textos por inputs
        editando = true;
        modificarBtn.textContent = "GUARDAR";

        tipoElem.innerHTML = `<input type="text" id="inputTipo" value="${tipoElem.textContent.trim()}" placeHolder= "tipo">`;
        modeloElem.innerHTML = `<input type="text" id="inputModelo" value="${modeloElem.textContent.trim()}">`;
        marcaElem.innerHTML = `<input type="text" id="inputMarca" value="${marcaElem.textContent.trim()}">`;
        precioElem.innerHTML = `<input type="number" step="0.01" id="inputPrecio" value="${precioElem.textContent.trim()}">`;
        capacidadElem.innerHTML = `<input type="text" id="inputCapacidad" value="${capacidadElem.textContent.trim()}">`;
        stockElem.innerHTML = `<input type="number" id="inputStock" value="${stockElem.textContent.trim()}">`;
    } else {
        // Guardar cambios y enviar PUT
        const productoId = parseInt(idElem.textContent);
        if (!productoId) {
            alert("No hay producto seleccionado.");
            return;
        }

        const datosActualizados = {
            tipo: parseInt(document.getElementById("inputTipo").value),
            modelo: document.getElementById("inputModelo").value,
            marca: parseInt(document.getElementById("inputMarca").value),
            precio: parseFloat(document.getElementById("inputPrecio").value),
            capacidad: document.getElementById("inputCapacidad").value,
            stock: parseInt(document.getElementById("inputStock").value),
        };

        fetch(`http://localhost:7050/productos/${productoId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(datosActualizados),
        })
        .then(response => response.json())
        .then(data => {
            if (data.actualizado) {
                alert("Producto actualizado correctamente");

                // Volver a modo lectura
                editando = false;
                modificarBtn.textContent = "MODIFICAR";

                tipoElem.textContent = datosActualizados.tipo;
                modeloElem.textContent = datosActualizados.modelo;
                marcaElem.textContent = datosActualizados.marca;
                precioElem.textContent = datosActualizados.precio;
                capacidadElem.textContent = datosActualizados.capacidad;
                stockElem.textContent = datosActualizados.stock;
            } else {
                alert("No se pudo actualizar el producto");
            }
        })
        .catch(error => {
            console.error("Error al actualizar:", error);
            alert("Error al actualizar producto");
        });
    }
});

            
    
