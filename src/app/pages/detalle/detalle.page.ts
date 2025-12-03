import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CabanasService, Cabana } from '../../services/cabanas.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.page.html',
  styleUrls: ['./detalle.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, DecimalPipe]
})
export class DetallePage implements OnInit {

  cabana!: Cabana;
  noches: number = 1;
  total: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: CabanasService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cabana = this.service.getCabanaById(id)!;
    this.calcular();
  }

  calcular() {
    this.total = this.cabana.precio * this.noches;
  }

  reservar() {
    alert(`¡Has reservado ${this.cabana.nombre} por ${this.noches} noches! Total: $${this.total + 5000}`);
    // Aquí podrías navegar a la página de reservas o confirmación
    // this.router.navigate(['/reservas']);
  }

  irUsuarios() {
    this.router.navigate(['/usuarios']);
  }

  getServiceLabel(iconName: string): string {
    const labels: { [key: string]: string } = {
      'wifi-outline': 'WiFi Gratis',
      'flame-outline': 'Chimenea',
      'restaurant-outline': 'Cocina Completa',
      'water-outline': 'Vista al Agua',
      'boat-outline': 'Kayak Incluido',
      'bonfire-outline': 'Zona de Fogata',
      'telescope-outline': 'Mirador',
      'game-controller-outline': 'Sala de Juegos',
      'tv-outline': 'TV Cable'
    };
    return labels[iconName] || iconName;
  }
}