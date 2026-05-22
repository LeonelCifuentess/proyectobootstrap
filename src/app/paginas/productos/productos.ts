import { Component } from '@angular/core';
import { Producto } from '../../models/producto';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  Productos: Producto[] = [
    {
      id: 1,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio: 1000 ,
    },
     {
      id: 2,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio: 1000,
    },
     {
      id: 3,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio: 1000,
    },
     {
      id: 4,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio:1000,
    },
     {
      id: 5,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio:1000,
    },
     {
      id: 6,
      disponibilidad: true,
      marca: 'FORD Mustang',
      modelo: 'GT Performance',
      anio: '2025',
      color: 'azul',
      img: 'assets/mustang2.jpg',
      precio:1000,
    },

  ]

}
