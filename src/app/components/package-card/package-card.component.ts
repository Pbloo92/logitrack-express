import { Component, input, output } from '@angular/core';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  checkmarkCircleOutline,
  closeCircleOutline
} from 'ionicons/icons';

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
    IonButton,
    IonIcon
  ],
})
export class PackageCardComponent {

  readonly packageItem = input.required<WarehousePackage>();

  readonly statusChange = output<{
    id: string;
    newStatus: WarehousePackage['status'];
  }>();

  constructor() {
    addIcons({
      checkmarkCircleOutline,
      closeCircleOutline
    });
  }

  onInspect(): void {
    this.statusChange.emit({
      id: this.packageItem().id,
      newStatus: 'INSPECTED'
    });
  }

  onReject(): void {
    this.statusChange.emit({
      id: this.packageItem().id,
      newStatus: 'REJECTED'
    });
  }
}