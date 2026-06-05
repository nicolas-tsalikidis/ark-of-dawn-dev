import sql from './db';

export interface Booking {
  id: number;
  passenger_id: number;
  flight_id: number;
  total_amount: number;
  booking_date: string;
}

export interface BookingWithDetails extends Booking {
  first_name?: string;
  last_name?: string;
  email?: string;
  flight_name?: string;
  destination?: string;
  origin?: string;
  departure_date?: string;
  departure_time?: string;
  price_per_seat?: number;
}

export interface BookedSeat {
  seat_number: string;
  deck_name: string;
}

export async function getAllBookings(): Promise<BookingWithDetails[]> {
  const data: BookingWithDetails[] = await sql`
    SELECT bookings.*,
           passengers.first_name, passengers.last_name, passengers.email,
           flights.name AS flight_name, flights.destination
    FROM bookings
    JOIN passengers ON bookings.passenger_id = passengers.id
    JOIN flights ON bookings.flight_id = flights.id
    ORDER BY bookings.booking_date DESC
  `;
  return data;
}

export async function getBookingById(id: number): Promise<BookingWithDetails> {
  const data: BookingWithDetails[] = await sql`
    SELECT bookings.*,
           passengers.first_name, passengers.last_name, passengers.email,
           flights.name AS flight_name, flights.origin, flights.destination,
           flights.departure_date, flights.departure_time, flights.price_per_seat
    FROM bookings
    JOIN passengers ON bookings.passenger_id = passengers.id
    JOIN flights ON bookings.flight_id = flights.id
    WHERE bookings.id = ${id}
  `;
  return data[0];
}

export async function getBookedSeats(bookingId: number): Promise<BookedSeat[]> {
  const data: BookedSeat[] = await sql`
    SELECT seats.seat_number, decks.name AS deck_name
    FROM booking_seats
    JOIN seats ON booking_seats.seat_id = seats.id
    JOIN decks ON seats.deck_id = decks.id
    WHERE booking_seats.booking_id = ${bookingId}
  `;
  return data;
}