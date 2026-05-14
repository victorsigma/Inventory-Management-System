import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventarioComponent } from './inventario.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { InventarioRoutingModule } from './inventario-routing.module';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    InventarioComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    InventarioRoutingModule,
    ReactiveFormsModule
  ]
})
export class InventarioModule { }
