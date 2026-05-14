export interface LoginRequest {
    correo: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    nombre: string;
    rol: string;
}

export interface CreateUser {
    nombre: string,
    password: string,
    correo: string,
    idRol: number
}