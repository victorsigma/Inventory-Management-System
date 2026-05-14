import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  form: FormGroup = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    idRol: new FormControl('', [Validators.required])
  });

  constructor(private auth: AuthService, private router: Router) { }

  get nombre() { return this.form.get('nombre'); }
  get correo() { return this.form.get('correo'); }
  get password() { return this.form.get('password'); }
  get idRol() { return this.form.get('idRol'); }

  register() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.auth.registro({
      nombre: this.nombre?.value,
      correo: this.correo?.value,
      password: this.password?.value,
      idRol: Number(this.idRol?.value)
    }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Usuario registrado correctamente';
        setTimeout(() => this.router.navigate(['/auth/login']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.mensaje || 'Error al registrar usuario';
      }
    });
  }
}