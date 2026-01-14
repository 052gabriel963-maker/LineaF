import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ControlService } from '../../services/control';
import { Control } from '../../models/control.model';

@Component({
  selector: 'app-control-lista',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './control-lista.html'
})
export class ControlListaComponent implements OnInit {
  listaControles: Control[] = [];

  constructor(private controlService: ControlService) {}

  ngOnInit(): void {
    this.controlService.getControles().subscribe({
      next: (data) => this.listaControles = data,
      error: (err) => console.error(err)
    });
  }
}