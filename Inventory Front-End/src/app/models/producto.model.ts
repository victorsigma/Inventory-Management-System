export interface Producto {
    idProducto: number;
    nombre: string;
    cantidad: number;
    estatus: boolean;
}

export interface ProductoRequest {
    nombre: string;
}

export interface MovimientoRequest {
    idProducto: number;
    cantidad: number;
}