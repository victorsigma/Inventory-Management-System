import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SalidasComponent } from './salidas.component';
import { SalidasRoutingModule } from './salidas-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    SalidasComponent
  ],
  imports: [
    CommonModule,
    SalidasRoutingModule,
    SharedModule,
    ReactiveFormsModule
  ]
})
export class SalidasModule { }
