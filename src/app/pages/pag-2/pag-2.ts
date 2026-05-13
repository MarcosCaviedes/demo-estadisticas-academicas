import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumnos } from '../../services/alumnos';

@Component({
  selector: 'app-pag-2',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pag-2.html',
  styleUrl: './pag-2.css',
})
export class Pag2 implements OnInit {

  // =====================
  // 📦 DATOS
  // =====================
  alumnos: any[] = [];

  // =====================
  // 🔍 FILTROS
  // =====================
  busqueda: string = '';
  cursoSeleccionado: string = 'Limpiar';

  // =====================
  // 🎯 SELECCIÓN
  // =====================
  alumnoSeleccionado: any = null;

  constructor(private alumnosService: Alumnos) {}

  // =====================
  // 🚀 INIT
  // =====================
  ngOnInit(): void {
    this.alumnos = this.alumnosService.getAlumnos();
  }

  // =====================
  // 📚 CURSOS DINÁMICOS
  // =====================
  getCursos(): string[] {
    const cursos = this.alumnos.map(a => a.curso);
    return ['Todos', ...new Set(cursos)];
  }

  // =====================
  // 🔍 FILTRO
  // =====================
  getAlumnosFiltrados() {
     // 🚫 estado inicial → lista vacía
      if (this.cursoSeleccionado === 'Limpiar') {
        return [];
      }

      let resultado = this.alumnos;

      // 🔍 búsqueda
      if (this.busqueda && this.busqueda.trim() !== '') {
        const texto = this.busqueda.toLowerCase();

        resultado = resultado.filter(a =>
          a.nombre.toLowerCase().includes(texto) ||
          a.rut.toLowerCase().includes(texto)
        );
      }

      // 🎯 curso
      if (this.cursoSeleccionado !== 'Todos') {
        resultado = resultado.filter(a =>
          a.curso === this.cursoSeleccionado
        );
      }

      return resultado; 
  }

  // =====================
  // 🧹 LIMPIAR
  // =====================
  limpiarFiltros(): void {
      this.busqueda = '';
      this.cursoSeleccionado = 'Limpiar'; // 👈 clave
      this.alumnoSeleccionado = null; 
  }

  // =====================
  // 🎯 SELECCIONAR ALUMNO
  // =====================
  seleccionarAlumno(alumno: any): void {
    this.alumnoSeleccionado = alumno;
  }

  // =====================
  // 📊 CÁLCULOS
  // =====================

  // porcentaje
  calcularPorcentaje(nota: number): number {
    return +((nota / 7) * 100).toFixed(1);
  }

  // nivel
  obtenerNivel(nota: number): string {
    if (nota < 4) return 'Insuficiente';
    if (nota < 5) return 'Bajo';
    if (nota < 6) return 'Medio';
    if (nota < 7) return 'Destacado';
    if (nota === 7) return 'Logrado';
    return '';
  }

  // aprobación
  estaAprobado(nota: number): boolean {
    return this.calcularPorcentaje(nota) >= 57.1;
  }

} 