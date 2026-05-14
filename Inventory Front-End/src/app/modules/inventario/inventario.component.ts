import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductoService } from 'src/app/core/services/producto.service';
import { Producto } from 'src/app/models/producto.model';

@Component({
  selector: 'app-inventario',
  templateUrl: './inventario.component.html',
  styleUrls: ['./inventario.component.css']
})
export class InventarioComponent implements OnInit {

  public productos: Producto[] = [];
  public productoSeleccionado: Producto | null = null;
  public errorMessage: string = '';
  public loading: boolean = false;

  public estadoListado: 'todos' | 'activos' | 'inactivos' = 'todos';

  formEntrada: FormGroup = new FormGroup({
    cantidad: new FormControl(1, [Validators.required, Validators.min(1)]),
  });

  formAggregar: FormGroup = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
  });

  constructor(private productoService: ProductoService) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productoService.getAll().subscribe({
      next: (data) => this.productos = data,
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cargar productos'
    });
  }

  cambiarEstadoListado(estado: 'todos' | 'activos' | 'inactivos'): void {
    this.estadoListado = estado;
    this.cargarProductosFiltrados();
  }

  cargarProductosFiltrados(): void {
    if (this.estadoListado === 'activos') {
      return this.cargarProductosActivos();
    } else if (this.estadoListado === 'inactivos') {
      return this.cargarProductosInactivos();
    }
    return this.cargarProductos();
  }

  cargarProductosActivos(): void {
    this.productoService.getAllActivos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cargar productos activos'
    });
  }

  cargarProductosInactivos(): void {
    this.productoService.getAllInactivos().subscribe({
      next: (data) => this.productos = data,
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cargar productos inactivos'
    });
  }

  seleccionarProducto(producto: Producto): void {
    this.productoSeleccionado = producto;
  }

  agregarProducto(): void {
    if (this.formAggregar.invalid) {
      this.formAggregar.markAllAsTouched();
      return;
    }

    if (!this.formAggregar.get("nombre")?.value.trim()) return;

    this.productoService.crear({ nombre: this.formAggregar.get("nombre")?.value }).subscribe({
      next: () => {
        this.formAggregar.setValue({"nombre": ""});
        this.cargarProductosFiltrados();
      },
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al agregar producto'
    });
  }

  entrada(): void {
    if (this.formEntrada.invalid) {
      this.formEntrada.markAllAsTouched();
      return;
    }

    if (!this.productoSeleccionado || this.formEntrada.get("cantidad")?.value <= 0) return;

    this.productoService.entrada({
      idProducto: this.productoSeleccionado.idProducto,
      cantidad: this.formEntrada.get("cantidad")?.value
    }).subscribe({
      next: () => {
        this.formEntrada.setValue({"cantidad": 1});
        this.cargarProductosFiltrados();
      },
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al registrar entrada'
    });
  }

  cambiarEstatus(idProducto: number): void {
    this.productoService.cambiarEstatus(idProducto).subscribe({
      next: () => this.cargarProductosFiltrados(),
      error: (err) => this.errorMessage = err.error?.mensaje || 'Error al cambiar estatus'
    });
  }


}