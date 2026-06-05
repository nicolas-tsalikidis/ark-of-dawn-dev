import { Router, Request, Response } from "express";
import sql from "../services/db";
import { getFlightById } from "../services/flightService";

const router = Router();

router.get("/:flightId", async (req: Request, res: Response) => {
  try {
    const flightId = parseInt(req.params.flightId as string);
    const flight = await getFlightById(flightId);

    const deckA = await sql`
      SELECT seats.*, decks.name AS deck_name 
      FROM seats 
      JOIN decks ON seats.deck_id = decks.id
      WHERE seats.flight_id = ${flightId} AND decks.name = 'Deck A'
      ORDER BY seats.seat_number
    `;

    const deckB = await sql`
      SELECT seats.*, decks.name AS deck_name 
      FROM seats 
      JOIN decks ON seats.deck_id = decks.id
      WHERE seats.flight_id = ${flightId} AND decks.name = 'Deck B'
      ORDER BY seats.seat_number
    `;

    res.render("seats", { flight, deckA, deckB });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/:flightId/update-status", async (req: Request, res: Response) => {
  try {
    const flightId = parseInt(req.params.flightId as string);
    const seatId = parseInt(req.body.seatId);
    const status = req.body.status as string;

    await sql`
      UPDATE seats SET status = ${status} WHERE id = ${seatId}
    `;

    res.redirect(`/seats/${flightId}`);
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;