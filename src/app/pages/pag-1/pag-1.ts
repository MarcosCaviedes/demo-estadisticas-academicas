import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumnos } from '../../services/alumnos';
import { Chart } from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';

Chart.register(ChartDataLabels);

interface Alumno {
  rut: string;
  nombre: string;
  genero: string;
  curso: string;
  edad: number;
  prueba: string;
  calificacion: number;
}

@Component({
  selector: 'app-pag-1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pag-1.html',
  styleUrl: './pag-1.css',
})
export class Pag1 implements AfterViewInit, OnInit {

  alumnos: Alumno[] = [];
  niveles: any[] = [];

  nivelSeleccionado: string = 'General';
  cursoSeleccionado: string = 'Todos';

  // 🔥 NUEVO FILTRO ESTADÍSTICAS ACADÉMICAS
  cursoAcademicoSeleccionado: string = 'Todos';

  mostrarGraficoPersonas = false;
  mostrarGraficoNotas = false;
  mostrarLista = false;

  graficoGeneroChart: any;
  graficoNotasChart: any;

  constructor(private alumnosService: Alumnos) {}

  ngOnInit() {
    this.alumnos = this.alumnosService.getAlumnos();
    this.generarNiveles();
  }

  ngAfterViewInit() {}

  // =====================
  // ESTADÍSTICAS
  // =====================

  totalAlumnos() { return this.alumnos.length; }

  totalHombres() {
    return this.alumnos.filter(a => a.genero === 'Masculino').length;
  }

  totalMujeres() {
    return this.alumnos.filter(a => a.genero === 'Femenino').length;
  }

  promedioEdad() {
    const suma = this.alumnos.reduce((acc, a) => acc + a.edad, 0);
    return +(suma / this.alumnos.length).toFixed(1);
  }

  promedioNotas() {
    const lista = this.getAlumnosFiltradosNotas();
    const suma = lista.reduce((acc, a) => acc + a.calificacion, 0);
    return lista.length ? +(suma / lista.length).toFixed(1) : 0;
  }

  notaMaxima() {
    const lista = this.getAlumnosFiltradosNotas();
    return Math.max(...lista.map(a => a.calificacion));
  }

  notaMinima() {
    const lista = this.getAlumnosFiltradosNotas();
    return Math.min(...lista.map(a => a.calificacion));
  }

  // =====================
  // CURSOS
  // =====================

  getCursos(): string[] {
    const cursos = this.alumnos.map(a => a.curso);
    return [...new Set(cursos)];
  }

  // =====================
  // FILTRO NOTAS (🔥 NUEVO)
  // =====================

  getAlumnosFiltradosNotas(): Alumno[] {
    if (this.cursoAcademicoSeleccionado === 'Todos') {
      return this.alumnos;
    }

    return this.alumnos.filter(
      a => a.curso === this.cursoAcademicoSeleccionado
    );
  }

  actualizarGraficoNotas() {
    if (this.mostrarGraficoNotas) {
      this.crearGraficoNotas();
    }
  }

  // =====================
  // NIVELES
  // =====================

  generarNiveles() {
    this.niveles = [
      { nombre: 'Insuficiente', alumnos: this.alumnos.filter(a => a.calificacion < 4) },
      { nombre: 'Bajo', alumnos: this.alumnos.filter(a => a.calificacion >= 4 && a.calificacion < 5) },
      { nombre: 'Medio', alumnos: this.alumnos.filter(a => a.calificacion >= 5 && a.calificacion < 6) },
      { nombre: 'Destacado', alumnos: this.alumnos.filter(a => a.calificacion >= 6 && a.calificacion < 7) },
      { nombre: 'Logrado', alumnos: this.alumnos.filter(a => a.calificacion === 7) }
    ];
  }

  getAlumnosNivelSeleccionado(): Alumno[] {

    let resultado: Alumno[] = [];

    if (this.nivelSeleccionado === 'General') {
      resultado = this.alumnos;
    } else {
      const nivel = this.niveles.find(n => n.nombre === this.nivelSeleccionado);
      resultado = nivel ? nivel.alumnos : [];
    }

    if (this.cursoSeleccionado !== 'Todos') {
      resultado = resultado.filter(a => a.curso === this.cursoSeleccionado);
    }

    return resultado;
  }

  // =====================
  // GRÁFICOS
  // =====================

  crearGraficoGenero() {
    const hombres = this.totalHombres();
    const mujeres = this.totalMujeres();

    if (this.graficoGeneroChart) {
      this.graficoGeneroChart.destroy();
    }

    this.graficoGeneroChart = new Chart("graficoGenero", {
      type: 'pie',
      data: {
        labels: ['Hombres', 'Mujeres'],
        datasets: [{
          data: [hombres, mujeres],
          backgroundColor: ['#1e4fa3', '#ff6384']
        }]
      }
    });
  }

  crearGraficoNotas() {

    const alumnosFiltrados = this.getAlumnosFiltradosNotas();

    const nivelesFiltrados = [
      { nombre: 'Insuficiente', alumnos: alumnosFiltrados.filter(a => a.calificacion < 4) },
      { nombre: 'Bajo', alumnos: alumnosFiltrados.filter(a => a.calificacion >= 4 && a.calificacion < 5) },
      { nombre: 'Medio', alumnos: alumnosFiltrados.filter(a => a.calificacion >= 5 && a.calificacion < 6) },
      { nombre: 'Destacado', alumnos: alumnosFiltrados.filter(a => a.calificacion >= 6 && a.calificacion < 7) },
      { nombre: 'Logrado', alumnos: alumnosFiltrados.filter(a => a.calificacion === 7) }
    ];

    const data = nivelesFiltrados.map(n => n.alumnos.length);

    if (this.graficoNotasChart) {
      this.graficoNotasChart.destroy();
    }

    this.graficoNotasChart = new Chart("graficoNotas", {
      type: 'bar',
      data: {
        labels: nivelesFiltrados.map(n => n.nombre),
        datasets: [{
          data: data,
          backgroundColor: ['#f44336','#ff9800','#ffc107','#4caf50','#1e4fa3']
        }]
      }
    });
  }

  // =====================
  // TOGGLES
  // =====================

  togglePersonas() {
    this.mostrarGraficoPersonas = !this.mostrarGraficoPersonas;
    if (this.mostrarGraficoPersonas) {
      setTimeout(() => this.crearGraficoGenero(), 0);
    }
  }

  toggleNotas() {
    this.mostrarGraficoNotas = !this.mostrarGraficoNotas;
    if (this.mostrarGraficoNotas) {
      setTimeout(() => this.crearGraficoNotas(), 0);
    }
  }

  toggleLista() {
    this.mostrarLista = !this.mostrarLista;
  }
} 