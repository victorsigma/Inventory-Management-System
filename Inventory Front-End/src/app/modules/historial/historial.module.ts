import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistorialComponent } from './historial.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { HistorialRoutingModule } from './historial-routing.module';



@NgModule({
  declarations: [
    HistorialComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    HistorialRoutingModule
  ]
})
export class HistorialModule { }
