import sql from './db';

export interface Deck {
  id: number;
  name: string;
  flight_id: number;
}

export async function getAllDecks(): Promise<Deck[]> {
  try {
    const data: Deck[] = await sql`
      SELECT decks.*, flights.name AS flight_name 
      FROM decks 
      JOIN flights ON decks.flight_id = flights.id
      ORDER BY decks.id
    `;
    return data;
  } catch (error) {
    console.error('Error fetching decks:', error);
    throw new Error('Could not fetch decks');
  }
}

export async function getDecksByFlight(flightId: number): Promise<Deck[]> {
  try {
    const data: Deck[] = await sql`
      SELECT * FROM decks WHERE flight_id = ${flightId}
    `;
    return data;
  } catch (error) {
    console.error('Error fetching decks:', error);
    throw new Error('Could not fetch decks');
  }
}