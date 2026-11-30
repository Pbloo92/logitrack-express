import { Component, input, output } from '@angular/core';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption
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
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption
  ],
})
export class PackageCardComponent {

  readonly packageItem = input.required<WarehousePackage>();

  readonly statusChange = output<{
    id: string;
    newStatus: WarehousePackage['status'];
  }>();

  async onInspect(slidingItem: IonItemSliding): Promise<void> {
    await slidingItem.close();

    this.statusChange.emit({
      id: this.packageItem().id,
      newStatus: 'INSPECTED'
    });
  }

  async onReject(slidingItem: IonItemSliding): Promise<void> {
    await slidingItem.close();

    this.statusChange.emit({
      id: this.packageItem().id,
      newStatus: 'REJECTED'
    });
  }
}