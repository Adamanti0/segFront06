import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { Serlogin } from '../../services/serlogin';
import { Serusuarios } from '../../services/serusuarios';

@Component({
	imports:    [CommonModule, ReactiveFormsModule, RouterModule, ToastModule, ButtonModule, ProgressSpinnerModule, DialogModule, InputTextModule],
	providers:  [MessageService],
	standalone: true,
	selector:    'app-comlogin',
	templateUrl: './comlogin.html',
	styleUrl:    './comlogin.css'
})

export class Comlogin {

	loginForm =   new FormGroup({
		correo:   new FormControl('', Validators.required),
		password: new FormControl('', Validators.required),
	});
	activarForm =         new FormGroup({
		confirm_correo:   new FormControl(''),
		password:         new FormControl('', Validators.required),
		confirm_password: new FormControl('', Validators.required),
	});
	reactivarForm =     new FormGroup({
		confirm_correo: new FormControl(''),
		documento:      new FormControl('', Validators.required),
		complemento:    new FormControl(''),
	});
	desbloquearForm =     new FormGroup({
		correo:           new FormControl(''),
		respuesta:        new FormControl('', [ Validators.required, Validators.pattern('^[0-9]{2,3}$') ]),
		digitosCorrectos: new FormControl(''),
		tipoPregunta:     new FormControl('')
	});
	visibleActivar:     boolean = false;
	visibleReactivar:   boolean = false;
	visibleDesbloquear: boolean = false;
	preguntaDesbloqueo: string = '';

	constructor(private messageService:	MessageService,
				private _Serlogin:		Serlogin,
				private _SerUsuarios:	Serusuarios,
				private cdr:			ChangeDetectorRef,
				private router: Router
	) { }

	verificarCorreo() {
		this.loginForm.get('password')?.enable();
		const correo = this.loginForm.get('correo')?.value?.trim();
		if (!correo) return;
		this._Serlogin.verificarCorreo({ correo }).subscribe({
			next: (resp) => {
				const estado = resp.mensaje;
				if (estado === 'INEXISTENTE') {
					this.messageService.clear();
					this.messageService.add({ severity: 'error', summary: estado, detail: `El correo ${correo} no está registrado.`, life: 3000 });
					this.loginForm.get('password')?.reset();
					this.loginForm.get('password')?.disable();
				} else if (estado === 'CREADO') {
					this.activarForm.patchValue({ confirm_correo: correo });
					this.visibleActivar = true;;
					this.cdr.detectChanges();
				} else if (estado === 'INACTIVO') {
					this.reactivarForm.patchValue({ confirm_correo: correo });
					this.visibleReactivar = true;;
					this.cdr.detectChanges();
				} else if (estado === 'BLOQUEADO') {
					this.prepararDesbloqueo(correo);
				} else if (estado === 'NO_VIGENTE') {
					this.messageService.clear();
					this.messageService.add({ severity: 'error', summary: estado, detail: `Su cuenta ${correo} no se encuentra VIGENTE, comuniquese con el administrador.`, life: 3000 });
					this.loginForm.get('password')?.reset();
					this.loginForm.get('password')?.disable();
				} else if (estado === 'SESION_DUPLICADA') {
					this.messageService.clear();
					this.messageService.add({ severity: 'error', summary: estado, detail: `Su cuenta tiene una sesión ACTIVA, reporte el evento al administrador.`, life: 3000 });
				}
			},
			error: (e: HttpErrorResponse) => {
				console.log(e);
				this.messageService.clear();
				this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Ocurrió un error inesperado', life: 3000});
			}
		})
	}

	activar(){
		const formValue = this.activarForm.value;
		if(formValue.password !== formValue.confirm_password){
			this.messageService.clear();
			this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Passwords diferentes', life: 3000});
			return;
		}
		const usuario: any = {
			correo:          formValue.confirm_correo,
			api_transaccion: "ACTIVAR",
			password:        formValue.password,
		};
		this._SerUsuarios.activar(usuario).subscribe({
			next: (v) => {
				this.messageService.clear();
				this.messageService.add({ severity: 'success', summary: 'Éxito', detail: `Se ACTIVO el usuario ${formValue.confirm_correo}`, life: 3000});
				this.visibleActivar = false;
			},
			error: (e: HttpErrorResponse) => {
				console.log(e);
				this.messageService.clear();
				this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Ocurrió un error inesperado', life: 3000});
			}
		})
	}

	reactivar(){
		const formValue = this.reactivarForm.value;
		const usuario: any = {
			correo:          formValue.confirm_correo,
			documento:       formValue.documento,
			complemento:     formValue.complemento,
			api_transaccion: "REACTIVAR",
		};
		this._SerUsuarios.activar(usuario).subscribe({
			next: (v) => {
				this.messageService.clear();
				this.messageService.add({ severity: 'success', summary: 'Éxito', detail: `Se REACTIVO el usuario ${formValue.confirm_correo}`, life: 3000});
				this.visibleReactivar = false;
			},
			error: (e: HttpErrorResponse) => {
				console.log(e);
				this.messageService.clear();
				this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Ocurrió un error inesperado', life: 3000});
			}
		})
	}

	desbloquear() {
		const formValue = this.desbloquearForm.value;
		this._SerUsuarios.desbloquearUsuario({ correo: formValue.correo, respuesta: formValue.respuesta, digitosCorrectos: formValue.digitosCorrectos }).subscribe({
			next: () => {
				this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Usuario desbloqueado correctamente', life: 3000 });
				this.visibleDesbloquear = false;
			},
			error: (e) => {
				this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Error al desbloquear', life: 3000 });
			}
		});
	}

	prepararDesbloqueo(correo: string) {
		this.desbloquearForm.patchValue({ correo });
		this._SerUsuarios.obtenerPreguntaDesbloqueo(correo).subscribe({
			next: (resp) => {
				this.preguntaDesbloqueo = resp.pregunta;
				this.desbloquearForm.patchValue({ digitosCorrectos: resp.digitosCorrectos, tipoPregunta: resp.tipoPregunta });
				this.visibleDesbloquear = true;
				this.cdr.detectChanges();
			},
			error: (e) => {
				this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar pregunta de seguridad', life: 3000 });
			}
		});
	}

	verificarPassword() {
		if (this.loginForm.invalid) {
			this.messageService.add({ severity: 'warn', summary: 'Incompleto', detail: 'Todos los campos requeridos', life: 3000 });
			return;
		}
		const { correo, password } = this.loginForm.value;
		const confiable = true;
		this._Serlogin.verificarPassword({ correo, password, confiable }).subscribe({
			next: (resp: any) => {
				if (resp.token) {
					localStorage.setItem('authToken', resp.token);
					this.router.navigate(['/dashboard']);
          console.log('Exito');
					this.messageService.add({ severity: 'success', summary: 'Login exitoso', detail: 'Bienvenido al sistema', life: 3000 });
          setTimeout(() => {
                    this.router.navigate(['/dashboard']);
                }, 3000);
				} else {
					this.messageService.clear();
					this.messageService.add({ severity: 'error', summary: 'Error', detail: resp.mensaje || 'Error en la autenticación', life: 3000 });
				}
			},
			error: (e: HttpErrorResponse) => {
				console.error(e);
				this.messageService.add({ severity: 'error', summary: 'Error', detail: e.error?.mensaje || 'Error al verificar credenciales', life: 3000 });
				this.loginForm.get('password')?.reset();
			}
		});
	}

	login(){
		this.verificarPassword();
	}
}
