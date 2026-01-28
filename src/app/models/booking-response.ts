export type BookingStatus = 'CONFIRMED' | 'CANCELLED' | 'CHECKED_IN';

export interface BookingResponseDTO {
  pnr: string;
  flightId: string;
  passengerId: string;
  bookingStatus: BookingStatus;
  }

export interface PageResponse<T> {
    content: T[];

    pageable: {
        pageNumber: number;
        pageSize: number;
        sort: {
            empty: boolean;
            sorted: boolean;
            unsorted: boolean;
        };
    };

    totalPages: number;
    totalElements: number;
    last: boolean;
}
