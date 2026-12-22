export interface Inscripcion {
    id: number;
    nombre: string;
    apellidos: string;
    dni: string;
    correo: string;
    telefono: string;
    fechaNacimiento: string;
    curso: string;
    modalidad: 'Presencial' | 'Online';
    condiciones: boolean;
}
