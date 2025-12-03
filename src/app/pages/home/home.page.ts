import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class HomePage {
  constructor(private router: Router) {}

  irListado() {
    this.router.navigate(['/listado']);
  }

  irReservas() {
    this.router.navigate(['/reservas']);
  }

  irUsuarios() {
    this.router.navigate(['/usuarios']);
  }
}