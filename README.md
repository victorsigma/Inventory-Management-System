# Sistema de Inventario

Sistema de administración de inventario para almacén con control de roles, entradas, salidas e historial de movimientos.

---

## Tecnologías utilizadas

| Herramienta | Versión |
|---|---|
| IDE | Visual Studio Code |
| Java | 17 |
| Spring Boot | 4.0.6 |
| Angular | 16.2.12 |
| SQL Server | 15.0.2 |

---

## Requisitos previos

- Java 17 instalado
- Node.js instalado
- Angular CLI 16 instalado (`npm install -g @angular/cli@16`)
- SQL Server 15.0.2 instalado
- SQL Server Management Studio (SSMS)

---

## Pasos para correr la aplicación

### 1. Base de datos

1. Abrir SQL Server Management Studio
2. Ejecutar el script `Ejercicio práctico BD.sql` para crear la base de datos y las tablas
3. Crear un usuario de SQL Server con los roles `db_datareader` y `db_datawriter`

### 2. Backend (Spring Boot)

1. Abrir la carpeta `inventory` en Visual Studio Code
2. Configurar las credenciales en `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:sqlserver://localhost;database=DB_Inventory;encrypt=true;trustServerCertificate=true
spring.datasource.username=TU_USUARIO
spring.datasource.password=TU_PASSWORD
jwt.secret=TU_SECRET_BASE64
jwt.expiration=28800000
```

3. Correr la aplicación con:

```bash
./mvnw spring-boot:run
```

El backend quedará disponible en `http://localhost:8080`

### 3. Frontend (Angular)

1. Abrir la carpeta del proyecto Angular en Visual Studio Code
2. Instalar dependencias:

```bash
npm install
```

3. Correr la aplicación:

```bash
ng serve
```

La aplicación quedará disponible en `http://localhost:4200`

---

## Primeros pasos

1. Navegar a `http://localhost:4200/auth/register`
2. Crear un usuario con rol **Administrador** para gestionar el inventario
3. Crear un usuario con rol **Almacenista** para registrar salidas
4. Iniciar sesión en `http://localhost:4200/auth/login`

### Roles disponibles

| idRol | Rol | Acceso |
|---|---|---|
| 1 | Administrador | Inventario, entradas, historial |
| 2 | Almacenista | Salidas de productos |

---

## Estructura del proyecto

```
inventory/          → Backend Spring Boot
├── src/main/java/com/victor/inventory/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   ├── dto/
│   ├── exception/
│   └── security/

inventory-frontend/ → Frontend Angular 16
├── src/app/
│   ├── core/
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── inventario/
│   │   ├── salidas/
│   │   └── historial/
│   ├── shared/
│   └── models/
```

---

## Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/auth/login` | Iniciar sesión |
| POST | `/auth/registro` | Registrar usuario |
| GET | `/productos` | Listar productos |
| POST | `/productos` | Agregar producto |
| POST | `/productos/entrada` | Entrada de inventario |
| POST | `/productos/salida` | Salida de inventario |
| PUT | `/productos/{id}/estatus` | Cambiar estatus |
| GET | `/historial` | Ver historial |
| GET | `/historial/filtro?tipo=entrada` | Filtrar historial |
