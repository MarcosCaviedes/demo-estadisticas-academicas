
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumnos } from '../../services/alumnos';

@Component({
  selector: 'app-pag-0',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pag-0.html',
  styleUrl: './pag-0.css',
})
export class Pag0 {

  alumnos: any[] = [];

  textoBusqueda: string ='';

  constructor(private alumnosService: Alumnos) {
    this.alumnos = this.alumnosService.getAlumnos();
  }
  
  //filtrar por nombre
  alumnosFiltrados(){
      const texto = this.textoBusqueda.trim().toLowerCase();

    if (!texto) {
      return this.alumnos;
    }

    return this.alumnos.filter(estudiante =>
      estudiante.nombre.toLowerCase().includes(texto) ||
      estudiante.rut.toLowerCase().includes(texto)
    );
  }

} 
 