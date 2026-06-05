import { Router, Request, Response } from "express";
import { getAllFlights, getFlightById, createFlight, updateFlight, deleteFlight } from "../services/flightService";
import multer from "multer";
import path from "path";
import { verifyCSRF } from "../middleware";

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../public/uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});
const upload = multer({ storage });

router.get("/", async (req: Request, res: Response) => {
  try {
    const flights = await getAllFlights();
    res.render("flights", { flights });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.get("/new", (req: Request, res: Response) => {
  res.render("flight-edit", { flight: null, title: "Nieuwe vlucht" });
});

router.get("/:id/edit", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const flight = await getFlightById(id);
    res.render("flight-edit", { flight, title: "Vlucht bewerken" });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/", upload.single("image"), verifyCSRF, async (req: Request, res: Response) => {
  try {
    const { name, origin, destination, departure_date, departure_time, price_per_seat } = req.body;
    const image = req.file ? req.file.filename : null;

    await createFlight({
      name, origin, destination, departure_date, departure_time,
      price_per_seat: parseFloat(price_per_seat),
      image: image || undefined
    });

    res.redirect("/flights");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/:id/update", upload.single("image"), verifyCSRF, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    const { name, origin, destination, departure_date, departure_time, price_per_seat } = req.body;
    const existing = await getFlightById(id);
    const image = req.file ? req.file.filename : existing.image;

    await updateFlight(id, {
      name, origin, destination, departure_date, departure_time,
      price_per_seat: parseFloat(price_per_seat),
      image: image || undefined
    });

    res.redirect("/flights");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.post("/:id/delete", verifyCSRF, async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    await deleteFlight(id);
    res.redirect("/flights");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;