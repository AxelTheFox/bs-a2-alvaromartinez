import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Inscripcion } from '../../models/inscripcion.model';

@Component({
  imports: [CommonModule],
  selector: 'app-listado',
  styleUrl: './listado.css',
  templateUrl: './listado.html',
})

export class Listado {
  @Input() inscripciones: Inscripcion[] = [];
  @Output() eliminar = new EventEmitter<number>();
  eliminarInscripcion(id: number): void { this.eliminar.emit(id); }
}
