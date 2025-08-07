import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('CouveuseCare Dashboard');
  
  // Données simulées pour le dashboard
  protected readonly stats = {
    activePatients: 12,
    activeCouveuses: 8,
    activeAlerts: 3,
    avgTemperature: '36.8'
  };
  
  protected readonly currentUser = {
    name: 'Dr. Marie Dubois',
    role: 'Néonatologue'
  };
}
