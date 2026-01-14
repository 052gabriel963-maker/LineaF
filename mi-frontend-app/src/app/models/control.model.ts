import { Persona } from './persona.model';

export interface Control extends Persona {
    // Hereda nombre, apellidos, numeroCI, numeroCelular, pais, ciudad
    usuarios?: any[]; // Relación: Un Control tiene muchos Usuarios
}