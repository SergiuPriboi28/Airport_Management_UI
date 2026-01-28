import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BookingCreateDTO } from '../models/booking-create';
import { BookingResponseDTO } from '../models/booking-response';
import { BookingUpdateDTO } from '../models/booking-update';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookingService {

  constructor(private http: HttpClient){}
  private url = `http://localhost:8080/api/bookings`;

  getBookingById(id: number): Observable<BookingResponseDTO> {
    return this.http.get<BookingResponseDTO>(`${this.url}/${id}`)
    }

  getAllBookings(page: number = 0,
                 size: number = 10,
                 sort: string = 'pnr, asc'
                 ): Observable<any>{
     let params = new HttpParams()
               .set('page', page.toString())
               .set('size', size.toString())
               .set('sort', sort);
     return this.http.get<any>(this.url, { params });
                   }

  createBooking(payload: BookingCreateDTO): Observable<BookingResponseDTO>{
      return this.http.post<BookingResponseDTO>(this.url, payload);
      }

  updateBooking(id: number, payload: BookingUpdateDTO): Observable<BookingResponseDTO>{
    return this.http.put<BookingResponseDTO>(`${this.url}/${id}`, payload);
    }

  deleteBooking(id: number): Observable<void>{
    return this.http.delete<void>(`${this.url}/${id}`);
    }



}
