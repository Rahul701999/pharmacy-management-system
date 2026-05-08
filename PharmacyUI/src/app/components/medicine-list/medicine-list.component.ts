import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { MedicineService } from '../../services/medicine.service';
import { Medicine, MedicineWithStatus } from '../../models/medicine.model';
import { AddMedicineComponent } from '../add-medicine/add-medicine.component';

@Component({
  selector: 'app-medicine-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatTooltipModule,
    MatChipsModule,
    MatSnackBarModule
  ],
  templateUrl: './medicine-list.component.html',
  styleUrl: './medicine-list.component.scss'
})
export class MedicineListComponent implements OnInit {
  medicines: MedicineWithStatus[] = [];
  filteredMedicines: MedicineWithStatus[] = [];
  displayedColumns: string[] = ['fullName', 'brand', 'quantity', 'price', 'expiryDate', 'actions'];
  isLoading = false;
  searchTerm = '';

  constructor(
    private medicineService: MedicineService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  loadMedicines(): void {
    this.isLoading = true;
    this.medicineService.getAllMedicines().subscribe({
      next: (data) => {
        this.medicines = this.addStatusToMedicines(data);
        this.filteredMedicines = [...this.medicines];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading medicines:', error);
        this.isLoading = false;
      }
    });
  }

  addStatusToMedicines(medicines: Medicine[]): MedicineWithStatus[] {
    return medicines.map((medicine) => {
      // Handle ISO format date strings (2026-05-25T00:00:00)
      // Extract just the date part (YYYY-MM-DD)
      const dateString = (medicine.expiryDate as string).split('T')[0]; // Get "2026-05-25"
      const [year, month, day] = dateString.split('-').map(Number);
      const expiryDate = new Date(year, month - 1, day); // month is 0-indexed
      
      // Get today's date at midnight
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const timeDiff = expiryDate.getTime() - today.getTime();
      const daysUntilExpiry = Math.ceil(timeDiff / (1000 * 3600 * 24));

      let status: 'expiring-soon' | 'low-stock' | 'normal' = 'normal';

      if (daysUntilExpiry < 30) {
        status = 'expiring-soon';
      } else if (medicine.quantity < 10) {
        status = 'low-stock';
      }

      return {
        ...medicine,
        status,
        daysUntilExpiry
      };
    });
  }

  getRowClass(medicine: MedicineWithStatus): string {
    if (medicine.status === 'expiring-soon') {
      return 'row-warning';
    } else if (medicine.status === 'low-stock') {
      return 'row-yellow';
    }
    return '';
  }

  search(): void {
    if (!this.searchTerm.trim()) {
      this.filteredMedicines = [...this.medicines];
      return;
    }

    this.isLoading = true;
    this.medicineService.searchMedicines(this.searchTerm).subscribe({
      next: (data) => {
        // Reapply status to search results
        this.filteredMedicines = this.addStatusToMedicines(data);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error searching medicines:', error);
        this.filteredMedicines = [];
        this.isLoading = false;
      }
    });
  }

  editMedicine(medicine: MedicineWithStatus): void {
    const dialogRef = this.dialog.open(AddMedicineComponent, {
      width: '600px',
      data: { medicine }
    });

    dialogRef.afterClosed().subscribe((result: Medicine) => {
      if (result && medicine.id) {
        this.medicineService.updateMedicine(medicine.id, result).subscribe({
          next: () => {
            this.snackBar.open('Medicine updated successfully!', 'Close', {
              duration: 5000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            });
            this.loadMedicines();
          },
          error: (error) => {
            console.error('Error updating medicine:', error);
            this.snackBar.open('Error updating medicine', 'Close', {
              duration: 5000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            });
          }
        });
      }
    });
  }

  deleteMedicine(id?: number): void {
    if (!id) return;
    
    if (confirm('Are you sure you want to delete this medicine?')) {
      this.medicineService.deleteMedicine(id).subscribe({
        next: () => {
          this.snackBar.open('Medicine deleted successfully!', 'Close', {
            duration: 5000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
          this.loadMedicines();
        },
        error: (error) => {
          console.error('Error deleting medicine:', error);
          this.snackBar.open('Error deleting medicine', 'Close', {
            duration: 5000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      });
    }
  }

  formatDate(date: string | Date): string {
    return new Date(date).toLocaleDateString();
  }

  formatPrice(price: number): string {
    return price.toFixed(2);
  }
}

