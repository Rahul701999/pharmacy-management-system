import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { SaleService } from '../../services/sale.service';
import { MedicineService } from '../../services/medicine.service';
import { Sale, Medicine } from '../../models/medicine.model';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.scss'
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];
  medicines: Medicine[] = [];
  saleForm: FormGroup;
  displayedColumns: string[] = ['medicineName', 'quantitySold', 'unitPrice', 'totalAmount', 'saleDate'];
  isLoading = false;
  isSubmitting = false;
  submitted = false;

  constructor(
    private saleService: SaleService,
    private medicineService: MedicineService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.saleForm = this.fb.group({
      medicineId: ['', Validators.required],
      quantitySold: ['', [Validators.required, Validators.min(1)]],
      unitPrice: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadSales();
    this.loadMedicines();
  }

  loadSales(): void {
    this.isLoading = true;
    this.saleService.getAllSales().subscribe({
      next: (data) => {
        this.sales = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading sales:', error);
        this.isLoading = false;
      }
    });
  }

  loadMedicines(): void {
    this.medicineService.getAllMedicines().subscribe({
      next: (data) => {
        this.medicines = data;
      },
      error: (error) => {
        console.error('Error loading medicines:', error);
      }
    });
  }

  onMedicineChange(): void {
    const medicineId = this.saleForm.get('medicineId')?.value;
    if (medicineId) {
      const medicine = this.medicines.find(m => m.id === parseInt(medicineId));
      if (medicine) {
        this.saleForm.patchValue({
          unitPrice: medicine.price
        });
      }
    }
  }

  recordSale(): void {
    this.submitted = true;

    if (this.saleForm.invalid) {
      this.saleForm.markAllAsTouched();
      this.snackBar.open('Please fill in all required fields', 'Close', {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      });
      return;
    }

    const medicineId = this.saleForm.get('medicineId')?.value;
    const medicine = this.medicines.find(m => m.id === parseInt(medicineId));

    if (!medicine) {
      this.snackBar.open('Medicine not found', 'Close', {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      });
      return;
    }

    const quantitySold = this.saleForm.get('quantitySold')?.value;
    if (quantitySold > medicine.quantity) {
      this.snackBar.open(`Insufficient stock. Available: ${medicine.quantity} units`, 'Close', {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      });
      return;
    }

    this.isSubmitting = true;

    const sale: Sale = {
      medicineId: parseInt(medicineId),
      medicineName: medicine.fullName,
      quantitySold: parseInt(quantitySold),
      unitPrice: this.saleForm.get('unitPrice')?.value,
      totalAmount: quantitySold * this.saleForm.get('unitPrice')?.value
    };

    this.saleService.recordSale(sale).subscribe({
      next: () => {
        this.loadSales();
        this.loadMedicines();
        this.saleForm.reset({ medicineId: null, quantitySold: null, unitPrice: null });
        Object.values(this.saleForm.controls).forEach(control => {
          control.setErrors(null);
        });
        this.submitted = false;
        this.isSubmitting = false;
        this.snackBar.open('Sale recorded successfully!', 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      },
      error: (error) => {
        console.error('Error recording sale:', error);
        this.isSubmitting = false;
        this.snackBar.open('Error recording sale', 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  formatDate(date: string | Date): string {
    return new Date(date).toLocaleString();
  }

  formatPrice(price: number): string {
    return price.toFixed(2);
  }

  getTotalSales(): number {
    return this.sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  }

  getTotalQuantitySold(): number {
    return this.sales.reduce((sum, sale) => sum + sale.quantitySold, 0);
  }
}
