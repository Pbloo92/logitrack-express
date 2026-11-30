import { Injectable, signal } from '@angular/core';
import { WarehousePackage } from '../models/package.model';

@Injectable({
  providedIn: 'root'
})
export class PackageService {

  private readonly _packages = signal<WarehousePackage[]>([
    {
      id: '1',
      trackingCode: 'LTK-1001-ES',
      destinationHub: 'Madrid',
      weightKg: 12.5,
      priority: 'CRITICAL',
      status: 'IN_TRANSIT',
      timestamp: new Date()
    },
    {
      id: '2',
      trackingCode: 'LTK-1002-ES',
      destinationHub: 'Barcelona',
      weightKg: 8.3,
      priority: 'STANDARD',
      status: 'IN_TRANSIT',
      timestamp: new Date()
    },
    {
      id: '3',
      trackingCode: 'LTK-1003-ES',
      destinationHub: 'Valencia',
      weightKg: 4.7,
      priority: 'LOW',
      status: 'IN_TRANSIT',
      timestamp: new Date()
    },
    {
      id: '4',
      trackingCode: 'LTK-1004-ES',
      destinationHub: 'Sevilla',
      weightKg: 21.2,
      priority: 'CRITICAL',
      status: 'IN_TRANSIT',
      timestamp: new Date()
    },
    {
      id: '5',
      trackingCode: 'LTK-1005-ES',
      destinationHub: 'Zaragoza',
      weightKg: 6.1,
      priority: 'STANDARD',
      status: 'IN_TRANSIT',
      timestamp: new Date()
    }
  ]);

  readonly packages = this._packages.asReadonly();

  updateStatus(id: string, status: WarehousePackage['status']): void {
    this._packages.update(packages =>
      packages.map(packageItem =>
        packageItem.id === id
          ? { ...packageItem, status }
          : packageItem
      )
    );
  }

}