import { Persona } from './persona.model';

export interface Chofer extends Persona {
    // Al extender de Persona, Chofer ya tiene nombre, apellido e idPersona
    hojasRuta?: any[]; 
}