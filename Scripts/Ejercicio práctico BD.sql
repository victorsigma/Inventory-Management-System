CREATE DATABASE DB_Inventory
GO

USE DB_Inventory
GO

CREATE TABLE roles (
	--idRol INT(2)
	idRol INT IDENTITY(1,1) PRIMARY KEY,
	nombre VARCHAR(15)
)
GO

CREATE TABLE usuarios (
	--idUsuario INT(6)
	idUsuario INT IDENTITY(1,1) PRIMARY KEY,
	nombre VARCHAR(100),
	correo VARCHAR(50),
	password VARCHAR(255),
	--idRol INT(2)
	idRol INT FOREIGN KEY (idRol) REFERENCES roles(idRol),
	--estatus INT(1)
	estatus BIT
)
GO

CREATE TABLE productos (
	--idProducto INT(6)
	idProducto INT IDENTITY(1,1) PRIMARY KEY,
	nombre VARCHAR(100),
	--cantidad INT(6)
	cantidad INT,
	--estatus INT(1)
	estatus BIT
)
GO

CREATE TABLE historial (
	--idHistorial INT(6)
	idHistorial INT IDENTITY(1,1) PRIMARY KEY,
	--idProducto INT(6)
	idProducto INT FOREIGN KEY (idProducto) REFERENCES productos(idProducto),
	--idUsuario INT(6)
	idUsuario INT FOREIGN KEY (idUsuario) REFERENCES usuarios(idUsuario),
	tipo VARCHAR(15),
	--cantidad INT(6)
	cantidad INT,
	--fecha DATETIME
	fecha DATETIME2
)
GO

INSERT INTO roles (nombre)
VALUES ('Administrador'),
('Almacenista')