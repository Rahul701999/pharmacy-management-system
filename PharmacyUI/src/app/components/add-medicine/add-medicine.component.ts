import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

import { Medicine } from '../../models/medicine.model';

@Component({
  selector: 'app-add-medicine',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ],
  templateUrl: './add-medicine.component.html',
  styleUrl: './add-medicine.component.scss'
})
export class AddMedicineComponent {
  medicineForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<AddMedicineComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { medicine?: Medicine }
  ) {
    this.medicineForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      brand: ['', [Validators.required, Validators.minLength(2)]],
      notes: [''],
      expiryDate: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(0)]],
      price: ['', [Validators.required, Validators.min(0)]],
    });

    // If editing, populate the form
    if (data?.medicine) {
      this.medicineForm.patchValue({
        ...data.medicine,
        expiryDate: new Date(data.medicine.expiryDate)
      });
    }
  }

  get fullName() {
    return this.medicineForm.get('fullName');
  }

  get brand() {
    return this.medicineForm.get('brand');
  }

  get expiryDate() {
    return this.medicineForm.get('expiryDate');
  }

  get quantity() {
    return this.medicineForm.get('quantity');
  }

  get price() {
    return this.medicineForm.get('price');
  }

  onSubmit(): void {
    if (this.medicineForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const formValue = this.medicineForm.value;
    
    // Convert date to ISO string if it's a date object
    if (formValue.expiryDate instanceof Date) {
      formValue.expiryDate = formValue.expiryDate.toISOString().split('T')[0];
    }

    this.dialogRef.close(formValue);
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
