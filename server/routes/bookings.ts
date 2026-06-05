import { Router, Request, Response } from "express";
import { getAllBookings, getBookingById, getBookedSeats } from "../services/bookingService";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const bookings = await getAllBookings();
    res.render("bookings", { bookings });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);;
    const booking = await getBookingById(id);
    const bookedSeats = await getBookedSeats(id);
    res.render("booking-detail", { booking, bookedSeats });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server fout");
  }
});

export default router;