import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular';

import { PackageService } from '../services/package.service';
import { PackageCardComponent } from '../components/package-card/package-card.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    PackageCardComponent
  ],
})
export class HomePage {

  private readonly packageService = inject(PackageService);

  readonly packages = this.packageService.packages;

  inspectPackage(id: string): void {
    this.packageService.updateStatus(id, 'INSPECTED');
  }

  rejectPackage(id: string): void {
    this.packageService.updateStatus(id, 'REJECTED');
  }

}