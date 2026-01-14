export interface HojaRuta {
  idHoja?: number;        // El ? significa que es opcional (el servidor lo genera)
  fechaRegistro: Date;
  monto: number;
  idUsuario: number;
  idChofer: number;

  // Estas propiedades sirven para mostrar datos en la LISTA
  usuario?: {
    nombreUsuario: string;
  };
  chofer?: {
    nombre: string;
    apellidos: string;
    numeroCI: string;
  };
}