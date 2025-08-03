import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { Serusuarios } from '../../services/serusuarios';

@Component({
  imports:    [CommonModule, ReactiveFormsModule, RouterModule, ToastModule, ButtonModule, ProgressSpinnerModule],
  providers:  [MessageService],
  standalone: true,
  selector:    'app-comregistrarse',
  templateUrl: './comregistrarse.html',
  styleUrl:    './comregistrarse.css'
})

export class Comregistrarse {

	registrarForm = new FormGroup({
		correo:       new FormControl('', Validators.required),
		documento:    new FormControl('', Validators.required),
		complemento:  new FormControl(''),
		nombres:      new FormControl('', Validators.required),
		paterno:      new FormControl(''),
		materno:      new FormControl(''),
	});
    loading: boolean = false;

  constructor(private router:         Router,
              private messageService: MessageService,
              private _Serusuarios:   Serusuarios
  ) { }

	registrar(){
    const formValue = this.registrarForm.value;
    if(!formValue.paterno && !formValue.materno){
      this.messageService.clear();
      this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Debe ingresar alguno de sus apellidos', life: 3000});
      return;
    }
    const usuario: any = {
      correo:      formValue.correo,
      documento:   formValue.documento,
      complemento: formValue.complemento,
      nombres:     formValue.nombres,
      paterno:     formValue.paterno,
      materno:     formValue.materno,
      usu_cre:     formValue.correo
    };
    this.loading = true;
    this._Serusuarios.registrarse(usuario).subscribe({
      next: (v) => {
        this.messageService.clear();
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Se REGISTRO el usuario', life: 3000});
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (e: HttpErrorResponse) => {
        console.log(e);
        this.loading = false;
        this.messageService.clear();
        this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Ocurrió un error inesperado', life: 3000});
      }
    })
	}
}
