import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PanelMenuModule } from 'primeng/panelmenu';

@Component({
  imports: [RouterModule, PanelMenuModule],
  selector: 'app-commenu',
  templateUrl: './commenu.html',
  styleUrl: './commenu.css'
})
export class Commenu implements OnInit {

  items: any[] = [];

  constructor(){}

  ngOnInit(): void {
    this.items = [
      {
        label: 'Inicio',
        icon: 'pi pi-fw pi-home',
        routerLink: 'pagina'
      },
      {
        label: 'Páginas',
        icon: 'pi pi-fw pi-list',
        items: [
          { label: 'Docentes', icon: 'pi pi-fw pi-crown', routerLink: 'docentes' },
          { label: 'Estudiantes',   icon: 'pi pi-fw pi-discord', routerLink: 'estudiantes' },
          { separator: true },
        ]
      },
    ];
  }

  logOut() {}
}
