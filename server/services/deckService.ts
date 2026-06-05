import sql from './db';

export interface Deck {
  id: number;
  name: string;
  flight_id: number;
  flight_name?: string;
  seat_count?: number;
}

export async function getAllDecks(): Promise<Deck[]> {
  const data: Deck[] = await sql`
    SELECT decks.id, decks.name, decks.flight_id,
           flights.name AS flight_name,
           COUNT(seats.id) AS seat_count
    FROM decks
    JOIN flights ON decks.flight_id = flights.id
    LEFT JOIN seats ON seats.deck_id = decks.id
    GROUP BY decks.id, decks.name, decks.flight_id, flights.name
    ORDER BY decks.id
  `;
  return data;
}

export async function getDeckById(id: number): Promise<Deck> {
  const data: Deck[] = await sql`
    SELECT * FROM decks WHERE id = ${id}
  `;
  return data[0];
}

export async function getDecksByFlight(flightId: number): Promise<Deck[]> {
  const data: Deck[] = await sql`
    SELECT * FROM decks WHERE flight_id = ${flightId}
  `;
  return data;
}

export async function createDeck(name: string, flight_id: number): Promise<void> {
  await sql`
    INSERT INTO decks (name, flight_id) VALUES (${name}, ${flight_id})
  `;
}

export async function updateDeck(id: number, name: string, flight_id: number): Promise<void> {
  await sql`
    UPDATE decks SET name = ${name}, flight_id = ${flight_id} WHERE id = ${id}
  `;
}

export async function deleteDeck(id: number): Promise<void> {
  await sql`DELETE FROM decks WHERE id = ${id}`;
}