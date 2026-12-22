import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Formulario } from './components/formulario/formulario';
import { Listado } from './components/listado/listado';
import { Inscripcion } from './models/inscripcion.model';
import { InscripcionService } from './services/inscripcion.service';

@Component({
  imports: [CommonModule, Formulario, Listado],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  inscripciones: Inscripcion[] = [];
  inscripcionPendiente: Inscripcion | null = null;
  mostrarModal = false;
  mostrarAlerta = false;
  constructor(private inscripcionService: InscripcionService) { this.actualizarInscripciones(); }
  // ACTUALIZAR LISTADO
  actualizarInscripciones(): void { this.inscripciones = [...this.inscripciones = this.inscripcionService.obtenerInscripciones()]; }
  // RECIBIR DATOS DEL FORMULARIO
  recibirInscripcion(inscripcion: Inscripcion): void { this.inscripcionPendiente = inscripcion; this.mostrarModal = true }
  // CONFIRMAR INSCRIPCIÓN
  confirmarInscripcion(): void {
    if (!this.inscripcionPendiente) return;
    this.inscripcionService.agregarInscripcion(this.inscripcionPendiente);
    this.actualizarInscripciones();
    this.mostrarModal = false;
    this.mostrarAlerta = true;
    this.inscripcionPendiente = null;
  }
  // CERRAR MODAL
  cerrarModal(): void { this.mostrarModal = false; this.inscripcionPendiente = null; }
  // ELIMINAR INSCRIPCIÓN
  eliminarInscripcion(id: number): void { this.inscripcionService.eliminarInscripcion(id); this.actualizarInscripciones(); }
}
