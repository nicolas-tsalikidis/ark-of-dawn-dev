import { Router, Request, Response } from "express";
import { getAllDecks, getDecksByFlight } from "../services/deckService";
import { getAllFlights } from "../services/flightService";
import sql from "../services/db";
  

const router = Router();




router.get("/", async (req: Request, res: Response) => {
  try {
    const decks = await getAllDecks();
    res.render("decks", { decks });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;