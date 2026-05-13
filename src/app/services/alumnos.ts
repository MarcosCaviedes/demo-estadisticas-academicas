import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Alumnos {

  private alumnos = [
        
      { rut:"18.234.567-3", nombre:"Camila Rojas", genero:"Femenino", curso:"1° Medio", edad:14, prueba:"Control de Comprensión Lectora", calificacion:6.5 },
      { rut:"21.123.456-7", nombre:"Josefa Morales", genero:"Femenino", curso:"1° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:6.7 },
      { rut:"17.345.678-6", nombre:"Martina Castro", genero:"Femenino", curso:"1° Medio", edad:14, prueba:"Control de Comprensión Lectora", calificacion:6.3 },
      { rut:"20.678.901-4", nombre:"Florencia Reyes", genero:"Femenino", curso:"1° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:3.4 },
      { rut:"19.012.345-8", nombre:"Amanda Contreras", genero:"Femenino", curso:"1° Medio", edad:14, prueba:"Control de Comprensión Lectora", calificacion:6.1 },
      { rut:"22.111.111-1", nombre:"Ignacio Pérez", genero:"Masculino", curso:"1° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:4.0 },
      { rut:"22.111.111-2", nombre:"Sofía Herrera", genero:"Femenino", curso:"1° Medio", edad:14, prueba:"Control de Comprensión Lectora", calificacion:5.5 },
      { rut:"22.111.111-3", nombre:"Tomás Rivas", genero:"Masculino", curso:"1° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:3.8 },
      { rut:"22.111.111-4", nombre:"Valeria Muñoz", genero:"Femenino", curso:"1° Medio", edad:14, prueba:"Control de Comprensión Lectora", calificacion:6.9 },
      { rut:"22.111.111-5", nombre:"Cristóbal León", genero:"Masculino", curso:"1° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:7.0 },

       
      { rut:"19.876.543-1", nombre:"Matías González", genero:"Masculino", curso:"2° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:5.8 },
      { rut:"18.765.432-4", nombre:"Vicente Silva", genero:"Masculino", curso:"2° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:5.4 },
      { rut:"21.654.321-0", nombre:"Joaquín Vega", genero:"Masculino", curso:"2° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:3.6 },
      { rut:"17.789.012-5", nombre:"Sebastián Campos", genero:"Masculino", curso:"2° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:5.3 },
      { rut:"20.123.456-9", nombre:"Gabriel Núñez", genero:"Masculino", curso:"2° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:3.5 },
      { rut:"22.222.222-1", nombre:"Benjamín Soto", genero:"Masculino", curso:"2° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:4.1 },
      { rut:"22.222.222-2", nombre:"Antonia Vidal", genero:"Femenino", curso:"2° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:4.4 },
      { rut:"22.222.222-3", nombre:"Lucas Morales", genero:"Masculino", curso:"2° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:3.2 },
      { rut:"22.222.222-4", nombre:"Daniela Rojas", genero:"Femenino", curso:"2° Medio", edad:15, prueba:"Control de Comprensión Lectora", calificacion:6.6 },
      { rut:"22.222.222-5", nombre:"Felipe Castro", genero:"Masculino", curso:"2° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:5.1 },

      
      { rut:"20.345.678-9", nombre:"Valentina Soto", genero:"Femenino", curso:"3° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:6.2 },
      { rut:"19.234.567-8", nombre:"Antonia Fuentes", genero:"Femenino", curso:"3° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:6.0 },
      { rut:"18.456.789-2", nombre:"Isidora Navarro", genero:"Femenino", curso:"3° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:6.8 },
      { rut:"21.890.123-6", nombre:"Catalina Torres", genero:"Femenino", curso:"3° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:6.6 },
      { rut:"17.234.567-1", nombre:"Daniela Ortega", genero:"Femenino", curso:"3° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:6.9 },
      { rut:"22.333.333-1", nombre:"Martín Díaz", genero:"Masculino", curso:"3° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:5.7 },
      { rut:"22.333.333-2", nombre:"Fernanda Salas", genero:"Femenino", curso:"3° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:4.3 },
      { rut:"22.333.333-3", nombre:"Diego Pérez", genero:"Masculino", curso:"3° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:3.9 },
      { rut:"22.333.333-4", nombre:"Camila Vargas", genero:"Femenino", curso:"3° Medio", edad:16, prueba:"Control de Comprensión Lectora", calificacion:3.9 },
      { rut:"22.333.333-5", nombre:"Álvaro Núñez", genero:"Masculino", curso:"3° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:4.8 },
 

      { rut:"17.654.321-2", nombre:"Benjamín Díaz", genero:"Masculino", curso:"4° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:4.9 },
      { rut:"20.876.543-5", nombre:"Tomás Herrera", genero:"Masculino", curso:"4° Medio", edad:18, prueba:"Control de Comprensión Lectora", calificacion:4.7 },
      { rut:"19.567.890-3", nombre:"Lucas Paredes", genero:"Masculino", curso:"4° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:3.1 },
      { rut:"18.901.234-7", nombre:"Diego Vargas", genero:"Masculino", curso:"4° Medio", edad:18, prueba:"Control de Comprensión Lectora", calificacion:3.8 },
      { rut:"21.345.678-2", nombre:"Felipe Salazar", genero:"Masculino", curso:"4° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:3.0 },
      { rut:"22.444.444-1", nombre:"Nicolás Ruiz", genero:"Masculino", curso:"4° Medio", edad:18, prueba:"Control de Comprensión Lectora", calificacion:6.4 },
      { rut:"22.444.444-2", nombre:"Paula Contreras", genero:"Femenino", curso:"4° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:5.6 },
      { rut:"22.444.444-3", nombre:"Andrés Flores", genero:"Masculino", curso:"4° Medio", edad:18, prueba:"Control de Comprensión Lectora", calificacion:2.1 },
      { rut:"22.444.444-4", nombre:"Carla Sepúlveda", genero:"Femenino", curso:"4° Medio", edad:17, prueba:"Control de Comprensión Lectora", calificacion:7.0 },
      { rut:"22.444.444-5", nombre:"Javier Torres", genero:"Masculino", curso:"4° Medio", edad:18, prueba:"Control de Comprensión Lectora", calificacion:5.0 }

  ];

  constructor() {}

  // 🔹 devolver todos los alumnos
  getAlumnos() {
    return this.alumnos;
  }

  // 🔹 agregar alumno (opcional para futuro)
  addAlumno(alumno: any) {
    this.alumnos.push(alumno);
  }

  // 🔹 limpiar lista (opcional)
  clear() {
    this.alumnos = [];
  }
} 