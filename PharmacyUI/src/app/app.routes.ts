import { Routes } from '@angular/router';
import { MedicineListComponent } from './components/medicine-list/medicine-list.component';
import { SalesComponent } from './components/sales/sales.component';

export const routes: Routes = [
  { path: '', redirectTo: 'medicines', pathMatch: 'full' },
  { path: 'medicines', component: MedicineListComponent },
  { path: 'sales', component: SalesComponent },
  { path: '**', redirectTo: 'medicines' }
];
