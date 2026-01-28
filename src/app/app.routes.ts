import { Routes } from '@angular/router';
import { AirportList } from './pages/airport-list/airport-list';
import { BookingList } from './pages/booking-list/booking-list';
import { FlightList } from './pages/flight-list/flight-list';

export const routes: Routes = [
  { path: 'airports', component: AirportList },
  { path: 'bookings', component: BookingList },

  { path: '', redirectTo: 'bookings', pathMatch: 'full' },
  { path: '**', redirectTo: 'airports' },
];
