import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { Inscripcion } from '../../models/inscripcion.model';

// VALIDADOR PERSONALIZADO DEL DNI
function validarDni(control: AbstractControl): ValidationErrors | null {
  const dni = String(control.value ?? '').toUpperCase();
  if (!dni) return null;
  const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
  if (!/^[0-9]{8}[A-Z]$/.test(dni)) return { dniInvalido: true };
  const numero = parseInt(dni.substring(0, 8), 10);
  const letraCorrecta = letras[numero % 23];
  return dni[8] === letraCorrecta ? null : { dniInvalido: true };
}

// VALIDADOR PERSONALIZADO DE EDAD
function validarEdad(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const partes = String(control.value).split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return { edadInvalida: true };
  const [any, mes, dia] = partes;
  const nacimiento = new Date(any, mes - 1, dia);

  // Comprobar que la fecha existe realmente
  if (nacimiento.getFullYear() !== any || nacimiento.getMonth() !== mes - 1 || nacimiento.getDate() !== dia) { return { edadInvalida: true }; }
  const hoy = new Date();
  let edad = hoy.getFullYear() - any;
  const noHaCumplidoAnios = hoy.getMonth() < mes - 1 || (hoy.getMonth() === mes - 1 && hoy.getDate() < dia);
  if (noHaCumplidoAnios) edad--;
  return edad > 16 ? null : { edadInvalida: true };
}

@Component({ selector: 'app-formulario', standalone: true, imports: [CommonModule, ReactiveFormsModule], templateUrl: './formulario.html', styleUrl: './formulario.css' })
export class Formulario {
  @Output() inscripcionCreada = new EventEmitter<Inscripcion>();
  formulario = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    apellidos: new FormControl('', [Validators.required]),
    dni: new FormControl('', [Validators.required, validarDni]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]),
    fechaNacimiento: new FormControl('', [Validators.required, validarEdad]),
    curso: new FormControl('', [Validators.required]),
    modalidad: new FormControl('', [Validators.required]),
    condiciones: new FormControl(false, [Validators.requiredTrue])
  });

  // COMPROBAR SI UN CAMPO ES INVÁLIDO
  campoInvalido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.invalid && control.touched;
  }

  // COMPROBAR SI UN CAMPO ES VÁLIDO
  campoValido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!control && control.valid && control.touched;
  }

  // ENVIAR FORMULARIO
  enviarFormulario(): void {

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const datos = this.formulario.getRawValue();
    const inscripcion: Inscripcion = {
      id: Date.now(),
      nombre: datos.nombre!,
      apellidos: datos.apellidos!,
      dni: datos.dni!.toUpperCase(),
      correo: datos.correo!,
      telefono: datos.telefono!,
      fechaNacimiento: datos.fechaNacimiento!,
      curso: datos.curso!,
      modalidad: datos.modalidad as 'Presencial' | 'Online',
      condiciones: datos.condiciones!
    };
    this.inscripcionCreada.emit(inscripcion);
  }
}
