export interface WarehousePackage {
  id: string;
  trackingCode: string;
  destinationHub: string;
  weightKg: number;
  priority: 'CRITICAL' | 'STANDARD' | 'LOW';
  status: 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';
  timestamp: Date;
}