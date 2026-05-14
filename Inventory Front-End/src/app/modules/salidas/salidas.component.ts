import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductoService } from 'src/app/core/services/producto.service';
import { Producto } from 'src/app/models/producto.model';

@Component({
  selector: 'app-salidas',
  templateUrl: './salidas.component.html',
  styleUrls: ['./salidas.component.css']
})
export class SalidasComponent implements OnInit {

  public productos: Producto[] = [];
  public productoSeleccionado: Producto | null = null;
  public errorMessage: string = '';

  formSalida: FormGroup = new FormGroup({
    cantidad: new FormControl(1, [Validators.required, Validators.min(1)])
  });

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getAllActivos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cargar productos'
    });
  }

  seleccionarProducto(producto: Producto): void {
    this.productoSeleccionado = producto;
    this.errorMessage = '';
    this.formSalida.setValue({ cantidad: 1 });
  }

  salida(): void {
    if (this.formSalida.invalid) {
      this.formSalida.markAllAsTouched();
      return;
    }

    if (!this.productoSeleccionado) return;

    this.productoService.salida({
      idProducto: this.productoSeleccionado.idProducto,
      cantidad: this.formSalida.get('cantidad')?.value
    }).subscribe({
      next: () => {
        this.errorMessage = '';
        this.formSalida.setValue({ cantidad: 1 });
        this.cargarProductos();
      },
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al registrar salida'
    });
  }
}