import { Component, input, output } from '@angular/core';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular';

import { WarehousePackage } from '../../models/package.model';

@Component({
  selector: 'app-package-card',
  standalone: true,
  templateUrl: './package-card.component.html',
  styleUrls: ['./package-card.component.scss'],
  imports: [
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  ],
})
export class PackageCardComponent {

  readonly packageItem = input.required<WarehousePackage>();

  readonly inspect = output<string>();
  readonly reject = output<string>();

  onInspect(): void {
    this.inspect.emit(this.packageItem().id);
  }

  onReject(): void {
    this.reject.emit(this.packageItem().id);
  }

}