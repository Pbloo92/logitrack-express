
import { Component, computed, inject, signal } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonList,
  IonItemSliding,
  IonItemOptions,
  IonItemOption
} from '@ionic/angular';

import { PackageService } from '../services/package.service';
import { PackageCardComponent } from '../components/package-card/package-card.component';
import { WarehousePackage } from '../models/package.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonList,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    PackageCardComponent
  ],
})
export class HomePage {

  private readonly packageService = inject(PackageService);

  readonly packages = this.packageService.packages;

  readonly searchTerm = signal('');

  readonly selectedPriority = signal<WarehousePackage['priority'] | 'ALL'>('ALL');

  readonly filteredPackages = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const priority = this.selectedPriority();

    return this.packages().filter(packageItem => {
      const matchesSearch = packageItem.trackingCode
        .toLowerCase()
        .includes(term);

      const matchesPriority = priority === 'ALL'
        || packageItem.priority === priority;

      return matchesSearch && matchesPriority;
    });
  });

  onSearchChange(value: string | null | undefined): void {
    this.searchTerm.set(value ?? '');
  }

  onPriorityChange(value: string | null | undefined): void {
    if (
      value === 'CRITICAL' ||
      value === 'STANDARD' ||
      value === 'LOW' ||
      value === 'ALL'
    ) {
      this.selectedPriority.set(value);
    }
  }

  async inspectPackage(
    id: string,
    slidingItem: IonItemSliding
  ): Promise<void> {
    await slidingItem.close();
    this.packageService.updateStatus(id, 'INSPECTED');
  }

  async rejectPackage(
    id: string,
    slidingItem: IonItemSliding
  ): Promise<void> {
    await slidingItem.close();
    this.packageService.updateStatus(id, 'REJECTED');
  }
}
