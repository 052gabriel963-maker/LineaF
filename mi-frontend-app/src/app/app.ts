import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 👈 Asegúrate de que esta línea esté

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // 👈 DEBE TENER RouterModule para que funcione <router-outlet>
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { }