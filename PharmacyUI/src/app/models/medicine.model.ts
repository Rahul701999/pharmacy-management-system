export interface Medicine {
  id?: number;
  fullName: string;
  notes: string;
  expiryDate: Date | string;
  quantity: number;
  price: number;
  brand: string;
  createdAt?: Date | string;
}

export interface Sale {
  id?: number;
  medicineId: number;
  medicineName: string;
  quantitySold: number;
  unitPrice: number;
  totalAmount: number;
  saleDate?: Date | string;
}

export interface MedicineWithStatus extends Medicine {
  status?: 'expired' | 'expiring-soon' | 'low-stock' | 'normal';
  daysUntilExpiry?: number;
}
