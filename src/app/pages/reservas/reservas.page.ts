import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

interface Reserva {
  id: number;
  codigo: string;
  estado: string;
  cabana: {
    nombre: string;
    imagen: string;
  };
  fechaInicio: string;
  fechaFin: string;
  noches: number;
  personas: number;
  total: number;
}

@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.page.html',
  styleUrls: ['./reservas.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class ReservasPage {
  tabActivo: string = 'activas';
  
  reservas: Reserva[] = [
    {
      id: 1,
      codigo: 'RES-2024-001',
      estado: 'Confirmada',
      cabana: {
        nombre: 'Cabaña del Bosque',
        imagen: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=800&q=80'
      },
      fechaInicio: '15 Ene 2025',
      fechaFin: '18 Ene 2025',
      noches: 3,
      personas: 4,
      total: 450000
    },
    {
      id: 2,
      codigo: 'RES-2024-002',
      estado: 'Pendiente',
      cabana: {
        nombre: 'Cabaña Vista al Lago',
        imagen: 'https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=800&q=80'
      },
      fechaInicio: '22 Ene 2025',
      fechaFin: '25 Ene 2025',
      noches: 3,
      personas: 2,
      total: 600000
    }
  ];

  constructor(private router: Router) {}

  cambiarTab(tab: string) {
    this.tabActivo = tab;
    // Aquí podrías filtrar las reservas según el tab
  }

  getStatusColor(estado: string): string {
    const colores: { [key: string]: string } = {
      'Confirmada': 'success',
      'Pendiente': 'warning',
      'Cancelada': 'danger',
      'Completada': 'medium'
    };
    return colores[estado] || 'medium';
  }

  irListado() {
    this.router.navigate(['/listado']);
  }
}