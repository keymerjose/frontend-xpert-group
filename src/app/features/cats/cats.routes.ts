import { Routes } from '@angular/router';
import { CatsMainComponent } from './components/main/main.component';
import { BreedsTableComponent } from './components/breeds-table/breeds-table.component';

export const catsRoutes: Routes = [
  {
    path: '',
    component: CatsMainComponent
  },
  {
    path: 'breeds-table',
    component: BreedsTableComponent
  }
];