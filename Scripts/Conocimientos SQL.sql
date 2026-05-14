--1.1) Describe el funcionamiento general de la sentencia JOIN.
-- Se usa para combinar 2 o más tablas con una columna que las relacione.

--1.2) ¿Cuáles son los tipos de JOIN y cuál es el funcionamiento de los mismos?
-- INNER JOIN: Devuelve solo las filas que tenga coincidencia en las 2 tablas.
-- LEFT JOIN: Devuelve todas las filas de la tabla izquierda y las filas con coincidencias en la tabla derecha.
-- RIGHT JOIN:  Devuelve todas las filas de la tabla derecha y las filas con coincidencias en la tabla izquierda.
-- FULL JOIN: Devuelve todas las filas de ambas tablas, independientemente de si tienen coincidencia o no.


--1.3) ¿Cuál el funcionamiento general de los TRIGGER y qué propósito tienen?
-- Se ejecutan automáticamente cuando ocurre un evento específico (INSERT, UPDATE o DELETE) en una tabla.
-- Esto se usa para interceptar modificaciones en los datos y hacer tareas relacionadas , como registrar cambios o validar información.

--1.4) ¿Qué es y para qué sirve un STORED PROCEDURE?
-- Son instruciones SQL agrupadas que se guardan en el servidor para ser reutilizadas.
-- Sirven para guardar grupos de instrucciones y no escribirlas a cada rato.


CREATE DATABASE DB_Prueba
GO

USE DB_Prueba
GO

--Considerando que las siguientes tablas:

CREATE TABLE productos (
	idProducto INT PRIMARY KEY,
	nombre VARCHAR(40),
	precio DECIMAL(16,2)
)
GO

CREATE TABLE ventas (
	idVenta INT PRIMARY KEY,
	idProducto INT FOREIGN KEY (idProducto) REFERENCES productos(idProducto),
	cantidad INT
)
GO

--Tienen los siguientes datos insertados:

INSERT INTO productos (idProducto, nombre, precio)
VALUES (1, 'LAPTOP', 3000.00),
(2, 'PC', 4000.00),
(3, 'MOUSE', 100.00),
(4, 'TECLADO', 150.00),
(5, 'MONITOR', 2000.00),
(6, 'MICROFONO', 350.00),
(7, 'AUDIFONOS', 450.00)
GO

INSERT INTO ventas (idVenta, idProducto, cantidad)
VALUES (1, 5, 8),
(2, 1, 15),
(3, 6, 13),
(4, 6, 4),
(5, 2, 3),
(6, 5, 1),
(7, 4, 5),
(8, 2, 5),
(9, 6, 2),
(10, 1, 8)
GO

--Hacer las consultas necesarias para:

--1.5) Traer todos los productos que tengan una venta.
SELECT p.idProducto, p.nombre, p.precio
FROM productos AS p INNER JOIN ventas AS v
ON p.idProducto = v.idProducto
GROUP BY p.idProducto, p.nombre, p.precio
ORDER BY p.idProducto
GO

--1.6) Traer todos los productos que tengan ventas y la cantidad total de productos vendidos.
SELECT p.idProducto, p.nombre, p.precio, SUM(v.cantidad) AS totalVendido
FROM productos AS p INNER JOIN ventas AS v
ON p.idProducto = v.idProducto
GROUP BY p.idProducto, p.nombre, p.precio
ORDER BY p.idProducto
GO

--1.7) Traer todos los productos (independientemente de si tienen ventas o no) y la suma total ($) vendida por producto.
SELECT p.idProducto, p.nombre, ISNULL(SUM(v.cantidad * p.precio), 0) AS totalDinero
FROM productos AS p LEFT JOIN ventas AS v 
ON p.idProducto = v.idProducto
GROUP BY p.idProducto, p.nombre, p.precio
ORDER BY p.idProducto;
GO