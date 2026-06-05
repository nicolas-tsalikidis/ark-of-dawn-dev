import sql from './db';

export interface Flight {
  id: number;
  name: string;
  origin: string;
  destination: string;
  departure_date: string;
  departure_time: string;
  price_per_seat: number;
  image?: string;
  created_at?: string;
}

export async function getAllFlights(): Promise<Flight[]> {
  try {
    const data: Flight[] = await sql`
      SELECT * FROM flights ORDER BY departure_date, departure_time
    `;
    return data;
  } catch (error) {
    console.error('Error fetching flights:', error);
    throw new Error('Could not fetch flights');
  }
}

export async function getFlightById(id: number): Promise<Flight> {
  try {
    const data: Flight[] = await sql`
      SELECT * FROM flights WHERE id = ${id}
    `;
    return data[0];
  } catch (error) {
    console.error('Error fetching flight:', error);
    throw new Error('Could not fetch flight');
  }
}

export async function createFlight(flight: Omit<Flight, 'id' | 'created_at'>): Promise<void> {
  try {
    await sql`
      INSERT INTO flights (name, origin, destination, departure_date, departure_time, price_per_seat, image)
      VALUES (${flight.name}, ${flight.origin}, ${flight.destination}, ${flight.departure_date}, ${flight.departure_time}, ${flight.price_per_seat}, ${flight.image || null})
    `;
  } catch (error) {
    console.error('Error creating flight:', error);
    throw new Error('Could not create flight');
  }
}

export async function updateFlight(id: number, flight: Omit<Flight, 'id' | 'created_at'>): Promise<void> {
  try {
    await sql`
      UPDATE flights
      SET name = ${flight.name}, origin = ${flight.origin}, destination = ${flight.destination},
          departure_date = ${flight.departure_date}, departure_time = ${flight.departure_time},
          price_per_seat = ${flight.price_per_seat}, image = ${flight.image || null}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error('Error updating flight:', error);
    throw new Error('Could not update flight');
  }
}

export async function deleteFlight(id: number): Promise<void> {
  try {
    await sql`DELETE FROM flights WHERE id = ${id}`;
  } catch (error) {
    console.error('Error deleting flight:', error);
    throw new Error('Could not delete flight');
  }
}