import { Router, Request, Response } from "express";
import sql from "../services/db";
import { getAllFlights } from "../services/flightService";
import { getAllDecks } from "../services/deckService";

const router = Router();

// GET /api/locaties
router.get("/locaties", async (req: Request, res: Response) => {
  try {
    const data = await getAllDecks();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Server fout" });
  }
});

// GET /api/events
router.get("/events", async (req: Request, res: Response) => {
  try {
    const data = await getAllFlights();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Server fout" });
  }
});

// POST /api/book
router.post("/book", async (req: Request, res: Response) => {
  try {
    const { first_name, last_name, email, flight_id, seat_ids } = req.body;

    // Validatie
    if (!first_name || !last_name || !email || !flight_id || !seat_ids) {
      res.status(400).json({ error: "Verplichte velden ontbreken" });
      return;
    }

    // Vlucht ophalen
    const flights = await sql`
      SELECT price_per_seat FROM flights WHERE id = ${flight_id}
    `;

    if (flights.length === 0) {
      res.status(404).json({ error: "Vlucht niet gevonden" });
      return;
    }

    // Checken of stoelen beschikbaar zijn
const unavailableSeats = await sql`
  SELECT id, status FROM seats
  WHERE id = ANY(ARRAY[${sql.unsafe(seat_ids.join(','))}]::int[])
  AND status != 'available'
`;

    if (unavailableSeats.length > 0) {
      res.status(400).json({ 
        error: "Een of meerdere stoelen zijn niet beschikbaar of al gereserveerd" 
      });
      return;
    }

    // Totaal berekenen
    const totalAmount = parseFloat(flights[0].price_per_seat) * seat_ids.length;

    // Passagier aanmaken
    const passenger = await sql`
      INSERT INTO passengers (first_name, last_name, email)
      VALUES (${first_name}, ${last_name}, ${email})
      RETURNING id
    `;

    // Boeking aanmaken
    const booking = await sql`
      INSERT INTO bookings (passenger_id, flight_id, total_amount)
      VALUES (${passenger[0].id}, ${flight_id}, ${totalAmount})
      RETURNING id
    `;

    // Stoelen koppelen aan boeking
    for (const seatId of seat_ids) {
      await sql`
        INSERT INTO booking_seats (booking_id, seat_id)
        VALUES (${booking[0].id}, ${seatId})
      `;
    }

    // Stoelen op reserved zetten
    for (const seatId of seat_ids) {
      await sql`
        UPDATE seats SET status = 'reserved' WHERE id = ${seatId}
      `;
    }

    res.status(201).json({ 
      message: "Boeking geplaatst!", 
      booking_id: booking[0].id,
      total_amount: totalAmount
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server fout" });
  }
});

export default router;