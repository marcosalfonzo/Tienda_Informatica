'use strict';

import express from "express";
import cors from "cors";
import path from 'path';
import { fileURLToPath } from 'url';
import { Database } from '@sqlitecloud/drivers';

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("sqlitecloud://czva3omfnz.g2.sqlite.cloud:8860/my-database?apikey=9xdFT90hPtKbKD3fChiQ4vosJ3fplSEWiWMb0MZV6zA");


// RECUPERA TODA LA LISTA DE PRODUCTOS
async function consulta() {

        const result = await db.sql("SELECT producto.id, producto.modelo, producto.precio, producto.capacidad, producto.stock, tipo.nombre AS tipo, marca.nombre AS marca FROM producto JOIN tipo ON producto.tipo_id = tipo.id JOIN marca ON producto.marca_id = marca.id;");

        return result;
}

// METODOS GET, POST, DELETE Y PUT
app.get("/productos", mostrarProductos);
app.get("/producto/:id", mostrarProducto);
app.delete("/producto/:id", eliminarProducto);
app.post("/productos", agregarProducto)

// FUNCION PARA RECUPERAR TODOS LOS PRODUCTOS DE LA BASE DE DATOS
async function mostrarProductos(req, res){
    let produc = await consulta();
    res.send(produc);
}

// FUNCION PARA ENCONTRAR UN PRODUCTO POR ID
async function mostrarProducto(req, res){
    const productoId = parseInt(req.params.id);
    let produc = await consulta();
    const producto = produc.filter(p => p.id === productoId);
    res.send(producto[0]);
}


//CREA UN NUEVO PRODUCTO 
async function agregarProducto(req, res) {
    try {
        const { tipo, modelo, marca, precio, capacidad, stock } = req.body;

        console.log("Datos recibidos:", req.body);

        await db.run(
            `INSERT INTO producto (modelo, precio, capacidad, stock, tipo_id, marca_id)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [modelo, precio, capacidad, stock, tipo, marca]
        );

        res.status(201).json({ ok: true, mensaje: "Producto agregado correctamente" });

    } catch (error) {
        console.error("Error en el servidor al agregar producto:", error);
        res.status(500).json({ ok: false, mensaje: "Error al agregar producto" });
    }
}



//ELIMINA EL PRODUCTO DE LA PETICION DELETE
async function eliminarProducto(req, res) {

    const productoId = parseInt(req.params.id);
    console.log("se intenta eliminar el producto de id:", productoId);

    try {
        await db.run(`DELETE FROM producto WHERE id = ?`, [productoId]);
        res.json({ eliminado: true });
    } catch (error) {
        console.error("Error al eliminar:", error);
        res.status(500).json({ error: "Error al eliminar producto" });
    }
}




// Servir archivos estáticos (como CSS, JS, imágenes)
app.use(express.static(path.join(__dirname, "../FRONTEND")));


// MANDAN SU RESPECTIVO HTML A CADA URL
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../FRONTEND/index.html"));
});

//busco esta direccion y como respuesta me mustra el archivo html
app.get("/stock", (req, res) => {
    res.sendFile(path.join(__dirname, "../FRONTEND/stock.html"));
});

app.get("/agregar", (req, res) => {
    res.sendFile(path.join(__dirname, "../FRONTEND/agregar.html"));
});


// INDICA ERROR SI LA RUTA NO ES VALIDA O ENCONTRADA
app.use((req, res) => {
    res.status(404).json({ mensaje: "Ruta no encontrada" });
});


// inicia el servidor en el puerto 7050
app.listen(7050, () => console.log("SERVIDOR ESCUCHANDO EN EL PUERTO 7050"));







  
/*app.put("/productos/:id", async (req, res) => {
  const productoId = parseInt(req.params.id);
  const { tipo, modelo, marca, precio, capacidad, stock } = req.body;

  console.log("Actualizar producto ID:", productoId, "con datos:", req.body);

  try {
    await db.run(
      `UPDATE producto
       SET tipo_id = ?, modelo = ?, marca_id = ?, precio = ?, capacidad = ?, stock = ?
       WHERE id = ?`,
      [tipo, modelo, marca, precio, capacidad, stock, productoId]
    );

    res.json({ actualizado: true, mensaje: "Producto actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ actualizado: false, mensaje: "Error al actualizar producto" });
  }
});*/