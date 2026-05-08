import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AddMedicineComponent } from './components/add-medicine/add-medicine.component';
import { MedicineService } from './services/medicine.service';
import { Medicine } from './models/medicine.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Pharmacy Management System';

  constructor(
    private dialog: MatDialog,
    private medicineService: MedicineService,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  openAddMedicineDialog(): void {
    const dialogRef = this.dialog.open(AddMedicineComponent, {
      width: '600px',
      data: {}
    });

    dialogRef.afterClosed().subscribe((result: Medicine) => {
      if (result) {
        this.medicineService.addMedicine(result).subscribe({
          next: () => {
            this.snackBar.open('Medicine added successfully!', 'Close', {
              duration: 5000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            });
            this.router.navigate(['/medicines']);
          },
          error: (error) => {
            console.error('Error adding medicine:', error);
            this.snackBar.open('Error adding medicine', 'Close', {
              duration: 5000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            });
          }
        });
      }
    });
  }
}

