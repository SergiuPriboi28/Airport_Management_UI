import { Component, OnInit } from '@angular/core';
import { BookingResponseDTO } from '../../models/booking-response';
import { BookingService } from '../../services/booking-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking-list.html',
  styleUrl: './booking-list.css',
})
export class BookingList implements OnInit{

  bookings: BookingResponseDTO[] = [];

  page = 0;
  size = 5;
  totalPages = 0;
  sort = 'pnr,asc';
  loading = false;

  constructor(private bookingService: BookingService){}

  ngOnInit(): void{this.loadBookings()};

  loadBookings(){
    this.loading = true;
    this.bookingService.getAllBookings(this.page, this.size, this.sort).subscribe({
      next: page => {
        this.bookings = page.content;
        this.totalPages = page.totalPages;
        this.loading = false;
        },
      error: err => {
        console.error('Error while loading the bookings!', err);
        this.loading = false;
        }
      });
    }

  nextPage(){
    if (this.page<this.totalPages-1){
      this.page++;
      this.loadBookings();
      }
    }

  previousPage(){
    if (this.page>0){
      this.page--;
      this.loadBookings();
      }
    }

  sortTable(){
    this.sort = this.sort === 'pnr,asc' ? 'pnr,desc' : 'pnr,asc';
    this.loadBookings();
    }


}
