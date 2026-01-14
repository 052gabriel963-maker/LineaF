export interface Usuario {
    idUsuario?: number;
    nombreUsuario: string;
    contrasenia: string;
    idControl: number;
    // Esta línea es la que falta y está rompiendo todo:
    control?: any; 
}