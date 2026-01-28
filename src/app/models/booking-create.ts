export type BookingStatus = 'CONFIRMED' | 'CANCELLED' | 'CHECKED_IN';

export interface BookingCreateDTO {
  flightId: string;
  passengerId: string;
  bookingStatus: BookingStatus;
  }
