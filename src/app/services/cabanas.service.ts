import { Injectable } from '@angular/core';

export interface Cabana {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  servicios: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CabanasService {

  private cabanas: Cabana[] = [
    {
      id: 1,
      nombre: 'Cabaña La Montaña',
      descripcion: 'Cómoda cabaña con vista a la montaña.',
      precio: 100,
      imagen: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'flame', 'restaurant']
    },
    {
      id: 2,
      nombre: 'Cabaña Lago Azul',
      descripcion: 'Cabaña frente al lago con embarcadero.',
      precio: 150,
      imagen: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'barbecue', 'boat']
    },
    {
      id: 3,
      nombre: 'Cabaña Bosque Verde',
      descripcion: 'Rodeada de naturaleza y tranquilidad.',
      precio: 120,
      imagen: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'water', 'restaurant']
    },
    {
      id: 4,
      nombre: 'Cabaña Sol y Mar',
      descripcion: 'A pasos de la playa con terraza.',
      precio: 200,
      imagen: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'sunny', 'beach']
    },
    {
      id: 5,
      nombre: 'Cabaña Nieve Blanca',
      descripcion: 'Perfecta para invierno y esquí.',
      precio: 180,
      imagen: 'https://images.unsplash.com/photo-1519817650390-64a93db511b7?auto=format&fit=crop&w=400&q=60',
      servicios: ['fireplace', 'wifi', 'ski']
    },
    {
      id: 6,
      nombre: 'Cabaña Río Sereno',
      descripcion: 'Cabaña con río privado y kayak.',
      precio: 140,
      imagen: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'kayak', 'boat']
    },
    {
      id: 7,
      nombre: 'Cabaña Jardín Encantado',
      descripcion: 'Rodeada de jardín y flores exóticas.',
      precio: 130,
      imagen: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=400&q=60',
      servicios: ['wifi', 'garden', 'restaurant']
    }
  ];

  getCabanas(): Cabana[] {
    return this.cabanas;
  }

  getCabanaById(id: number): Cabana | undefined {
    return this.cabanas.find(c => c.id === id);
  }
}
