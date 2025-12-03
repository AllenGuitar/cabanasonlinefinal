import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.page.html',
  styleUrls: ['./listado.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ListadoPage {
  cabanas = [
    {
      id: 1,
      nombre: 'Cabaña del Bosque',
      precio: 150000,
      descripcion: 'Hermosa cabaña rodeada de naturaleza, perfecta para desconectar y disfrutar de la tranquilidad.',
      imagen: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80',
      servicios: ['wifi-outline', 'flame-outline', 'restaurant-outline']
    },
    {
      id: 2,
      nombre: 'Cabaña Vista al Lago',
      precio: 200000,
      descripcion: 'Cabaña con vista panorámica al lago, ideal para parejas y familias pequeñas.',
      imagen: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=800&q=80',
      servicios: ['wifi-outline', 'water-outline', 'boat-outline']
    },
    {
      id: 3,
      nombre: 'Cabaña Montaña',
      precio: 180000,
      descripcion: 'En lo alto de la montaña, con vistas espectaculares y aire puro. Perfecta para aventureros.',
      imagen: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=80',
      servicios: ['wifi-outline', 'bonfire-outline', 'telescope-outline']
    },
    {
      id: 4,
      nombre: 'Cabaña Familiar',
      precio: 250000,
      descripcion: 'Espaciosa cabaña ideal para familias grandes, con todas las comodidades necesarias.',
      imagen: 'https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=800&q=80',
      servicios: ['wifi-outline', 'game-controller-outline', 'tv-outline']
    }
  ];

  constructor(private router: Router) {}

  verDetalle(id: number) {
    this.router.navigate(['/detalle', id]);
  }

  irUsuarios() {
    this.router.navigate(['/usuarios']);
  }

  getServiceLabel(iconName: string): string {
    const labels: { [key: string]: string } = {
      'wifi-outline': 'WiFi',
      'flame-outline': 'Chimenea',
      'restaurant-outline': 'Cocina',
      'water-outline': 'Vista al agua',
      'boat-outline': 'Kayak',
      'bonfire-outline': 'Fogata',
      'telescope-outline': 'Mirador',
      'game-controller-outline': 'Juegos',
      'tv-outline': 'TV'
    };
    return labels[iconName] || iconName;
  }
}