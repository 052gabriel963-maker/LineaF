export interface Persona {
    idPersona?: number; // Opcional porque la DB lo genera
    nombre: string;
    apellidos: string;
    numeroCelular: number;
    numeroCI: string;
    pais: string;
    ciudad: string;
}