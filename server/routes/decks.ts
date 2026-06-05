import { Router, Request, Response } from "express";
import { getAllDecks, getDeckById, createDeck, updateDeck, deleteDeck } from "../services/deckService";
import { getAllFlights } from "../services/flightService";
import { verifyCSRF } from "../middleware";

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

router.get("/new", async (req: Request, res: Response) => {
  try {
    const flights = await getAllFlights();
    res.render("deck-edit", { deck: null, flights, title: "Nieuw deck" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.get("/:id/edit", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const deck = await getDeckById(id);
    const flights = await getAllFlights();
    res.render("deck-edit", { deck, flights, title: "Deck bewerken" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/", verifyCSRF, async (req: Request, res: Response) => {
  try {
    const { name, flight_id } = req.body;
    await createDeck(name, parseInt(flight_id));
    res.redirect("/decks");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/:id/update", verifyCSRF, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const { name, flight_id } = req.body;
    await updateDeck(id, name, parseInt(flight_id));
    res.redirect("/decks");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/:id/delete", verifyCSRF, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    await deleteDeck(id);
    res.redirect("/decks");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;